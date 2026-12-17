import { decodePeople, sizes } from '../reader/world/models.js'
import { faceOrigin } from '../reader/world/atlas.js'
import { runInNewContext } from 'node:vm'
import { paletteTable } from '../build/palette.js'
import { createScene, decodePalette, uniformBytes } from '../reader/world/scene.js'
import { palettePixels } from '../reader/world/webgl.js'
import { vec4 } from 'wgpu-matrix'
import { cameraView, pickTarget, skyLight } from '../reader/world/camera.js'
import { advanceHour, advanceAction, canActivate, startReplay, stopActions } from '../reader/world/timing.js'
import { crossingPose, plantedLeg } from '../reader/world/crossing.js'
import { triangleHeight } from '../reader/world/surface.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { readCatalog, loadChapter } from '../build/load-chapter.js'
import { worldData } from '../build/world-data.js'
import { createRoutes } from '../server/routes.js'
import { actor } from '../reader/world/actors.js'
import { batch } from '../reader/world/geometry.js'
import { landscape } from '../reader/world/land.js'
import { rimRadius, floorLevel, thorns } from '../reader/world/hollow.js'
import { props } from '../reader/world/props.js'
import { bedHeight, crossingSurface } from '../reader/world/river.js'

const chapters = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
const chapter = chapters.find((entry) => entry.path === 'sogu/2/')
const data = worldData(chapter)
const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const art = (name) => JSON.parse(read('books/sogu/2/art/' + name + '.json'))
const models = art('people')
const people = decodePeople(models.regular, data.panels, sizes.regular)
const compact = decodePeople(models.compact, data.panels, sizes.compact)
const hash = (values) => createHash('sha256').update(values).digest('hex')

test('The world is an optional page and never part of a comic download', () => {
  const routes = createRoutes(chapters)
  assert.equal(routes.get('assets/world.js').filename, 'assets/world.js')
  for (const entry of chapters) {
    const path = entry.path
    assert.equal(routes.has(path + 'world.html'), entry.hasWorld)
    for (const file of ['world-data.js', 'world-people.js', 'world-people-small.js'])
      assert.equal(routes.has(path + file), entry.hasWorld)
    assert.equal(read('dist/' + path + 'index.html').includes('id="world"'), entry.hasWorld)
    assert.doesNotMatch(
      read('dist/' + path + 'chapter.js'),
      /hasWorld|world-(?:data|people)|document\.currentScript\.people|WorldDEM-30/,
    )
  }
  assert.doesNotMatch(
    read('dist/assets/reader.js'),
    /GPUBufferUsage|world-(?:data|people)|document\.currentScript\.people/,
  )
  assert.match(read('dist/assets/world.js'), /Copyright[\s\S]+Shallot/i)
  assert.match(read('dist/sogu/2/world.html'), /Copernicus WorldDEM-30/)
})
test('Without WebGPU the standalone page tries only WebGL 2 and keeps the selected verse readable', async () => {
  let registered
  const contexts = []
  const elements = {}
  const noop = () => undefined
  const canvas = {
    style: {},
    dataset: {},
    hasAttribute: () => true,
    setAttribute: noop,
    removeAttribute: noop,
    getContext(type) {
      contexts.push(type)
      return null
    },
  }
  const document = {
    querySelector: () => canvas,
    getElementById(name) {
      return (elements[name] ??= {
        setAttribute: noop,
        add: noop,
        replaceChildren: noop,
        append: noop,
        children: [],
      })
    },
    createElement: () => ({}),
    addEventListener(event, listener) {
      if (event === 'world-ready') registered = listener
    },
  }
  runInNewContext(read('dist/assets/world.js'), {
    document,
    window: { addEventListener: noop },
    AbortController,
    matchMedia: () => ({ matches: false }),
    URL,
    location: { href: 'file:///sogu/2/world.html#7-kjv' },
    history: { replaceState: noop },
    navigator: {},
    Option: class {},
    cancelAnimationFrame: noop,
  })
  await registered({ detail: data })
  assert.deepEqual(contexts, ['webgl2'])
  assert.equal(elements.text.textContent, data.verses.kjv[6])
  assert.equal(elements.back.hash, '#7-kjv')
  assert.equal(elements.replay.disabled, true)
  assert.match(elements.status.textContent, /WebGL 2/)
})
test('WebGL palette texels match the WebGPU lookup table in RGB order', () => {
  const palette = paletteTable()
  const decoded = decodePalette(palette)
  const { steps, pixels } = palettePixels(decoded)
  assert.equal(pixels.length, 4 * steps ** 3)
  for (const [index, entry] of Buffer.from(palette.indices, 'base64').entries()) {
    const offset = index * 4
    const tint = pixels[offset] * 65536 + pixels[offset + 1] * 256 + pixels[offset + 2]
    assert.equal(tint, palette.colors[entry])
    assert.equal(pixels[offset + 3], 255)
  }
})
test('Both renderers rebuild only changed geometry and publish picking data on submission', () => {
  let landscapes = 0,
    poses = 0,
    snapshot
  const state = {
    people,
    panel: data.panels[1],
    look: [0, 0],
    hour: 12,
    progress: 0,
    elapsed: 0,
    submitted: 0,
    onFrame(frame) {
      snapshot = frame
    },
  }
  const stage = {
    write() {
      landscapes++
    },
  }
  const figures = {
    write() {
      poses++
    },
  }
  const prepare = createScene(data, state, stage, figures)
  const frame = prepare(360, 404)
  assert.equal(frame.values.byteLength, uniformBytes)
  assert.equal(frame.values[23], 404)
  assert.equal(frame.values[33], Math.fround(360 / 404))
  assert.ok(frame.values.every(Number.isFinite))
  assert.equal(snapshot, undefined)
  frame.commit()
  assert.equal(snapshot.panel, state.panel)
  assert.equal(snapshot.aspect, 360 / 404)
  assert.ok(snapshot.targets.length)
  state.look = [0.35, 0.12]
  state.hour = 0
  prepare(900, 480).commit()
  assert.deepEqual([landscapes, poses], [1, 1])
  state.glance = { index: 0, angle: 0.5 }
  prepare(900, 480).commit()
  assert.deepEqual([landscapes, poses], [1, 2])
  state.glance = null
  state.panel = data.panels[6]
  prepare(900, 480).commit()
  assert.deepEqual([landscapes, poses], [2, 3])
  const restored = createScene(data, state, stage, figures)
  restored(900, 480).commit()
  assert.deepEqual([landscapes, poses, state.submitted], [3, 4, 5])
})
test('Signed grids match independent GeoTIFF samples including the N31 and N32 seam', () => {
  const expected = {
    gilgala: '850c68666f069a422f3d1d5ddf454afd34a392a1c2dc7473515d378050b03d75',
    bohima: '5ab18e85718f183374de1dc802031ef462e2af46601a13e8d5d262454e126b35',
    jordana: '6ebcd87d5da3c0284c069c729225902c642fa3a34b95cdd444ff52db4e8d7c1f',
    timnat: '4013cd326694ab186ccbc019a224cca4c5ed1b9ed21d64ca52ec81ad1c6bd0a2',
  }
  for (const [key, digest] of Object.entries(expected))
    assert.equal(hash(JSON.stringify(data.grids[key].heights)), digest)
  const { channel } = data.grids.jordana
  assert.equal(channel[544], -389.4)
  assert.equal(Math.abs(bedHeight(channel, 0, 0)), 0)
  assert.ok(bedHeight(channel, -3, 0) < 0.38)
  assert.ok(bedHeight(channel, -3, -6) > 0.38)
})
test('Reject incomplete scene, cast, camera and terrain data with field names', () => {
  const shots = art('shots'),
    terrain = art('terrain')
  const invalid = (change) => worldData(chapter, { ...shots, angel: { ...shots.angel, ...change } }, terrain)
  assert.throws(() => invalid({ camera: [0, 0, 0] }), /sogu\/2\/shots.json angel camera/)
  assert.throws(() => invalid({ cast: [{ role: 'outside' }] }), /angel role/)
  assert.throws(() => invalid({ place: 'unknown' }), /angel place/)
  assert.throws(() => worldData(chapter, {}, terrain), /shots.json scenes/)
  terrain.grids.jordana.channel.pop()
  assert.throws(() => worldData(chapter, shots, terrain), /river channel/)
  terrain.grids.timnat.heights[0] = NaN
  assert.throws(() => worldData(chapter, shots, terrain), /timnat heights/)
})
function checkMesh({ vertices }) {
  assert.equal(vertices.length % 12, 0)
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  for (let offset = 0; offset < vertices.length; offset += 4) {
    const packed = words[offset + 3]
    assert.ok(
      Number.isFinite(vertices[offset]) &&
        Number.isFinite(vertices[offset + 1]) &&
        Number.isFinite(vertices[offset + 2]),
    )
    assert.ok(packed >>> 28 === 8 || packed >>> 24 <= 126)
    assert.equal(packed >>> 31, words[offset - (offset % 12) + 3] >>> 31)
  }
}
function frame(panel, progress, height, cast) {
  const mesh = batch(cast)
  props(mesh, panel, progress)
  for (const person of panel.cast) actor(mesh, person, progress, { height })
  checkMesh(mesh)
  assert.ok(mesh.blockers.length <= 8)
  return hash(mesh.vertices)
}
test('Every shot has a finite landscape and a deterministic moving performance', () => {
  assert.equal(data.panels.length, 23)
  for (const panel of data.panels) {
    const land = batch()
    const crossing = landscape(land, data, panel)
    assert.ok(land.vertices.length > 0)
    checkMesh(land)
    for (const cast of [people, compact]) {
      const middle = frame(panel, 0.6, crossing?.height, cast)
      assert.equal(middle, frame(panel, 0.6, crossing?.height, cast))
      assert.notEqual(middle, frame(panel, 0, crossing?.height, cast), panel.scene)
    }
  }
})
test('MCP exposes bounded read-only inspection and preview without accepting arbitrary paths', async () => {
  const client = new Client({ name: 'world-tests', version: '1' })
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL('../build/world-mcp.js', import.meta.url))],
  })
  const call = (name, parameters) => client.callTool({ name, arguments: parameters })
  const readTool = async (name, parameters) => JSON.parse((await call(name, parameters)).content[0].text)
  try {
    await client.connect(transport)
    const { tools } = await client.listTools()
    assert.equal(tools.length, 3)
    assert.ok(tools.every((tool) => tool.annotations.readOnlyHint))
    const { scenes, landmarks } = await readTool('list_scenes', {})
    assert.equal(scenes.length, 23)
    assert.deepEqual(scenes[2].roles, ['traveler'])
    assert.deepEqual(
      (await readTool('inspect_scene', { verse: 3 })).illustration,
      data.panels[2].illustration,
    )
    assert.deepEqual(
      landmarks.map((place) => place.meters.center),
      [-210, 884, -362, 489],
    )
    const crossing = await readTool('inspect_scene', { verse: 7 })
    assert.equal(crossing.place, 'jordana')
    assert.equal((await readTool('preview_scene', { verse: 1, hour: 0 })).path, '/sogu/2/world.html?hour=0#1')
    assert.equal(
      (await readTool('preview_scene', { verse: 23, hour: 6.5, language: 'web' })).path,
      '/sogu/2/world.html?hour=6.5#23-web',
    )
    for (const params of [
      { verse: 24 },
      { verse: 1, hour: 27 },
      { verse: 1, language: 'bad' },
      { verse: 1, path: '../' },
    ]) {
      assert.equal((await call('preview_scene', params)).isError, true)
    }
  } finally {
    await client.close()
  }
})

test('The clock wraps at midnight and the light fades at both horizon crossings', () => {
  assert.ok(Math.abs(advanceHour(23.99, 60000) - 1 / 150) < 1e-10)
  for (const hour of [6, 18]) {
    for (const offset of [-0.01, 0, 0.01]) assert.ok(Math.abs(skyLight(hour + offset)[3]) < 0.005)
  }
  assert.deepEqual(skyLight(0).slice(0, 3).map(Math.round), [0, 0, -1])
})
test('Reset stays hidden until submission and reopens the discovery for explicit activation', () => {
  const state = { panel: data.panels[2], submitted: 12, progress: 0.4 }
  stopActions(state)
  startReplay(state, false)
  advanceAction(state, 0.1)
  startReplay(state, false)
  advanceAction(state, 0.1)
  assert.equal(state.progress, 0)
  advanceAction(state, 0.2)
  assert.equal(state.opacity, 0)
  assert.equal(canActivate(state), false)
  state.submitted++
  advanceAction(state, 0.01)
  advanceAction(state, 0.2)
  assert.ok(canActivate(state))
  assert.equal(state.performing, false)
  assert.equal(state.panel.discovery.answer, chapter.panels[2].discovery.answer)
  assert.equal(data.panels[19].discovery.answer, chapter.panels[19].discovery.answer)
  state.performing = true
  advanceAction(state, 0.2)
  assert.ok(state.progress > 0)
  state.snapshot = { panel: state.panel }
  startReplay(state, true)
  assert.equal(state.snapshot, null)
  assert.equal(state.progress, 0)
  assert.ok(canActivate(state))
})
test('Packed plant heights survive growth and never move the root', () => {
  const mesh = batch()
  mesh.plant(3, () => {
    for (let index = 0; index < 6000; index++) mesh.triangle([0, 3, 0], [0, 4, 0], [0, 9, 0], 0x85924f)
  })
  checkMesh(mesh)
  const words = new Uint32Array(mesh.vertices.buffer)
  assert.equal(words[3], 0x85924f)
  assert.equal(words[11], 0x7e85924f)
  assert.equal(words[mesh.vertices.length - 1], words[11])
})
test('Head targets follow the submitted camera and still respond after playback', () => {
  const panel = data.panels[1],
    mesh = batch(people)
  actor(mesh, panel.cast[0], 1)
  const before = hash(mesh.vertices)
  const rect = { left: 15, top: 69, width: 360, height: 404 }
  for (const look of [
    [-0.37, 0.18],
    [0.37, -0.13],
  ]) {
    const view = cameraView(panel, look, rect.width / rect.height)
    const [east, height, , weight] = vec4.transformMat4([...mesh.light.slice(0, 3), 1], view.matrix)
    const snapshot = { ...view, targets: mesh.targets }
    const hit = pickTarget(snapshot, rect, 15 + 180 * (1 + east / weight), 69 + 202 * (1 - height / weight))
    assert.equal(hit.index, 0)
    assert.equal(pickTarget(snapshot, rect, 20, 78), undefined)
  }
  mesh.reset()
  assert.equal(mesh.targets.length, 0)
  actor(mesh, panel.cast[0], 1, { glance: { index: 0, angle: 0.6 } })
  assert.notEqual(hash(mesh.vertices), before)
})
test('Crossing follows dry triangles and clears wide and portrait views', () => {
  const panel = data.panels[6]
  const { height, minimumEye } = crossingSurface(data.grids.jordana.channel)
  assert.equal(triangleHeight([0, 1, 2, 4], 2, 0.75, 0.25), 2)
  assert.ok(Number.isFinite(height(120, -90)))
  for (const person of panel.cast) {
    verifyWalk(person, height, minimumEye)
    const mesh = batch(people)
    actor(mesh, person, 1, { height })
    for (const aspect of [360 / 404, 1014 / 498]) verifyExit(panel, mesh, aspect, minimumEye)
  }
})
function verifyExit(panel, mesh, aspect, minimumEye) {
  for (const yaw of [-0.37, 0, 0.37]) {
    for (const pitch of [-0.13, 0.18]) {
      const view = cameraView(panel, [yaw, pitch], aspect, minimumEye)
      assert.ok(view.position[1] >= minimumEye)
      assert.ok(mesh.targets.every((target) => vec4.transformMat4([...target.center, 1], view.matrix)[3] < 0))
    }
  }
}
function verifyWalk(person, height, minimumEye) {
  const scale = person.role === 'child' ? 0.64 : 1
  for (let index = 0; index <= 110; index++) {
    const { travel, stride, phase } = crossingPose(index / 110, scale)
    const depth = person.depth + travel
    const surface = height(person.east, depth)
    assert.ok(surface + 1.9 * scale < minimumEye)
    const hips = { 12: person.east, 13: surface + scale * (0.719 - 0.48 * stride ** 2), 14: depth }
    const sign = Math.floor(phase) % 2 ? -1 : 1
    const { thigh, knee } = plantedLeg(height, hips, scale, phase, sign)
    const foot = depth - scale * (0.39 * Math.sin(thigh) + 0.315 * Math.sin(thigh + knee))
    const sole = hips[13] - scale * (0.39 * Math.cos(thigh) + 0.315 * Math.cos(thigh + knee) + 0.066)
    assert.ok(Math.abs(sole - height(person.east + sign * 0.098 * scale, foot)) < 0.025)
    assert.ok(Math.abs(person.east + sign * 0.098 * scale - 0.19 * Math.sin(foot * 1.7)) < 0.71)
  }
}

test('The traveler belongs only to the illustration and leaves the chapter text intact', () => {
  const shots = art('shots')
  const original = shots.thorns.illustration
  const validate = (change) => worldData(chapter, { ...shots, thorns: { ...shots.thorns, ...change } })
  assert.equal(data.panels[2].cue, shots.thorns.cue)
  assert.deepEqual(data.panels[2].cast, [])
  assert.deepEqual(data.panels[2].discovery, chapter.panels[2].discovery)
  assert.equal(data.panels.filter((panel) => panel.illustration).length, 1)
  assert.throws(() => validate({ cast: shots.angel.cast }), /thorns cast/)
  for (const illustration of [
    undefined,
    [],
    null,
    { ...original, role: 'angel' },
    { ...original, action: 'walk' },
    { ...original, depth: NaN },
    { ...original, depth: -5 },
    { ...original, yaw: 1 },
    { ...original, east: 1 },
    { ...original, other: 0 },
  ])
    assert.throws(() => validate({ illustration }), /sogu\/2\/shots.json thorns illustration/)
  shots.angel.illustration = original
  assert.throws(() => worldData(chapter, shots), /angel illustration/)
})
function points(mesh, accepts = () => true) {
  const vertices = mesh.vertices
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  const result = []
  for (let offset = 0; offset < vertices.length; offset += 4) {
    if (accepts(words[offset + 3])) result.push(vertices.slice(offset, offset + 3))
  }
  return result
}
test('Only the third scene has an open road above the floor, clear of branches and stones', () => {
  const mesh = batch()
  thorns(mesh)
  assert.ok(points(mesh).every(([east]) => Math.abs(east) > 1.2))
  mesh.reset()
  landscape(mesh, data, data.panels[2])
  const road = points(mesh, (tint) => tint === 0xdca15f)
  assert.ok(road.length > 0)
  assert.ok(road.every(([, , depth]) => Math.abs(depth) > rimRadius))
  assert.ok(
    points(mesh).some(
      ([east, height, depth]) => east === 0 && depth === 0 && Math.abs(height - floorLevel) < 0.001,
    ),
  )
  const ground = points(mesh, (tint) => [0xca8b54, 0xc08a59, 0x88564a, 0xf6c482, 0xa46e46].includes(tint))
  assert.ok(ground.every(([east, , depth]) => Math.hypot(east, depth) > rimRadius))
})
function verifyCover(view, targets, loop) {
  const rect = { left: 0, top: 0, width: 400 * view.aspect, height: 400 }
  function project(point) {
    const [east, height, , weight] = vec4.transformMat4([...point, 1], view.matrix)
    return [east / weight, height / weight]
  }
  function tap(east, depth) {
    const [horizontal, vertical] = project([east, 0.055, depth])
    return pickTarget(
      { ...view, targets },
      rect,
      ((1 + horizontal) * rect.width) / 2,
      ((1 - vertical) * rect.height) / 2,
    )
  }
  assert.ok(loop.every((point) => project(point).every((value) => Math.abs(value) < 1)))
  assert.equal(tap(0, 0)?.index, -1)
  assert.equal(tap(1.01, 0)?.index, -1)
  assert.equal(tap(0, -1.13), undefined)
  assert.equal(tap(-1, 0), undefined)
}
test('Only the idle loop accepts taps, including the knot at the drag limits', () => {
  const panel = data.panels[2],
    mesh = batch(people)
  props(mesh, panel, 0)
  const loopColors = [0x563027, 0xf9c071, 0xc87c3a, 0x935026, 0xf5af52]
  const loop = points(mesh, (tint) => loopColors.includes(tint))
  const targets = mesh.targets.slice()
  mesh.reset()
  props(mesh, panel, 1)
  loop.push(...points(mesh, (tint) => loopColors.includes(tint)))
  assert.ok(loop.length > 0)
  assert.ok(
    loop.every(([east, , depth]) => Math.hypot(east, depth) > rimRadius && Math.hypot(east, depth) < 1.08),
  )
  assert.deepEqual(mesh.targets, [])
  assert.deepEqual(mesh.blockers, [])
  for (const aspect of [360 / 404, 641 / 720, 1014 / 498]) {
    for (const look of [
      [-0.37, -0.13],
      [-0.37, 0.18],
      [0.37, -0.13],
      [0.37, 0.18],
    ]) {
      const base = cameraView(panel, look, aspect)
      verifyCover(base, targets, loop)
      assert.deepEqual(cameraView(panel, look, aspect, 0, { progress: 1, reduced: true }), base)
      const close = cameraView(panel, look, aspect, 0, { progress: 1 })
      assert.ok(close.position[1] > 0.4)
      assert.ok(close.position[2] < base.position[2])
      verifyFace(mesh, close)
      verifyFace(mesh, base)
    }
  }
})
function verifyFace(mesh, view) {
  const [left, top] = faceOrigin(mesh.people.models.traveler.tile)
  const face = points(
    mesh,
    (packed) =>
      packed >>> 31 &&
      Math.abs((packed & 1023) - left - 128) < 58 &&
      Math.abs(((packed >>> 10) & 1023) - top - 128) < 46,
  )
  assert.ok(face.length > 0)
  for (const point of face) {
    const [east, height, depth, weight] = vec4.transformMat4([...point, 1], view.matrix)
    assert.ok(point[1] > 0 && depth > 0 && Math.max(Math.abs(east), Math.abs(height), depth) < weight)
  }
}
