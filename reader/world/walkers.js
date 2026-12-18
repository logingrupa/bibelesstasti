import { mat4, vec3 } from 'wgpu-matrix'
import { createPose } from '../messenger/motion.js'
import { checkMesh, layout } from '../messenger/mesh.js'
import { easeBetween } from './timing.js'

async function unpack(actor, index, tier) {
  const length = layout(actor, index, tier)
  const bytes = Uint8Array.from(atob(actor.mesh), (letter) => letter.charCodeAt(0))
  const data = new Uint8Array(length)
  let offset = 0
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  await stream.pipeTo(
    new WritableStream({
      write(chunk) {
        data.set(chunk, offset)
        offset += chunk.length
      },
    }),
  )
  if (offset !== length) throw Error('Walker length')
  checkMesh(actor, data)
  return data
}
function legParts(count, indices, view) {
  const parent = Uint32Array.from({ length: count }, (unused, index) => index)
  function root(index) {
    while (parent[index] !== index) {
      parent[index] = parent[parent[index]]
      index = parent[index]
    }
    return index
  }
  for (let index = 0; index < indices.length; index += 3) {
    const first = root(indices[index])
    parent[root(indices[index + 1])] = first
    parent[root(indices[index + 2])] = first
  }
  const components = new Map()
  for (let index = 0; index < count; index++) {
    const key = root(index)
    const part = components.get(key) ?? { low: Infinity, high: -Infinity }
    const level = view.getInt16(index * 16 + 4, true) / 16000
    part.low = Math.min(part.low, level)
    part.high = Math.max(part.high, level)
    components.set(key, part)
  }
  return (index) => {
    const part = components.get(root(index))
    return part.low < 0.16 && part.high <= 0.7
  }
}
function neutral(actor, index) {
  const pose = createPose({ ...actor, root: mat4.identity() }, index)
  const bones = pose(0, true).palette.slice()
  if (actor.role === 'elder') bones.set(pose(3, true).palette.subarray(48, 22 * 16), 48)
  return Array.from({ length: 25 }, (unused, slot) => bones.subarray(slot * 16, slot * 16 + 16))
}
function jointSlot(first, kind, leg, lateral) {
  if (first === 2) return kind === 6 ? 2 : 1
  if (first >= 22) return 4
  if (first >= 3) return 5
  if (kind === 7) return 3
  if (leg) return lateral < 0 ? 6 : 9
  return 0
}
function prepareVertex(view, index, bones, isLeg, elder) {
  const offset = index * 16
  const first = view.getUint8(offset + 12),
    second = view.getUint8(offset + 13)
  const weight = view.getUint8(offset + 14) / 255,
    kind = view.getUint8(offset + 15)
  const local = [0, 2, 4].map((delta) => view.getInt16(offset + delta, true) / (first === 2 ? 128000 : 16000))
  const move = (slot) => vec3.transformMat4(local, bones[slot])
  const point = vec3.lerp(move(first), move(second), weight)
  if (kind === 1) vec3.lerp(point, move(24), easeBetween(-local[2], 0.069, 0.122), point)
  const slot = jointSlot(first, kind, first === 1 && kind === 0 && isLeg(index), point[0])
  if (slot === 6 || slot === 9) {
    point[1] += Math.sign(point[0]) * (elder ? 1 : -1) * 0.027
  }
  if (first === 21) point[2] -= 0.0735 * (1 - easeBetween(point[2], 0.08, 0.76))
  const mode = kind >= 2 && kind <= 5 ? 64 : kind === 1 || kind === 6 ? 32 : 0
  const color = view.getUint32(offset + 8, false) & 0xffffff
  return [point[0], point[2], -point[1], color, mode + slot]
}
async function prepareActor(actor, index, tier) {
  const data = await unpack(actor, index, tier)
  const view = new DataView(data.buffer)
  const indices = new Uint16Array(data.buffer, actor.vertices * 16, actor.indices)
  const leg = legParts(actor.vertices, indices, view)
  const bones = neutral(actor, index)
  const elder = actor.role === 'elder'
  const points = Array.from({ length: actor.vertices }, (unused, vertex) =>
    prepareVertex(view, vertex, bones, leg, elder),
  )
  const head = bones[24]
  return {
    points,
    indices,
    scale: actor.root[10],
    spacing: elder ? 0.14 : 0.13,
    neck: [head[12], head[14], -head[13]],
  }
}
export async function prepareWalkers(cast, tier) {
  const actors = await Promise.all([2, 4].map((index) => prepareActor(cast[index], index, tier)))
  const count = actors.reduce((sum, actor) => sum + actor.indices.length, 0)
  if (count > 3 * (tier === 'compact' ? 65000 : 145000)) throw Error('Crossing triangle budget')
  const vertices = new Float32Array(count * 4)
  const words = new Uint32Array(vertices.buffer)
  let offset = 0
  const rigs = actors.map(({ points, indices, ...rig }, index) => {
    for (const vertex of indices) {
      const [south, level, west, color, tag] = points[vertex]
      vertices[offset++] = south
      vertices[offset++] = level
      vertices[offset++] = west
      words[offset++] = color | ((144 + 16 * index + tag) << 24)
    }
    return rig
  })
  return { vertices, rigs }
}
