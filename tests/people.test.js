import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { readArt } from '../build/world-data.js'
import { decodePeople, sizes } from '../reader/world/models.js'
import { batch } from '../reader/world/geometry.js'
import { actor } from '../reader/world/actors.js'
import { illustrateFall } from '../reader/world/fall.js'
import { crossingSurface } from '../reader/world/river.js'
import { faceOrigin } from '../reader/world/atlas.js'
const path = 'sogu/2/'
const shots = readArt(path, 'shots.json')
const panels = Object.values(shots)
const source = readArt(path, 'people.json', 768)
const { height } = crossingSurface(readArt(path, 'terrain.json').grids.jordana.channel)

function replaceWord(value, index, word) {
  const bytes = Buffer.from(value, 'base64')
  bytes.writeUInt16LE(word, index * 2)
  return bytes.toString('base64')
}
test('Both model variants reject damaged portraits, invalid indices and ambiguous expressions', () => {
  for (const [name, size] of Object.entries(sizes)) {
    function reject(change, field) {
      const variant = structuredClone(source[name])
      change(variant, variant.models.traveler)
      assert.throws(() => decodePeople(variant, panels, size), field)
    }
    reject((variant) => delete variant.models.traveler, /models/)
    reject((variant, model) => (model.tile = variant.models.angel.tile), /tile/)
    reject((variant, model) => (model.tile = 7), /tile/)
    reject((variant, model) => delete model.expression, /traveler fields/)
    reject((variant) => (variant.models.angel.expression = variant.models.angel.head), /angel fields/)
    reject(
      (variant, model) =>
        (model.expression = Buffer.concat([
          Buffer.from(model.expression, 'base64'),
          Buffer.alloc(6),
        ]).toString('base64')),
      /traveler expression/,
    )
    reject((variant, model) => (model.arm = 42), /traveler arm/)
    reject((variant, model) => (model.foot += ' '), /traveler foot/)
    reject((variant, model) => (model.shin = 'AA=='), /traveler shin/)
    reject((variant, model) => (model.head = replaceWord(model.head, 0, 24001)), /traveler head/)
    reject((variant, model) => (model.hair.triangles = ''), /hair triangles/)
    reject(
      (variant, model) => (model.hair.triangles = replaceWord(model.hair.triangles, 0, 65535)),
      /hair points/,
    )
    reject(
      (variant, model) =>
        (model.hair.points = Buffer.alloc(Buffer.from(model.hair.points, 'base64').length).toString(
          'base64',
        )),
      /hair points/,
    )
    reject(({ triangles }) => (triangles.arm = replaceWord(triangles.arm, 3, 15)), /arm/)
    reject(({ triangles }) => (triangles.head = Buffer.alloc(8).toString('base64')), /head/)
    reject((variant) => (variant.atlas = variant.atlas.slice(0, -4)), /atlas/)
    reject((variant) => (variant.atlas = replaceWord(variant.atlas, 2, 65535)), /atlas/)
    assert.throws(() => decodePeople(source[name], panels, 100), /atlas/)
    const conflict = { cast: [{ role: 'traveler', action: 'rest' }] }
    assert.throws(() => decodePeople(source[name], [...panels, conflict], size), /traveler action/)
  }
})
function checkCast(people, panel, limit) {
  const mesh = batch(people)
  const options = panel.prop === 'crossing' ? { height } : {}
  for (const progress of [0, 0.5, 1]) {
    mesh.reset()
    for (const person of panel.cast) {
      const start = mesh.vertices.length
      actor(mesh, person, progress, options)
      assert.ok((mesh.vertices.length - start) / 12 <= limit, person.role + ' ' + person.action)
    }
    assert.ok(mesh.vertices.length / 12 <= limit * 3)
  }
}
function soleClearance(vertices, ground) {
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  let lowest = Infinity
  for (let index = 0; index < vertices.length; index += 4) {
    if (words[index + 3] !== 0x4e2c32) continue
    lowest = Math.min(lowest, vertices[index + 1] - ground(vertices[index], vertices[index + 2]))
  }
  return lowest
}
function checkSoles(people) {
  const mesh = batch(people)
  for (const person of shots.river.cast) {
    for (const progress of [0, 0.15, 0.4, 0.7, 1]) {
      mesh.reset()
      actor(mesh, person, progress, { height })
      const lowest = soleClearance(mesh.vertices, height)
      assert.ok(Math.abs(lowest) < 0.035, person.role + ' ' + lowest)
    }
  }
  for (const person of [shots.grave.cast[0], shots.grief.cast[0]]) {
    for (let step = 0; step <= 264; step++) {
      mesh.reset()
      actor(mesh, person, step / 264)
      const lowest = soleClearance(mesh.vertices, () => 0)
      assert.ok(lowest >= -0.00001 && lowest < 0.008, person.role + ' ' + step + ' ' + lowest)
    }
  }
}
function facePoints(vertices, left, top) {
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const pixels = [],
    positions = []
  for (let offset = 0; offset < vertices.length; offset += 4) {
    const word = words[offset + 3]
    if (
      !(word >>> 31) ||
      Math.abs((word & 1023) - left - 128) > 75 ||
      Math.abs(((word >>> 10) & 1023) - top - 128) > 76
    )
      continue
    pixels.push(word)
    positions.push(...vertices.subarray(offset, offset + 3))
  }
  return { pixels, positions }
}
function checkGrief(people) {
  const mesh = batch(people)
  const [left, top] = faceOrigin(people.models.traveler.tile)
  let coordinates
  let start
  for (let step = 0; step <= 20; step++) {
    mesh.reset()
    illustrateFall(mesh, shots.thorns.illustration, 0.59 + (0.19 * step) / 20)
    const { pixels, positions } = facePoints(mesh.vertices, left, top)
    assert.ok(pixels.length > 100 && positions.every(Number.isFinite))
    coordinates ??= pixels
    start ??= positions
    assert.deepEqual(pixels, coordinates)
    if (step > 0) assert.notDeepEqual(positions, start)
  }
}
for (const [name, size] of Object.entries(sizes)) {
  test(name + ' characters fit the scene budget and keep face coordinates stable through the fall', () => {
    const people = decodePeople(source[name], panels, size)
    for (const panel of panels) checkCast(people, panel, name === 'regular' ? 7000 : 6000)
    checkSoles(people)
    checkGrief(people)
  })
  test(name + ' character file is standalone, versioned and absent from the reader', () => {
    const file = name === 'regular' ? 'world-people.js' : 'world-people-small.js'
    const read = (file) => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8')
    const code = read(path + file)
    const version = createHash('sha256').update(code).digest('hex').slice(0, 16)
    const data = read(path + 'world-data.js')
    assert.ok(data.includes(file + '?v=' + version))
    const prefix = 'document.currentScript.people='
    assert.ok(code.startsWith(prefix))
    assert.deepEqual(JSON.parse(code.slice(prefix.length)), source[name])
    for (const bundle of [data, read('assets/world.js'), read('assets/reader.js'), read(path + 'chapter.js')])
      assert.ok(!bundle.includes(source[name].atlas.slice(0, 80)))
  })
}
