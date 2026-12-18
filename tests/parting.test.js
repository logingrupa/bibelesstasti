import { test } from 'node:test'
import assert from 'node:assert/strict'
import { vec4 } from 'wgpu-matrix'
import { readArt } from '../build/world-data.js'
import { advanceScene, openingSeconds, arrivalPose, arrivalSeconds } from '../reader/world/parting.js'
import { cameraView } from '../reader/world/camera.js'
import {
  heldEdge,
  waterLevel,
  depthZero,
  depthScale,
  maxDrop,
  maxRise,
  wallShift,
} from '../reader/world/dimensions.js'
import { crestShift, waveHeight } from '../reader/world/weather.js'
import { riverRise, waterHit } from '../reader/world/interaction.js'
import { batch } from '../reader/world/geometry.js'
import { landscape } from '../reader/world/land.js'

const art = (name) => readArt('sogu/2/', name + '.json', 4608)
const panel = { ...art('shots').river, verseNumber: 7, weather: 'sun' }
const mesh = batch()
const surface = landscape(mesh, art('terrain'), panel)
test('The walkers wait for the full opening, glance, pause and use the remaining time', () => {
  const state = {
    panel,
    opening: 0,
    progress: 0,
    performing: true,
    glance: { index: 0, time: 0, direction: 1 },
  }
  advanceScene(state, 0.5)
  assert.ok(state.glance.angle > 0)
  state.performing = false
  advanceScene(state, 2)
  assert.equal(state.opening, 0.5 / openingSeconds)
  assert.equal(state.glance, null)
  state.performing = true
  advanceScene(state, openingSeconds - 1)
  assert.equal(state.progress, 0)
  advanceScene(state, 1)
  assert.equal(state.opening, 1)
  assert.equal(state.progress, 0.5 / 45)
  advanceScene(state, 44.5)
  assert.equal(state.progress, 1)
  assert.equal(state.performing, false)
})
function checkBanks(edges) {
  let previous
  for (const [south, sides] of [...edges].sort(([first], [second]) => first - second)) {
    const next = [south, ...sides]
    if (previous) verifyBanks(previous, next)
    previous = next
  }
}
function verifyBanks(start, end) {
  for (let sample = 0; sample <= 32; sample++) {
    const [south, east, west] = start.map((value, index) => value + ((end[index] - value) * sample) / 32)
    assert.ok(Math.min(surface.height(south, east), surface.height(south, west)) > waterLevel + 0.12)
  }
}
test('Both streams stay inside the banks and meet at the held edge with the same depth', () => {
  const { vertices } = surface.water
  assert.ok(mesh.vertices.length / 12 <= 91440)
  assert.ok(vertices.length / 12 <= 22000)
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const upper = new Map(),
    lower = new Map(),
    joint = new Map()
  for (let index = 0; index < vertices.length; index += 4) {
    const word = words[index + 3],
      tint = word & 0xffffff,
      depth = word >>> 24
    const south = vertices[index],
      west = vertices[index + 2]
    const station = tint === 0x217e91 ? Math.min(south, heldEdge) : south
    const metres = waterLevel - surface.height(station, west)
    assert.ok(Math.abs((depth - depthZero) / depthScale - metres) < 0.5 / depthScale + 0.0001)
    assert.ok(depth <= 126)
    const upstream = tint === 0x217e91
    if (upstream) assert.ok(south <= -3)
    else assert.ok(tint === 0x217e92 && south >= heldEdge)
    const edges = upstream ? upper : lower
    const [low, high] = edges.get(south) ?? [Infinity, -Infinity]
    edges.set(south, [Math.min(low, west), Math.max(high, west)])
    if (south === heldEdge || (upstream && south > heldEdge)) {
      assert.equal(depth, joint.get(west) ?? depth)
      joint.set(west, depth)
    }
  }
  assert.ok(Math.min(...upper.keys()) < -490 && Math.max(...lower.keys()) > 490)
  assert.ok(upper.has(heldEdge) && lower.has(heldEdge) && joint.size > 70)
  checkBanks(upper)
  checkBanks(lower)
})
test('Both banks fit during the opening and wide view on portrait and landscape screens', () => {
  for (const aspect of [360 / 404, 1014 / 498]) {
    for (const look of [
      [0, 0],
      [-0.37, -0.13],
      [0.37, -0.13],
      [-0.37, 0.18],
      [0.37, 0.18],
    ]) {
      checkView(aspect, look)
    }
  }
})
function checkView(aspect, look) {
  for (const opening of [0, 0.5, 0.75, 0.9, 1]) {
    const options = {
      opening,
      progress: opening === 1 ? 0.5 : 0,
      wide: opening === 1,
      height: surface.height,
    }
    const view = cameraView(panel, look, aspect, surface.minimumEye, options)
    for (const west of [-27, 27]) {
      const [lateral, vertical, depth, weight] = vec4.transformMat4(
        [0, surface.height(0, west) + 1.4, west, 1],
        view.matrix,
      )
      assert.ok(depth > 0 && depth < weight && Math.max(Math.abs(lateral), Math.abs(vertical)) < weight)
    }
  }
}
test('Leaf cards identify one tree and carry distinct local corners', () => {
  const { vertices } = mesh
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const trees = new Set()
  for (let offset = 0; offset < words.length; offset += 12) {
    const word = words[offset + 3]
    if (((word >>> 16) & 255) !== 248) continue
    const corners = [word, words[offset + 7], words[offset + 11]]
    assert.ok(corners.every((value) => (value & 0xfffffc) === (word & 0xfffffc)))
    assert.equal(new Set(corners.map((value) => value & 3)).size, 3)
    const treeId = (word >>> 8) & 255
    assert.ok(treeId > 0 && treeId <= surface.trees.length)
    trees.add(treeId)
  }
  assert.equal(trees.size, surface.trees.length)
})

test('The draining channels leave a dry path and clear the lowered surface', () => {
  let deepest = 0
  for (const south of surface.rows) {
    const center = surface.centerline(south)
    surface.columns.forEach((west) => {
      const cut = surface.incision(south, west)
      if (south <= 2 || Math.abs(west - center) >= 19) assert.equal(cut, 0)
      assert.ok(cut >= 0 && cut <= 1)
      if (cut > 0) assert.ok(surface.height(south, west) > waterLevel - maxDrop + 0.3)
      deepest = Math.max(deepest, cut)
    })
  }
  assert.equal(deepest, 1)
  assert.ok(surface.height(12, 4) < -0.4)
  assert.ok(surface.height(20, -3) < -0.65)
  assert.ok(surface.height(20, 0) > surface.height(20, -3) + 0.5)
})
test('Water hits follow the raised crest and the sloped wall, including shallow edges', () => {
  const top = waterLevel + maxRise
  for (const [south, west] of [
    [heldEdge, 0],
    [-8, -14],
    [-7, -20.4],
    [-20, 1],
  ]) {
    const hit = waterHit({ eye: [south, 8, west], ray: [0, -1, 0] }, surface)
    assert.equal(hit.wall, false)
    assert.ok(Math.abs(hit.point[1] - waterLevel - riverRise(south, west)) < 0.0001)
  }
  assert.equal(riverRise(heldEdge, 0), maxRise)
  assert.equal(riverRise(-7, -20.4), 0)
  const hit = waterHit({ eye: [0, 4, 0], ray: [-1, 0, 0] }, surface)
  assert.equal(hit.wall, true)
  assert.ok(Math.abs(hit.point[0] - heldEdge - (wallShift * (top - 4)) / (maxRise + maxDrop)) < 0.0001)
  assert.equal(waterHit({ eye: [0, 6, 0], ray: [0, -1, 0] }, surface), undefined)
  assert.equal(waterHit({ eye: [0, 6, 0], ray: [-1, 0, 0] }, surface), undefined)
})
test('Only the crossing continues after the leads reach shore', () => {
  const state = { panel, opening: 1, progress: 0, performing: true }
  advanceScene(state, 47)
  assert.equal(state.progress, 1)
  assert.equal(state.arrival, 2)
  for (const option of [
    { reduced: true },
    { river: { bank: -22.9 } },
    { panel: { prop: 'altar' } },
    { fade: 'out', opacity: 1 },
  ]) {
    const paused = { ...state, ...option }
    advanceScene(paused, 0.1)
    assert.equal(paused.arrival, 2)
  }
  const pose = arrivalPose(state)
  assert.ok(Math.abs(pose.distance - 2.4) < 0.00001)
  assert.equal(arrivalPose({ ...state, river: { bank: -22.9 } }).distance, 0)
  advanceScene(state, 100)
  assert.equal(state.arrival, arrivalSeconds)
  assert.equal(arrivalPose(state).weight, 0)
  assert.ok(Math.abs(arrivalPose(state).distance - 44) < 0.00001)
  assert.equal(arrivalPose({ ...state, reduced: true }).idle, 0)
})

test('Reduced motion finishes an explicit replay and then stays still', () => {
  const state = { panel, opening: 1, reduced: true, performing: true, progress: 0 }
  advanceScene(state, 45)
  assert.equal(state.performing, true)
  advanceScene(state, arrivalSeconds)
  assert.equal(state.performing, false)
  const pose = arrivalPose(state)
  assert.equal(pose.weight, 0)
  assert.equal(pose.idle, 0)
  assert.ok(Math.abs(pose.distance - 44) < 0.00001)
  advanceScene(state, 1)
  assert.deepEqual(arrivalPose(state), pose)
})

test('The displayed wave phase distinguishes crest taps from wall taps', () => {
  for (const elapsed of [0, 1, 3, 5, 7, 11]) {
    const edge = heldEdge + crestShift(0, 0, elapsed)
    const top = waterHit({ eye: [edge - 0.02, 8, 0], ray: [0, -1, 0], elapsed }, surface)
    assert.equal(top.wall, false)
    const crest = waterLevel + maxRise + waveHeight(heldEdge, 0, elapsed)
    assert.ok(Math.abs(top.point[1] - crest) < 0.01)
    const wall = waterHit({ eye: [0, 3, 0], ray: [-1, 0, 0], elapsed }, surface)
    const fraction = (crest - 3) / (maxDrop + maxRise)
    assert.equal(wall.wall, true)
    assert.ok(
      Math.abs(wall.point[0] - heldEdge - fraction * wallShift - crestShift(0, maxDrop * fraction, elapsed)) <
        0.001,
    )
  }
})
