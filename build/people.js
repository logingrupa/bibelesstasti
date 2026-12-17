import assert from 'node:assert/strict'
import { loadImage } from '@napi-rs/canvas'
import { readArt } from './world-data.js'
import { decodePeople, sizes } from '../reader/world/models.js'

export async function publishPeople(path, panels, publish, version) {
  const source = readArt(path, 'people.json', 768)
  assert.deepEqual(Object.keys(source).sort(), Object.keys(sizes).sort(), path + 'people.json variants')
  const urls = {}
  for (const [name, size] of Object.entries(sizes)) {
    const model = source[name]
    const compact = name === 'compact'
    const filename = compact ? 'world-people-small.js' : 'world-people.js'
    const code = 'document.currentScript.people=' + JSON.stringify(model).replaceAll('<', '\\u003c') + '\n'
    assert(Buffer.byteLength(code) <= (compact ? 224 : 384) * 1024, path + 'people.json ' + name + ' size')
    try {
      decodePeople(model, panels, size)
      const image = await loadImage(Buffer.from(model.atlas, 'base64'))
      assert(image.width === size && image.height === size, 'atlas dimensions')
    } catch (error) {
      throw Error(path + 'people.json ' + name + ' ' + error.message, { cause: error })
    }
    publish(path + filename, code)
    urls[name] = './' + filename + '?v=' + version(code)
  }
  return urls
}
