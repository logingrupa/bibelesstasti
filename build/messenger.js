import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { escapeHtml } from '../shared/html.js'
import { checkMesh, limits, roles, layout } from '../reader/messenger/mesh.js'
import { duration, voiceStart } from '../reader/messenger/motion.js'
import { bundleScript, licenseBanner, shortHash } from './assets.js'
import { readArt } from './world-data.js'

function literal(value) {
  return JSON.stringify(value).replace(
    /[<>\u2028\u2029]/g,
    (letter) => '\\u' + letter.charCodeAt(0).toString(16).padStart(4, '0'),
  )
}
function decode(value, field) {
  assert(typeof value === 'string' && value.length, field)
  const bytes = Buffer.from(value, 'base64')
  assert.equal(bytes.toString('base64'), value, field)
  return bytes
}
export function castScript(actors, tier) {
  assert(Array.isArray(actors) && actors.length === roles.length, 'cast length')
  for (const [index, actor] of actors.entries()) {
    const maxOutputLength = layout(actor, index, tier)
    const mesh = decode(actor.mesh, actor.role + ' mesh')
    checkMesh(actor, gunzipSync(mesh, { maxOutputLength }))
  }
  const script = 'document.currentScript.cast=' + literal(actors) + '\n'
  assert(Buffer.byteLength(script) <= limits[tier].kibibytes * 1024, tier + ' script size')
  return script
}
export function checkVoice(chapter, voice) {
  const line = chapter.panels[0].beats.at(-1)
  assert(
    /^"[^"]+"$/.test(line) && line.slice(1, -1) === voice.quote && chapter.verses.lv[0].endsWith(voice.quote),
    'quote',
  )
  const wav = decode(voice.audio, 'voice.audio')
  assert(wav.length > 44 && wav.length <= 200 * 1024 && wav.length % 2 === 0, 'voice size')
  assert(
    wav.toString('ascii', 0, 4) === 'RIFF' &&
      wav.readUInt32LE(4) === wav.length - 8 &&
      wav.toString('ascii', 8, 16) === 'WAVEfmt ',
    'voice RIFF',
  )
  assert(
    wav.readUInt32LE(16) === 16 &&
      wav.readUInt16LE(20) === 1 &&
      wav.readUInt16LE(22) === 1 &&
      wav.readUInt32LE(24) === 22050 &&
      wav.readUInt32LE(28) === 44100 &&
      wav.readUInt16LE(32) === 2 &&
      wav.readUInt16LE(34) === 16,
    'voice PCM',
  )
  assert(wav.toString('ascii', 36, 40) === 'data' && wav.readUInt32LE(40) === wav.length - 44, 'voice data')
  const seconds = (wav.length - 44) / 44100
  assert(seconds + voiceStart <= duration, 'voice duration')
  assert(Array.isArray(voice.cues) && voice.cues.length >= 2 && voice.cues.length <= 256, 'voice cues')
  let previous = -1
  for (const cue of voice.cues) {
    assert(
      Array.isArray(cue) &&
        cue.length === 2 &&
        Number.isInteger(cue[0]) &&
        cue[0] > previous &&
        cue[0] < seconds * 1000 &&
        typeof cue[1] === 'string' &&
        cue[1].length === 1,
      'voice cue',
    )
    previous = cue[0]
  }
  assert(voice.cues[0][0] === 0 && voice.cues.at(-1)[1] === '$', 'voice endpoints')
  return line
}
export async function publishMessenger(chapter, publish) {
  const { path, slug, number } = chapter
  try {
    const voice = readArt(path, 'messenger/voice.json', 280)
    const quote = checkVoice(chapter, voice)
    const urls = {}
    for (const [tier, limit] of Object.entries(limits)) {
      const actors = readArt(path, 'messenger/' + tier + '.json', limit.kibibytes)
      const script = castScript(actors, tier)
      const filename = 'messenger-' + tier + '.js'
      publish(path + filename, script)
      urls[tier] = './' + filename + '?v=' + shortHash(script)
    }
    const code = await bundleScript('reader/messenger/main.js', {
      minify: true,
      banner: { js: licenseBanner('wgpu-matrix') },
    })
    assert(code.length <= 180 * 1024, 'messenger runtime size')
    publish('assets/messenger.js', code)
    const data = {
      slug,
      number,
      panels: { length: chapter.panels.length },
      urls,
      voice: voice.audio,
      cues: voice.cues,
    }
    const values = {
      reference: escapeHtml(chapter.panels[0].reference),
      quote: escapeHtml(quote),
      runtime: shortHash(code),
      data: literal(data),
    }
    const page = readFileSync('reader/messenger/index.html', 'utf8').replace(
      /{{(\w+)}}/g,
      (_match, key) => values[key],
    )
    assert(Buffer.byteLength(page) <= 300 * 1024, 'messenger HTML size')
    publish(path + 'messenger.html', page)
    return urls
  } catch (error) {
    throw Error(path + ' messenger ' + error.message, { cause: error })
  }
}
