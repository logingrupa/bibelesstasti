export const limits = {
  compact: { vertices: 24000, triangles: 42000, kibibytes: 2304 },
  regular: { vertices: 46000, triangles: 82000, kibibytes: 4608 },
}
export const roles = ['angel', 'witness', 'elder', 'woman', 'child']
function values(list, count, limit) {
  return (
    Array.isArray(list) &&
    list.length === count &&
    list.every((value) => Number.isFinite(value) && Math.abs(value) <= limit)
  )
}
export function layout(actor, index, tier) {
  const { vertices, indices, mesh, root, head, role, pivots } = actor
  const cap = limits[tier]
  if (
    role !== roles[index] ||
    !values(root, 16, 3) ||
    !values(head, 16, 3) ||
    Math.abs(root[15] - 1) > 0.00001 ||
    Math.abs(head[15] - 1) > 0.00001
  )
    throw Error('cast transform ' + index)
  if (
    role === 'elder' &&
    (!Array.isArray(pivots) || pivots.length !== 16 || !pivots.every((point) => values(point, 3, 2)))
  )
    throw Error('elder pivots')
  if (role !== 'elder' && pivots !== undefined) throw Error('unexpected pivots')
  if (!Number.isInteger(vertices) || vertices < 3 || vertices > cap.vertices) throw Error(role + ' vertices')
  if (!Number.isInteger(indices) || indices < 3 || indices % 3 || indices > cap.triangles * 3)
    throw Error(role + ' indices')
  if (typeof mesh !== 'string' || !mesh.length || mesh.length > cap.kibibytes * 1024)
    throw Error(role + ' mesh')
  return vertices * 16 + indices * 2
}
export function checkMesh(actor, data) {
  const end = actor.vertices * 16
  if (data.length !== end + actor.indices * 2) throw Error(actor.role + ' length')
  const joints = new Set()
  for (let offset = 0; offset < end; offset += 16) {
    const joint = data[offset + 12]
    if (joint > 23 || data[offset + 13] > 23 || data[offset + 15] > 8)
      throw Error(actor.role + ' joint or material')
    if (actor.role !== 'elder' && [joint, data[offset + 13]].some((value) => value >= 5 && value <= 21))
      throw Error(actor.role + ' unexpected hand')
    joints.add(joint)
  }
  if (actor.role === 'elder' && (joints.size !== 23 || joints.has(0))) throw Error('elder finger weights')
  const triangles = new Uint16Array(data.buffer, data.byteOffset + end, actor.indices)
  for (const index of triangles) if (index >= actor.vertices) throw Error(actor.role + ' index')
}
