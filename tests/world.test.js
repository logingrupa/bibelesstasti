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
import { bedHeight } from '../reader/world/river.js'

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
function frame(panel, progress) {
  const mesh = batch()
  props(mesh, panel, progress)
  for (const person of panel.cast) actor(mesh, person, progress)
  assert.ok(mesh.vertices.every(Number.isFinite))
  assert.ok(mesh.blockers.length <= 8)
  return hash(mesh.vertices)
}
test('Every shot has a finite landscape and a deterministic moving performance', () => {
  assert.equal(data.panels.length, 23)
  for (const panel of data.panels) {
    const land = batch()
    landscape(land, data, panel)
    assert.ok(land.vertices.length > 0 && land.vertices.every(Number.isFinite))
    const middle = frame(panel, 0.6)
    assert.equal(middle, frame(panel, 0.6))
    assert.notEqual(middle, frame(panel, 0), panel.scene)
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
