import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readArt } from '../build/world-data.js'
import { decodePeople, sizes } from '../reader/world/models.js'
import { actor } from '../reader/world/actors.js'
import { illustrateFall } from '../reader/world/fall.js'
import { floorLevel } from '../reader/world/hollow.js'
import { batch } from '../reader/world/geometry.js'
import { capeSwing } from '../reader/world/cloth.js'
import { crossingTravel } from '../reader/world/crossing.js'
import { actionDuration, advanceAction, stopActions, startReplay } from '../reader/world/timing.js'

const shots = readArt('sogu/2/', 'shots.json')
const source = readArt('sogu/2/', 'people.json', 768)

const duration = actionDuration()
test('Cape motion follows travel and descent, settles after stopping and supports seeking', () => {
  const still = () => -0.69
  const moving = (progress) => Math.min(progress * 2, 1)
  for (const invalid of [-1, 0, Infinity, NaN]) {
    assert.equal(capeSwing(invalid, duration, moving), 0)
    assert.equal(capeSwing(1, invalid, moving), 0)
  }
  assert.equal(
    capeSwing(0.75, duration, still, () => 0.65),
    0,
  )
  assert.ok(capeSwing(0.4, duration, still, (progress) => 0.65 - progress) > 0)
  assert.ok(capeSwing(0.38, duration, moving) > 0.02)
  assert.ok(capeSwing(1, duration, moving) < 0.001)
  const crossing = (progress) => capeSwing(progress, actionDuration('crossing'), crossingTravel)
  const before = crossing(0.25)
  assert.ok(before > 0)
  for (let step = 0; step <= 660; step++) {
    const angle = crossing(step / 660)
    assert.ok(angle >= 0 && angle <= 0.14)
  }
  assert.equal(crossing(2), crossing(1))
  assert.equal(crossing(0.25), before)
})
test('Reduced motion preserves the current pose and explicit replay resets it', () => {
  const state = { progress: 0, panel: shots.joshua }
  advanceAction(state, 1)
  assert.equal(state.progress, 0)
  startReplay(state, true)
  advanceAction(state, 1)
  const progress = state.progress
  assert.ok(progress > 0)
  stopActions(state)
  advanceAction(state, 2)
  assert.equal(state.progress, progress)
  startReplay(state, true)
  assert.equal(state.progress, 0)
})

function garments(mesh, person, progress) {
  mesh.reset()
  if (person.action === 'fall') illustrateFall(mesh, person, progress)
  else actor(mesh, person, progress)
  const vertices = mesh.vertices
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const bands = []
  for (let offset = 0; offset < words.length; offset += 12) {
    const packed = words[offset + 3]
    if (!(packed >>> 31)) continue
    const row = (packed >>> 10) & 1023
    const material = row >= 864 ? 'trim' : row >= 768 ? 'wrap' : 'robe'
    if (bands.at(-1)?.material !== material) bands.push({ material, points: [] })
    if (bands.length === 5) break
    for (let corner = offset; corner < offset + 12; corner += 4)
      bands.at(-1).points.push(vertices.subarray(corner, corner + 3))
  }
  assert.deepEqual(
    bands.slice(0, 4).map((band) => band.material),
    ['trim', 'robe', 'trim', 'wrap'],
  )
  return bands.slice(0, 4).map((band) => band.points)
}
function sharedEdge(trim, main) {
  assert.ok(trim.length > 0)
  for (let index = 0; index < trim.length; index += 6) {
    assert.deepEqual(trim[index + 1], main[index])
    assert.deepEqual(trim[index + 2], main[index + 4])
  }
}
function clearance(mesh, person, progress) {
  const [hem, skirt, trim, cape] = garments(mesh, person, progress)
  const floor = person.action === 'fall' ? floorLevel : 0.018
  for (const part of [hem, skirt, trim, cape]) {
    for (const [east, height, depth] of part) {
      assert.ok(height >= floor)
      assert.ok(height >= 0 || (part !== trim && part !== cape) || Math.hypot(east, depth) < 0.6647)
    }
  }
  if (progress === 0 || progress === 0.562 || progress === 1) {
    sharedEdge(hem, skirt)
    sharedEdge(trim, cape)
  }
}
for (const [name, size] of Object.entries(sizes)) {
  const mesh = batch(decodePeople(source[name], Object.values(shots), size))
  test(name + ' hems stay sewn, clear the ground and stay inside the pit during the fall', () => {
    for (const role of Object.keys(mesh.people.models))
      clearance(mesh, { role, east: 0, depth: 0, yaw: 0, action: 'watch' }, 0)
    for (const scene of ['farewell', 'mantle', 'grave', 'grief']) {
      for (let step = 0; step <= 44; step++) clearance(mesh, shots[scene].cast[0], step / 44)
    }
    const person = shots.thorns.illustration
    for (let step = 0; step <= 264; step++) clearance(mesh, person, step / 264)
    for (let step = 430; step <= 600; step++) clearance(mesh, person, step / 1000)
  })
  test(name + ' stationary cape stays still and moving hems lag behind pinned shoulders', () => {
    function offset(action, progress) {
      const person = { ...shots.angel.cast[0], action, yaw: 0 }
      const [, , trim, cape] = garments(mesh, person, progress)
      return cape.at(-1)[2] - trim[0][2]
    }
    assert.equal(offset('watch', 0), offset('watch', 0.36))
    assert.ok(offset('walk', 0.5) > offset('walk', 0) + 0.03)
    assert.ok(offset('approach', 0.3) > offset('approach', 0) + 0.01)
  })
}
