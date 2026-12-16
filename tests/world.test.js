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
import { props } from '../reader/world/props.js'
import { bedHeight, crossingSurface } from '../reader/world/river.js'

const chapters = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
const chapter = chapters.find((entry) => entry.path === 'sogu/2/')
const data = worldData(chapter)
const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const art = (name) => JSON.parse(read('books/sogu/2/art/' + name + '.json'))
const hash = (values) => createHash('sha256').update(values).digest('hex')

test('The world is an optional page and never part of a comic download', () => {
  const routes = createRoutes(chapters)
  assert.equal(routes.get('assets/world.js').filename, 'assets/world.js')
  for (const entry of chapters) {
    const path = entry.path
    assert.equal(routes.has(path + 'world.html'), entry.hasWorld)
    assert.equal(routes.has(path + 'world-data.js'), entry.hasWorld)
    assert.equal(read('dist/' + path + 'index.html').includes('id="world"'), entry.hasWorld)
    assert.doesNotMatch(read('dist/' + path + 'chapter.js'), /hasWorld|world-data\.js|WorldDEM-30/)
  }
  assert.doesNotMatch(read('dist/assets/reader.js'), /GPUBufferUsage|world-data\.js/)
  assert.match(read('dist/assets/world.js'), /Copyright[\s\S]+Shallot/i)
  assert.match(read('dist/sogu/2/world.html'), /Copernicus WorldDEM-30/)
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
  assert.equal(vertices.length % 4, 0)
  const words = new Uint32Array(vertices.buffer, vertices.byteOffset, vertices.length)
  assert.ok(
    vertices.every((value, index) => (index % 4 === 3 ? words[index] >>> 24 <= 126 : Number.isFinite(value))),
  )
}
function frame(panel, progress, height) {
  const mesh = batch()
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
    const middle = frame(panel, 0.6, crossing?.height)
    assert.equal(middle, frame(panel, 0.6, crossing?.height))
    assert.notEqual(middle, frame(panel, 0, crossing?.height), panel.scene)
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
  startReplay(state, true)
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
    mesh = batch()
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
    const mesh = batch()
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
