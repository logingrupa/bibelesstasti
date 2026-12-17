import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { vec3 } from 'wgpu-matrix'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { castScript, checkVoice } from '../build/messenger.js'
import { shortHash } from '../build/assets.js'
import { checkMesh, layout, limits } from '../reader/messenger/mesh.js'
import { clock } from '../reader/messenger/clock.js'
import { createPose, visemes, voiceStart } from '../reader/messenger/motion.js'
import { comicHandler } from '../server/http.js'

const text = (path) => readFileSync(path, 'utf8')
const art = (name) => JSON.parse(text('books/sogu/2/art/messenger/' + name + '.json'))
const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/2/'))
const page = text('dist/sogu/2/messenger.html')
const voice = art('voice')
test('Only Judges 2 links to the clip. Reading the chapter downloads no cast or speech', () => {
  for (const { path } of readCatalog()) {
    assert.equal(text('dist/' + path + 'index.html').includes('id="messenger"'), path === chapter.path)
    assert.doesNotMatch(text('dist/' + path + 'chapter.js'), /hasMessenger|messenger-|UklGR/)
  }
  assert.doesNotMatch(
    text('dist/assets/reader.js'),
    /messenger-compact|AudioBufferSourceNode|DecompressionStream/,
  )
  const runtime = text('dist/assets/messenger.js')
  assert.match(runtime, /Copyright .*Gregg Tavares/)
  assert(page.includes('messenger.js?v=' + shortHash(runtime)))
  assert.equal(page.split(voice.audio).length, 2)
})
test('The Latvian voice follows the quoted verse and its actual sound timings', () => {
  const line = checkVoice(chapter, voice)
  assert.equal(chapter.panels[0].beats.at(-1), line)
  assert.throws(() => checkVoice(chapter, { ...voice, quote: 'x' }), /quote/)
  assert.throws(() => checkVoice(chapter, { ...voice, audio: 'QQ==' }), /voice size/)
  assert.throws(() => checkVoice(chapter, { ...voice, cues: voice.cues.toReversed() }), /voice cue/)
  const shape = visemes(voice.cues)
  assert.equal(shape(0)[0], 0)
  assert.equal(shape(10)[0], 0)
  for (const [stamp, phone] of voice.cues) {
    const [open, width] = shape(voiceStart + stamp / 1000)
    if (phone === 'm' || phone === 'b') assert.equal(open, 0)
    if (phone === 'a') assert(open > 0.75)
    if (phone === 'u') assert(width < 12)
  }
})
function distances(actor, bytes, seconds) {
  const { palette } = createPose(actor, 2)(seconds, false)
  const bone = (slot) => palette.subarray(slot * 16, slot * 16 + 16)
  const staff = vec3.transformMat4([0, 0, 0], bone(21))
  const nearest = Array(6).fill(Infinity)
  for (let offset = 0; offset < actor.vertices * 16; offset += 16) {
    const key = bytes[offset + 12]
    if (key < 5 || key > 20) continue
    const point = [0, 2, 4].map((axis) => bytes.readInt16LE(offset + axis) / 16000)
    const primary = vec3.transformMat4(point, bone(key))
    const secondary = vec3.transformMat4(point, bone(bytes[offset + 13]))
    const joint = vec3.lerp(primary, secondary, bytes[offset + 14] / 255)
    const finger = Math.floor((key - 3) / 3)
    nearest[finger] = Math.min(nearest[finger], Math.hypot(joint[0] - staff[0], joint[1] - staff[1]))
  }
  return nearest
}
for (const tier of Object.keys(limits)) {
  const actors = art(tier)
  const elder = actors[2]
  const bytes = gunzipSync(Buffer.from(elder.mesh, 'base64'))
  test(tier + ' cast validates indices, byte limits and finger joints', () => {
    const script = castScript(actors, tier)
    assert.equal(text('dist/sogu/2/messenger-' + tier + '.js'), script)
    assert(page.includes('messenger-' + tier + '.js?v=' + shortHash(script)))
    assert.throws(() => layout({ ...elder, vertices: limits[tier].vertices + 1 }, 2, tier), /vertices/)
    assert.throws(() => layout({ ...elder, pivots: [] }, 2, tier), /pivots/)
    assert.throws(() => checkMesh(elder, bytes.subarray(0, -2)), /length/)
    const bad = Buffer.from(bytes)
    bad.writeUInt16LE(elder.vertices, elder.vertices * 16)
    assert.throws(() => checkMesh(elder, bad), /index/)
    bad[12] = 24
    assert.throws(() => checkMesh(elder, bad), /joint/)
  })
  test(tier + ' hand closes around the staff and maintains contact through the bow', () => {
    assert(
      distances(elder, bytes, 1)
        .slice(1, 5)
        .every((value) => value > 0.015),
    )
    for (const seconds of [1.5, 1.9, 2.25, 2.65, 7.8, 9.95]) {
      const gaps = distances(elder, bytes, seconds)
      assert(gaps.every((distance) => distance > 0.01))
      if (seconds >= 2.25) assert(gaps.every((distance) => distance < 0.0115))
    }
  })
  test(tier + ' blink, fabric and hair are deterministic on seek', () => {
    const pose = createPose(actors[0], 0)
    const before = pose(4.62, false).expression
    assert(before[0] > 0.98)
    assert.notDeepEqual(before.slice(2), pose(1, false).expression.slice(2))
    assert.deepEqual(pose(4.62, false).expression, before)
    assert.deepEqual(pose(4.62, true).expression.slice(2), [0, 0])
  })
}
test('Clip assets follow chapter routing, MIME, HEAD and ETag contracts', async (context) => {
  const server = createServer(await comicHandler('http://localhost/stories/'))
  context.after(() => {
    server.closeAllConnections()
    server.close()
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port + '/stories/'
  for (const file of [
    'assets/messenger.js',
    'sogu/2/messenger.html',
    'sogu/2/messenger-compact.js',
    'sogu/2/messenger-regular.js',
  ]) {
    const address = base + file
    const response = await fetch(address)
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-type'), file.endsWith('.html') ? /text\/html/ : /javascript/)
    assert.equal(await response.text(), text('dist/' + file))
    assert.equal((await fetch(address, { method: 'HEAD' })).status, 200)
    assert.equal(
      (await fetch(address + '?v=again', { headers: { 'If-None-Match': response.headers.get('etag') } }))
        .status,
      304,
    )
  }
  for (const path of ['sogu/3/messenger.html', 'sogu/2/messenger.json', 'sogu/2/messenger-unknown.js'])
    assert.equal((await fetch(base + path)).status, 404)
})
test('Play restores interrupted audio at the paused speech position', async (context) => {
  const starts = []
  const audio = {
    currentTime: 0,
    createGain: () => ({ gain: {}, connect() {} }),
    decodeAudioData: async () => ({ duration: 3 }),
    createBufferSource: () => ({
      connect() {},
      disconnect() {},
      stop() {},
      start(time, offset) {
        starts.push([time, offset])
      },
    }),
    async resume() {
      this.state = 'running'
      this.onstatechange?.()
    },
  }
  const original = Object.getOwnPropertyDescriptor(globalThis, 'AudioContext')
  context.after(() => {
    if (original) Object.defineProperty(globalThis, 'AudioContext', original)
    else delete globalThis.AudioContext
  })
  globalThis.AudioContext = function () {
    return audio
  }
  const player = clock(voice.audio, assert.fail)
  player.play()
  await new Promise(setImmediate)
  player.seek(voiceStart + 0.3)
  player.pause()
  audio.state = 'interrupted'
  audio.onstatechange()
  starts.length = 0
  player.play()
  assert.equal(audio.state, 'running')
  assert.equal(starts.length, 1)
  assert(Math.abs(starts[0][1] - 0.3) < 0.001)
})
