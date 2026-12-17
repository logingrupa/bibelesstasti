import { roles, layout, checkMesh } from './mesh.js'
function loadFile(url) {
  const script = document.createElement('script')
  return new Promise((resolve, reject) => {
    script.onload = () => resolve(script.cast)
    script.onerror = () => reject(Error('Cast unavailable'))
    script.src = url
    document.head.append(script)
  }).finally(() => {
    script.onload = script.onerror = null
    delete script.cast
    script.remove()
  })
}
async function unpack(actor, index, tier) {
  const length = layout(actor, index, tier)
  const bytes = Uint8Array.from(atob(actor.mesh), (letter) => letter.charCodeAt(0))
  const data = new Uint8Array(length)
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader()
  let offset = 0
  try {
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      data.set(chunk.value, offset)
      offset += chunk.value.length
    }
  } finally {
    await reader.cancel()
  }
  if (offset !== length) throw Error('Cast length')
  checkMesh(actor, data)
  const { root, head, role, pivots, indices, vertices } = actor
  return { root, head, role, pivots, indices, vertices, data }
}
export async function loadCast(urls, tier) {
  const actors = await loadFile(urls[tier])
  if (!Array.isArray(actors) || actors.length !== roles.length) throw Error('Cast size')
  return Promise.all(actors.map((actor, index) => unpack(actor, index, tier)))
}
