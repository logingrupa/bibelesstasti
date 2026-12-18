import { prepareWalkers } from './walkers.js'
import { decodePeople, sizes } from './models.js'

function loadScript(token, url) {
  return new Promise((resolve, reject) => {
    if (!url) throw Error('Missing people URL')
    const script = (token.script = document.createElement('script'))
    script.src = url
    script.onload = () => resolve(script.people ?? script.cast)
    script.onerror = reject
    document.head.append(script)
  })
}
function detach({ script }) {
  if (!script) return
  script.onload = script.onerror = null
  delete script.people
  delete script.cast
  script.remove()
}
async function pixels(atlas, size) {
  const image = new Image()
  image.src = 'data:image/jpeg;base64,' + atlas
  await image.decode()
  if (image.naturalWidth !== size || image.naturalHeight !== size) throw Error('Invalid atlas size')
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) throw Error('Canvas unavailable')
  context.drawImage(image, 0, 0)
  const { data } = context.getImageData(0, 0, size, size)
  if (data.byteLength !== size * size * 4) throw Error('Invalid atlas pixels')
  return new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
}

async function legacy(source, chapter, variant) {
  const people = decodePeople(source, chapter.panels, sizes[variant])
  people.pixels = await pixels(source.atlas, people.size)
  return people
}
export function channel(panel) {
  return panel.prop === 'crossing' ? 'walkers' : 'people'
}
export function peopleLoader(chapter, state, sync) {
  let pending
  const failed = new Set()
  function cancel() {
    if (pending) detach(pending)
    pending = undefined
  }
  async function load(token) {
    const { key, variant } = token
    try {
      const source = await loadScript(token, chapter[key]?.[variant])
      if (token !== pending) return
      detach(token)
      const result = await (key === 'walkers'
        ? prepareWalkers(source, variant)
        : legacy(source, chapter, variant))
      if (token !== pending) return
      state[key] = result
    } catch {
      if (token !== pending) return
      detach(token)
      failed.add(key)
    }
    pending = undefined
    sync()
  }
  return {
    get failed() {
      return failed.has(channel(state.panel))
    },
    request(width) {
      const key = channel(state.panel)
      if (pending || failed.has(key) || state[key] || document.hidden || !(width > 0)) return
      pending = { key, variant: width <= 640 ? 'compact' : 'regular' }
      load(pending)
    },
    cancel,
  }
}
