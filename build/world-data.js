import { crossingStart } from '../reader/world/dimensions.js'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { requireText } from './validate.js'

export const gridSize = 65
export const terrainNotice = [
  'Relief produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.',
  'The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.',
  'Redistributors must preserve these notices, avoid implying endorsement and require the same of subsequent users under Article 6 of the COP-DEM-GLO-30-F licence.',
]
export function readArt(path, filename, limit = 128) {
  const bytes = readFileSync(new URL('../books/' + path + 'art/' + filename, import.meta.url))
  assert(bytes.length <= limit * 1024, path + filename + ' exceeds ' + limit + ' KiB')
  try {
    return JSON.parse(bytes)
  } catch (error) {
    throw new Error(path + filename + ' ' + error.message, { cause: error })
  }
}
function checkGrid(path, place, grid) {
  const field = path + 'terrain.json ' + place.key
  assert(grid?.latitude === place.latitude && grid.longitude === place.longitude, field + ' coordinates')
  assert(Array.isArray(grid.heights) && grid.heights.length === gridSize ** 2, field + ' grid size')
  assert(
    grid.heights.every((value) => Number.isInteger(value) && value >= -500 && value <= 9000),
    field + ' heights',
  )
}
function checkWalker(field, actor) {
  assert.equal(actor.action, 'walk', field + ' action')
  assert.equal(actor.yaw, 0, field + ' yaw')
  assert(Number.isFinite(actor.east) && Math.abs(actor.east) <= 0.5, field + ' east')
  assert(Number.isFinite(actor.depth) && Math.abs(actor.depth - crossingStart) <= 0.5, field + ' depth')
}
function checkCast(field, cast, prop) {
  assert(Array.isArray(cast) && cast.length <= 8, field + ' cast')
  for (const actor of cast) {
    assert(
      ['angel', 'joshua', 'judge', 'woman', 'child', 'traveler', 'elder'].includes(actor.role),
      field + ' role',
    )
    assert(
      ['approach', 'walk', 'weep', 'call', 'guide', 'kneel', 'bow', 'watch', 'rest', 'turn', 'flee'].includes(
        actor.action,
      ),
      field + ' action',
    )
    if (prop === 'crossing') {
      checkWalker(field, actor)
      continue
    }
    for (const name of ['east', 'depth', 'yaw'])
      assert(Number.isFinite(actor[name]) && Math.abs(actor[name]) <= 12, field + ' ' + name)
  }
}
function illustrationData({ prop, cast, illustration }, field) {
  const name = field + ' illustration'
  if (prop !== 'snare') {
    assert.equal(illustration, undefined, name)
    return {}
  }
  assert.equal(cast.length, 0, field + ' cast')
  assert(illustration && typeof illustration === 'object' && !Array.isArray(illustration), name)
  assert.deepEqual(
    Object.keys(illustration).sort(),
    ['action', 'depth', 'east', 'role', 'yaw'],
    name + ' fields',
  )
  assert.equal(illustration.role, 'traveler', name + ' role')
  assert.equal(illustration.action, 'fall', name + ' action')
  assert.equal(illustration.east, 0, name + ' east')
  assert.equal(illustration.yaw, 0, name + ' yaw')
  const { depth } = illustration
  assert(Number.isFinite(depth) && depth >= -3 && depth <= -2, name + ' depth')
  return { illustration }
}
function discoveryData(path, scene, discovery, prop) {
  if (discovery === undefined && prop !== 'snare') return {}
  const field = path + 'panels.json ' + scene + ' discovery'
  assert(discovery && typeof discovery === 'object' && !Array.isArray(discovery), field)
  const { question, answer } = discovery
  requireText(question, field + ' question')
  requireText(answer, field + ' answer')
  return { discovery: { question, answer } }
}
function checkShot(shot, field, grids) {
  assert(shot && Object.hasOwn(grids, shot.place), field + ' place')
  if (shot.prop === 'crossing') {
    const { channel, horizon } = grids[shot.place]
    assert(
      Array.isArray(horizon) &&
        horizon.length === 360 * 4 &&
        horizon.every((value) => Number.isInteger(value) && Math.abs(value) <= 1600),
      field + ' horizon',
    )
    assert(
      Array.isArray(channel) &&
        channel.length === 33 ** 2 &&
        channel.every((value) => Number.isFinite(value) && Math.abs(value) < 9000),
      field + ' channel',
    )
  }
  requireText(shot.cue, field + ' cue')
  assert(
    [
      'altar',
      'snare',
      'flame',
      'crossing',
      'grave',
      'tombs',
      'idol',
      'pair',
      'jar',
      'rope',
      'camp',
      'fork',
      'path',
    ].includes(shot.prop),
    field + ' prop',
  )
  assert(
    Array.isArray(shot.camera) &&
      shot.camera.length === 3 &&
      shot.camera.every((value) => Number.isFinite(value) && Math.abs(value) <= 30) &&
      shot.camera[0] >= 1,
    field + ' camera',
  )
  checkCast(field, shot.cast, shot.prop)
  if (shot.prop === 'crossing')
    assert.deepEqual(
      shot.cast.map((person) => person.role),
      ['elder', 'child'],
      field + ' cast',
    )
}
export function worldData(
  chapter,
  shots = readArt(chapter.path, 'shots.json'),
  terrain = readArt(chapter.path, 'terrain.json'),
) {
  const { slug, number, path, label, verses, geography } = chapter
  const { grids, notice } = terrain
  assert.deepEqual(notice, terrainNotice, path + 'terrain.json notice')
  const locations = geography.locations
  assert.deepEqual(
    Object.keys(grids).sort(),
    locations.map((place) => place.key).sort(),
    path + 'terrain.json keys',
  )
  for (const place of locations) checkGrid(path, place, grids[place.key])
  assert.deepEqual(
    Object.keys(shots).sort(),
    chapter.panels.map((panel) => panel.scene).sort(),
    path + 'shots.json scenes',
  )
  const panels = chapter.panels.map(
    ({ scene, verseNumber, title, description, hour, weather, discovery }) => {
      const field = path + 'shots.json ' + scene
      const shot = shots[scene]
      checkShot(shot, field, grids)
      const { place, prop, camera, cue, cast } = shot
      return {
        scene,
        verseNumber,
        title,
        description,
        hour,
        weather,
        place,
        prop,
        camera,
        cue,
        cast,
        ...illustrationData(shot, field),
        ...discoveryData(path, scene, discovery, prop),
      }
    },
  )
  return { slug, number, label, panels, verses, locations, grids, gridSize }
}
