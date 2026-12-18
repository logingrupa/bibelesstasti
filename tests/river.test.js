import { grass } from '../reader/world/riverbank-flora.js'
import { waterLevel } from '../reader/world/dimensions.js'
import { peopleLoader } from '../reader/world/people.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readArt } from '../build/world-data.js'
import { prepareWalkers } from '../reader/world/walkers.js'
import { walk } from '../reader/world/gait.js'
import { cameraView } from '../reader/world/camera.js'
import { batch } from '../reader/world/geometry.js'
import { landscape } from '../reader/world/land.js'
import { waveField } from '../reader/world/waves.js'
import { riverEffects, trajectory, landing, bankWest } from '../reader/world/effects.js'
import { waterHit, pointerRay } from '../reader/world/interaction.js'
import { createScene, uniformBytes } from '../reader/world/scene.js'
import { vec3 } from 'wgpu-matrix'

const art = (name) => readArt('sogu/2/', name + '.json', 4608)
const panel = { ...art('shots').river, verseNumber: 7, weather: 'sun' }
const terrain = art('terrain')
const surface = landscape(batch(), terrain, panel)
test('Horizon rays face north, east, south and west along the Copernicus grid', () => {
  const bands = terrain.grids.jordana.horizon
  assert.equal(bands.length, 1440)
  assert.deepEqual(
    [0, 90, 180, 270].map((bearing) => bands[bearing * 4 + 3]),
    [7, 54, -1, 39],
  )
  assert.ok(uniformBytes <= 16384 && uniformBytes % 16 === 0)
})
test('Surface impulses spread, recenter, settle and remain bounded after long frames', () => {
  const waves = waveField()
  waves.disturb(landing, false, 0.24)
  const nearby = 16 * 32 + 21
  assert.ok(Math.abs(waves.field[nearby]) < 0.001)
  for (let tick = 0; tick < 17; tick++) waves.advance(1 / 60)
  assert.ok(Math.abs(waves.field[nearby]) > 0.003)
  waves.disturb([-5, 2, 12], true, 0.16)
  assert.equal(waves.origin[3], 2)
  assert.ok(Math.abs(waves.field[nearby]) < 0.001)
  for (let tick = 0; tick < 45; tick++) {
    waves.advance(0.1)
    assert.ok(waves.field.every((value) => Math.abs(value) < 0.5))
  }
  assert.ok(!waves.active && !waves.field.some(Boolean))
})
test('A stone has a gravity arc and disturbs the water at contact', () => {
  const river = riverEffects()
  const rock = [1, 3.8, -22]
  river.throwStone(rock)
  assert.ok(trajectory(rock, landing, 0.5)[1] > 4.7)
  river.step(0.96)
  assert.ok(!river.waves.active)
  river.step(0.05)
  assert.ok(river.waves.active)
  river.shake(-5, -26)
  river.step(0.1)
  assert.ok(Math.abs(river.tree[3]) > 0.1)
  for (let tick = 0; tick < 40; tick++) river.step(0.1)
  assert.ok(!river.active)
})
test('A phone ray reaches the water next to the tree without hitting the dry lane', () => {
  const view = cameraView(panel, [0, 0], 360 / 404, 0, { bank: bankWest })
  const hit = (clientX, clientY) =>
    waterHit(pointerRay(view, { left: 0, top: 0, width: 360, height: 404 }, { clientX, clientY }), surface)
  assert.equal(hit(60, 168)?.wall, false)
  assert.equal(hit(180, 340), undefined)
})
function lowerPoints(vertices, index) {
  const points = new Map()
  const words = new Uint32Array(vertices.buffer)
  for (let offset = 0; offset < vertices.length; offset += 4) {
    const slot = (words[offset + 3] >>> 24) - 144 - 16 * index
    if (![5, 6, 9].includes(slot)) continue
    const point = vertices.slice(offset, offset + 3)
    if (point[1] > 0.024) continue
    points.set(point.join(), { slot, point })
  }
  return [...points.values()]
}
function contacts(walkers, index) {
  const { vertices, rigs } = walkers
  const points = lowerPoints(vertices, index)
  assert.ok(points.length > 100)
  const mesh = batch()
  const bones = new Float32Array(512)
  let highest = -Infinity,
    lowest = Infinity,
    staff = Infinity
  for (let tick = 0; tick <= 1200; tick++) {
    mesh.reset()
    walk(mesh, bones, rigs[index], panel.cast[index], index, tick / 1200, surface.height)
    let floor = Infinity
    points.forEach(({ point, slot }) => {
      const start = (index * 16 + slot + (slot === 5 ? 0 : 2)) * 16
      const [south, level, west] = vec3.transformMat4(point, bones.subarray(start, start + 16))
      const distance = level - surface.height(south, west)
      if (slot === 5) staff = Math.min(staff, distance)
      else floor = Math.min(floor, distance)
    })
    highest = Math.max(highest, floor)
    lowest = Math.min(lowest, floor)
  }
  assert.ok(highest < 0.025 && lowest > -0.025, JSON.stringify({ highest, lowest }))
  if (index === 0) assert.ok(Math.abs(staff) < 0.015, String(staff))
}
for (const tier of ['compact', 'regular']) {
  test(tier + ' Messenger walkers plant their own sandals and staff across both banks', async () => {
    const cast = art('messenger/' + tier)
    const walkers = await prepareWalkers(cast, tier)
    assert.equal(walkers.vertices.length / 12, (cast[2].indices + cast[4].indices) / 3)
    contacts(walkers, 0)
    contacts(walkers, 1)
  })
}

test('The crossing loads its own size and failures stay local to its cast', async () => {
  const state = { panel: { prop: 'altar' } }
  const sources = []
  const chapter = { people: { regular: 'large' }, walkers: { compact: 'small' } }
  const loader = peopleLoader(chapter, state, () => {})
  globalThis.document = {
    createElement: () => ({ remove() {} }),
    head: { append: (script) => sources.push(script) },
  }
  try {
    loader.request(1024)
    assert.equal(sources[0].src, 'large')
    loader.cancel()
    assert.equal(sources[0].onload, null)
    state.panel = panel
    loader.request(390)
    assert.equal(sources[1].src, 'small')
    sources[1].onerror()
    await new Promise((resolve) => setImmediate(resolve))
    assert.ok(loader.failed)
    state.panel = { prop: 'altar' }
    assert.ok(!loader.failed)
  } finally {
    loader.cancel()
    delete globalThis.document
  }
})
test('Wave-only frames preserve static geometry', () => {
  const river = riverEffects()
  river.waves.disturb(landing, false, 0.1)
  river.active = true
  for (let count = 0; count < 25; count++) river.step(1 / 60)
  assert.ok(river.active)
  assert.equal(river.revision, 0)
})

function checkStage({ vertices }) {
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const counts = Array(72).fill(0)
  const staffs = new Set()
  let landscapeCount = 0
  for (let start = 0; start < vertices.length; start += 12) {
    const tags = [words[start + 3], words[start + 7], words[start + 11]]
    if (tags.every((word) => word >>> 24 !== 127)) {
      landscapeCount++
      continue
    }
    const member = (tags[0] >>> 16) & 127
    assert.ok(member < 72 && tags.every((word) => word >>> 24 === 127 && ((word >>> 16) & 127) === member))
    assert.ok(
      vertices
        .subarray(start, start + 12)
        .every((number, index) => index % 4 === 3 || Number.isFinite(number)),
    )
    if (tags[0] & 0x800000) staffs.add(member)
    counts[member]++
  }
  assert.ok(landscapeCount <= 91440)
  assert.deepEqual(
    [...staffs],
    Array.from({ length: 12 }, (unused, index) => index * 6),
  )
  assert.ok(counts.every((count) => count > 0 && count <= 280))
}
function checkPositions(crowd, progress) {
  const positions = []
  for (let offset = 0; offset < crowd.length; offset += 4) {
    const [south, level, west, phase] = crowd.subarray(offset, offset + 4)
    assert.ok(phase >= 0 && Math.abs(south) < 1.1)
    assert.ok(Math.abs(level - surface.height(south, west)) < 0.00001)
    assert.ok(west >= -70 && west < -29 + 54 * progress)
    assert.ok(positions.every(([lateral, depth]) => Math.hypot(south - lateral, west - depth) > 0.8))
    positions.push([south, west])
  }
}
test('Twelve groups follow the leads on dry ground in a single static batch', async () => {
  const state = {
    panel,
    progress: 0,
    look: [0, 0],
    elapsed: 0,
    hour: 10,
    river: riverEffects(),
    walkers: await prepareWalkers(art('messenger/compact'), 'compact'),
  }
  const stream = { write() {} }
  let count = 0
  const stage = {
    write(mesh) {
      count++
      checkStage(mesh)
    },
  }
  const prepare = createScene(terrain, state, stage, stream, stream, stream)
  assert.equal(uniformBytes, 13968)
  state.opening = 0.25
  const opening = prepare(360, 404).values
  assert.equal(opening[91], 0.25)
  state.river.shake(-5, -26)
  state.river.step(0.1)
  assert.equal(prepare(360, 404).values[97], 1)
  state.river.bank = bankWest
  assert.equal(prepare(360, 404).values[91], 1)
  state.river.bank = null
  assert.equal(prepare(360, 404).values[91], 0.25)
  state.opening = 1
  for (const progress of [0, 0.15, 0.37, 0.5, 0.75, 1]) {
    state.progress = progress
    const { values } = prepare(360, 404)
    assert.ok(values.every(Number.isFinite))
    checkPositions(values.subarray(3076, 3364), progress)
    const trees = values.subarray(3364)
    assert.ok(trees.some((value, index) => index % 4 === 2 && value < 0))
    assert.ok(trees.some((value, index) => index % 4 === 2 && value > 0))
  }
  state.river.bank = bankWest
  assert.ok(
    prepare(360, 404)
      .values.subarray(3076, 3364)
      .every((value, index) => index % 4 !== 3 || value === -1),
  )
  state.river.bank = null
  checkPositions(prepare(360, 404).values.subarray(3076, 3364), 1)
  assert.equal(count, 1)
})
test('Passing birds follow playback and remain still under reduced motion', () => {
  const river = riverEffects()
  const mesh = batch()
  river.draw(mesh, surface, 8 / 45, false)
  assert.ok(mesh.vertices.length > 0 && !river.active)
  mesh.reset()
  river.draw(mesh, surface, 8 / 45, true)
  river.draw(mesh, surface, 1, false)
  assert.equal(mesh.vertices.length, 0)
})

test('The approach to both banks has grass and trees beyond the waterline', () => {
  const mesh = batch()
  const { trees, height } = landscape(mesh, terrain, panel)
  const { vertices } = mesh
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const blades = [0, 0]
  for (let offset = 0; offset < vertices.length; offset += 12) {
    const word = words[offset + 11]
    if (!grass.includes(word & 0xffffff)) continue
    const south = vertices[offset + 8],
      west = vertices[offset + 10]
    assert.ok(Math.abs(south) > 2)
    if (Math.abs(west) > 32 && Math.abs(west) < 45 && Math.abs(south) < 18 && word >>> 24 > 0)
      blades[Number(west > 0)]++
  }
  assert.ok(blades.every((count) => count > 700))
  for (const side of [-1, 1]) {
    const grove = trees.filter(
      ([south, west]) => south < -6 && south > -42 && side * west > 35 && side * west < 90,
    )
    assert.ok(grove.length >= 24)
    assert.ok(grove.every(([south, west]) => height(south, west) > waterLevel))
  }
})
