import { bankControls, syncBank } from '../reader/world/interaction.js'
import { tribeOverview } from '../reader/world/overview.js'
import { riverEffects } from '../reader/world/effects.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readArt } from '../build/world-data.js'
import { population, households, unitSize, tribes } from '../reader/world/census.js'
import { arrivalPose, arrivalSeconds } from '../reader/world/parting.js'
import { familyTravel, march, members } from '../reader/world/procession.js'
import { walkingPhase, stepAt } from '../reader/world/crossing.js'
import {
  crossingStart,
  crossingLength,
  arrivalDistance,
  halfWidth,
  heldEdge,
  wallShift,
} from '../reader/world/dimensions.js'
import { convoy } from '../reader/world/stock.js'
import { batch } from '../reader/world/geometry.js'
import { crossingSurface } from '../reader/world/profile.js'
import { grass, leaves } from '../reader/world/riverbank-flora.js'
import { cameraView } from '../reader/world/camera.js'
import { vec4 } from 'wgpu-matrix'

const art = (name) => readArt('sogu/2/', name + '.json', 4608)
const { height } = crossingSurface(art('terrain').grids.jordana.channel)
const length = crossingLength + arrivalDistance
const counts = [76500, 43730, 22200, 40500, 64300, 60500, 52700, 32500, 45600, 64400, 53400, 45400]

function checkFile({ first, length }, depths) {
  const end = first + length
  let groups = 0
  for (let index = first + 1; index < end; index++) assert(depths[index] < depths[index - 1])
  while (first < end) {
    const size = unitSize(first, end - first)
    assert(size >= 2 && size <= 7)
    groups++
    first += size
  }
  assert.equal(first, end)
  return groups
}
test('Census partitions every record once and counts actual bank crossings in each file', () => {
  const crowd = population()
  for (const file of crowd.files) assert.equal(crowd.advance(), file.lane !== 599)
  assert.equal(crowd.depths.length, 601730)
  assert.equal(crowd.files.length, 600)
  let next = 5,
    groups = 1
  for (const file of crowd.files) {
    assert.equal(file.first, next)
    groups += checkFile(file, crowd.depths)
    next += file.length
  }
  assert.equal(next, crowd.depths.length)
  assert.equal(groups, 133914)
  assert.deepEqual(
    [...crowd.arrivals(0)],
    counts.map(() => 0),
  )
  assert.deepEqual([...crowd.arrivals(1)], counts)
  for (const fraction of [0.023, 0.027, 0.29, 0.58, 0.96]) {
    const edge = halfWidth - crowd.distance(fraction)
    let index = 0
    const actual = counts.map((count) => {
      let sum = 0
      const end = index + count
      while (index < end) sum += Number(crowd.depths[index++] >= edge)
      return sum
    })
    assert.deepEqual([...crowd.arrivals(fraction)], actual)
  }
  assert(crowd.depths.every((depth) => depth + crowd.distance(1) > halfWidth))
  const samples = households()
  assert.equal(new Set(samples.map((sample) => sample.tribe)).size, 12)
  assert.deepEqual(
    samples.filter((group) => group.armed).map((group) => group.tribe),
    [1, 3, 6],
  )
  for (const group of samples) {
    const file = crowd.files.find((file) => file.first === group.first)
    assert.equal(unitSize(file.first, file.length), 6)
    assert.equal(file.armed, group.armed)
    assert.equal(group.roles.includes('child'), !group.armed)
    if (group.armed) assert(group.roles.every((role) => role === 'man' || role === 'elder'))
  }
})

test('Each family walks forward together and finishes its last step before standing still', () => {
  for (let group = 0; group < tribes.length; group++) {
    let previous = -1
    for (let tick = 0; tick <= length * 100; tick++) {
      const distance = tick / 100
      const moved = familyTravel(group, distance)
      assert(moved > previous && moved >= 0 && moved <= length)
      assert((distance > 0 && distance < 96) || moved === distance)
      previous = moved
    }
  }
})
function checkSpacing(values, index) {
  const south = values[index],
    west = values[index + 2]
  assert(south - 0.4 > heldEdge + wallShift + 0.33)
  for (let other = 0; other < index; other += 4)
    assert(Math.hypot(south - values[other], west - values[other + 2]) > 0.8)
}
function checkStep(values, steps, index, side, pose) {
  const start = index * 8
  const scale = steps[start + 3]
  const offset = start + (side < 0 ? 0 : 4)
  const [south, level, west, phase] = values.subarray(index * 4, index * 4 + 4)
  const distance = familyTravel(Math.floor(index / 6), pose.progress * crossingLength)
  const exactPhase = walkingPhase(distance, scale)
  assert.equal(phase, Math.fround(exactPhase))
  const { forward, lift } = stepAt(exactPhase, scale, pose.weight, side)
  const depth = west + steps[offset] * scale
  assert(Math.abs(steps[offset] - forward) < 0.00003)
  const target = height(south + side * 0.113 * scale, depth) + 0.094 * lift * scale
  assert(Math.abs(level + steps[offset + 1] * scale - target) < 0.00002)
  if (index % 6 === 0 && side === 1) {
    const tip = height(south + 0.315 * scale, depth + 0.272 * scale) + 0.1 * lift * scale
    assert(Math.abs(level + steps[offset + 3] * scale - tip) < 0.00002)
  }
}
function checkMarch(pose, values, steps) {
  march(values, steps, pose, height, false)
  for (let index = 0; index < members; index++) {
    checkSpacing(values, index * 4)
    for (const side of [-1, 1]) checkStep(values, steps, index, side, pose)
  }
}
test('Both sandals and each staff track the sloping bed through arrival', () => {
  const values = new Float32Array(4 * members),
    steps = new Float32Array(8 * members)
  for (let tick = 0; tick < 960; tick++)
    checkMarch({ progress: tick / 10 / crossingLength, weight: 1 }, values, steps)
  for (let tick = 0; tick <= 180; tick++)
    checkMarch(arrivalPose({ progress: 1, arrival: arrivalSeconds - 3 + tick / 60 }), values, steps)
  assert(values.every((value, index) => index % 4 !== 2 || value > 26))
})
const reserved = new Set([
  ...grass,
  ...leaves,
  0x217e91,
  0x217e92,
  0xad8060,
  0xf1c186,
  0x495937,
  0x657742,
  0x85924f,
  0xadb759,
  0x758542,
])
function hoofTarget(pose, index) {
  const [south, behind, scale] = [
    [1, 13.6, 1],
    [0.63, 17.92, 0.61],
    [1.45, 18.34, 0.59],
  ][Math.floor(index / 4)]
  const side = index % 4 < 2 ? -1 : 1
  const front = index % 2 ? 1 : -1
  const travel = pose.progress * crossingLength
  const { forward, lift } = stepAt(walkingPhase(travel, scale), scale, pose.weight, front * side)
  const lateral = south + side * 0.135 * scale
  const depth = crossingStart + travel - behind + (0.41 * front + forward) * scale
  return [lateral, height(lateral, depth) + 0.12 * lift * scale, depth]
}
function checkHoof(points, pose, index) {
  const [south, level, west] = hoofTarget(pose, index)
  const base = points.filter((point) => Math.abs(point[1] - level) < 0.00001)
  const ring = [...new Map(base.map((point) => [point[0] + ',' + point[2], point])).values()]
  assert.equal(ring.length, 5)
  const center = (axis) => ring.reduce((sum, point) => sum + point[axis], 0) / 5
  assert(Math.abs(center(0) - south) < 0.00001 && Math.abs(center(2) - west) < 0.00001)
}
function checkStock(mesh, pose) {
  mesh.reset()
  convoy(mesh, height, pose)
  const { vertices } = mesh
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  assert(vertices.length / 12 < 4200)
  const hooves = []
  for (let index = 0; index < vertices.length; index += 4) {
    const tint = words[index + 3]
    assert(!reserved.has(tint) && tint >>> 16 !== 248 && tint <= 0xffffff)
    const south = vertices[index],
      west = vertices[index + 2]
    assert(south > 0 && south < 2)
    if (pose.weight === 0) assert(west > halfWidth)
    if (tint !== 0x36252a) continue
    hooves.push(vertices.subarray(index, index + 3))
    const clearance = vertices[index + 1] - height(south, west)
    assert(clearance > -0.025)
  }
  assert.equal(hooves.length, 12 * 48)
  for (let index = 0; index < 12; index++) checkHoof(hooves.slice(index * 48, (index + 1) * 48), pose, index)
}
test('Livestock and supplies stay on the dry track and settle on the west bank', () => {
  const mesh = batch()
  for (let distance = 0; distance <= 96; distance += 0.5)
    checkStock(mesh, { progress: distance / crossingLength, weight: 1 })
  for (let tick = 0; tick < 120; tick++)
    checkStock(mesh, arrivalPose({ progress: 1, arrival: arrivalSeconds - 2 + tick / 60 }))
  const rest = arrivalPose({ progress: 1, arrival: arrivalSeconds })
  checkStock(mesh, rest)
  for (const scale of [1, 0.61, 0.59]) {
    const phase = walkingPhase(length, scale)
    for (const side of [-1, 1]) assert.equal(Math.abs(stepAt(phase, scale, rest.weight, side).lift), 0)
  }
})
test('The riverbed camera stays dry and frames passing families beside the wall', () => {
  const panel = art('shots').river
  for (const aspect of [360 / 404, 1014 / 498]) {
    for (const station of [-30, -19, 0, 17, 28]) {
      checkCamera(panel, aspect, station)
    }
  }
})
function checkCamera(panel, aspect, station) {
  const view = cameraView(panel, [0, 0], aspect, 0, { wall: true, station, height, opening: 1 })
  const [south, eye, west] = view.position
  assert(eye >= height(south, west) + 1.15)
  for (const lane of [-2.57, -1.62, -0.67, 1]) {
    const [horizontal, vertical, depth, weight] = vec4.transformMat4(
      [lane, height(lane, station) + 0.92, station, 1],
      view.matrix,
    )
    assert(depth > 0 && Math.max(Math.abs(horizontal), Math.abs(vertical), depth) < weight)
  }
}

test('The selected camera and keyboard focus survive inspection of the bank', (context) => {
  const state = { progress: 0.64, opening: 1, performing: true, river: riverEffects(), snapshot: {} }
  const page = {
    body: {},
    createElement: () => ({
      focus() {
        page.activeElement = this
      },
    }),
  }
  globalThis.document = page
  context.after(() => {
    delete globalThis.document
  })
  const container = {
    children: [],
    replaceChildren() {
      page.activeElement = page.body
      this.children = []
    },
    append(button) {
      this.children.push(button)
    },
  }
  const noop = () => {}
  const sync = () => syncBank(state, container, Boolean(state.snapshot))
  const render = bankControls(state, container, sync, noop, noop)
  render()
  function switchView(index) {
    const button = container.children[index]
    button.focus()
    button.onclick()
    assert.equal(container.children[index].disabled, true)
    state.snapshot = {}
    sync()
    assert.equal(page.activeElement, container.children[index])
  }
  switchView(2)
  assert(state.wall)
  switchView(0)
  assert(state.river.bank)
  switchView(0)
  assert(state.wall && state.performing)
  assert.equal(state.progress, 0.64)
  switchView(1)
  assert(state.wide && !state.wall)
})

function overviewPage(context) {
  const page = new AbortController()
  const frames = new Set()
  const result = {}
  const canvas = { clientWidth: 360, getContext: () => null }
  const body = { insertRow: () => ({ append() {}, insertCell: () => ({}) }) }
  const details = Object.assign(new EventTarget(), {
    querySelector: (selector) => ({ canvas, tbody: body, 'tfoot td': result })[selector] ?? {},
  })
  const globals = {
    window: new EventTarget(),
    document: Object.assign(new EventTarget(), {
      createElement: (name) => (name === 'canvas' ? canvas : { style: {} }),
    }),
    requestAnimationFrame(callback) {
      frames.add(callback)
      return callback
    },
    cancelAnimationFrame(callback) {
      frames.delete(callback)
    },
    ResizeObserver: class {
      observe() {}
      disconnect() {}
    },
  }
  Object.assign(globalThis, globals)
  context.after(() => {
    page.abort()
    for (const key of Object.keys(globals)) delete globalThis[key]
  })
  function toggle(open) {
    details.open = open
    details.dispatchEvent(new Event('toggle'))
  }
  function advance() {
    const [callback] = frames
    frames.delete(callback)
    callback()
  }
  const count = () => Number(result.textContent.replace(/\D/g, ''))
  return { frames, details, signal: page.signal, toggle, advance, count }
}
test('The census can pause construction and retain exact arrival counts in bank view and on replay', (context) => {
  const page = overviewPage(context)
  const state = { progress: 0.42, arrival: 0, reduced: true, river: riverEffects() }
  const overview = tribeOverview(page.details, state, page.signal)
  assert.equal(page.frames.size, 0)
  page.toggle(true)
  page.advance()
  assert.equal(page.frames.size, 1)
  page.toggle(false)
  assert.equal(page.frames.size, 0)
  page.toggle(true)
  for (let tick = 0; tick < 1500 && page.frames.size; tick++) page.advance()
  const paused = page.count()
  assert(paused > 0 && paused < 601730)
  state.river = { bank: -23, saved: state.progress }
  state.progress = 0.08
  overview.update(true)
  assert.equal(page.count(), paused)
  state.river = riverEffects()
  state.progress = 1
  state.arrival = arrivalSeconds
  overview.update(true)
  assert.equal(page.count(), 601730)
  state.progress = state.arrival = 0
  overview.update(true)
  assert.equal(page.count(), 0)
})
