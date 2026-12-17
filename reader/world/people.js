import { decodePeople, sizes } from './models.js'

function loadScript(token, url) {
  return new Promise((resolve, reject) => {
    if (!url) throw Error('Missing people URL')
    const script = (token.script = document.createElement('script'))
    script.src = url
    script.onload = () => resolve(script.people)
    script.onerror = reject
    document.head.append(script)
  })
}
function detach({ script }) {
  if (!script) return
  script.onload = script.onerror = null
  delete script.people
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
export function peopleLoader(chapter, state, sync) {
  let pending,
    variant,
    failed = false
  async function load(token) {
    try {
      const source = await loadScript(token, chapter.people?.[variant])
      if (token !== pending) return
      detach(token)
      const people = decodePeople(source, chapter.panels, sizes[variant])
      people.pixels = await pixels(source.atlas, people.size)
      if (token !== pending) return
      state.people = people
    } catch {
      if (token !== pending) return
      detach(token)
      failed = true
    }
    pending = undefined
    sync()
  }
  return {
    get failed() {
      return failed
    },
    request(width) {
      if (pending || failed || state.people || document.hidden || !(width > 0)) return
      variant ??= width <= 640 ? 'compact' : 'regular'
      pending = {}
      load(pending)
    },
    cancel() {
      if (pending) detach(pending)
      pending = undefined
    },
  }
}
