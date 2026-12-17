import { armRenderer } from './arms.js'
import { clamp } from '../engine/drawing.js'

function patch(left, top, width, height) {
  return (horizontal, vertical, light) => {
    const column = left + Math.round(5 + clamp(horizontal) * (width - 11))
    const row = top + Math.round(5 + clamp(vertical) * (height - 11))
    const brightness = Math.round(Math.min(255, Math.max(0, 200 * light)))
    return 0x80000000 | column | (row << 10) | (brightness << 20)
  }
}
export function faceOrigin(tile) {
  return [(tile % 4) * 256, Math.floor(tile / 4) * 256]
}
function surfaces(tile) {
  const column = tile * 128
  return {
    face: patch(...faceOrigin(tile), 256, 256),
    closed: patch(column, 896, 128, 128),
    skin: patch(768, 256 + tile * 32, 256, 32),
    hair: patch(column, 512, 128, 128),
    robe: patch(column, 640, 128, 128),
    tunic: patch(column, 640, 128, 94),
    sleeve: patch(column, 679, 128, 89),
    sash: patch(896, 640, 128, 128),
    wrap: patch(column, 768, 128, 96),
    trim: patch(column, 864, 128, 32),
    belt: patch(896, 512, 128, 128),
  }
}
function pigment(surface, part, slot, sign, lateral, height, depth) {
  const east = sign * lateral
  if (part === 'head' || part === 'closed') {
    const side = Math.abs(east)
    const offset = side + Math.max(0, 0.103 - side) * clamp((0.102 - depth) / 0.065)
    const horizontal = sign * offset
    const light = 1.04 - 0.17 * clamp((0.12 - depth) / 0.16) - east * 0.45
    return part === 'closed'
      ? surface.closed((59 + 400 * horizontal) / 117, (59 - 400 * height) / 117, light)
      : surface.face((123 + 800 * horizontal) / 245, (123 - 800 * height) / 245, light)
  }
  if (part === 'hair') {
    const light = 0.94 + 0.98 * height + 0.5 * depth - 0.7 * east
    const horizontal = 0.5 + east / 0.34
    if (slot === 14) return surface.trim(horizontal, 0.5, light)
    if (slot === 13) {
      const across = 0.5 + Math.atan2(east, depth) / (2 * Math.PI)
      return surface.wrap(across, (0.207 - height) / 0.63, light)
    }
    return surface.hair(horizontal, (0.19 - height) / 0.415, light)
  }
  const shade = 0.82 + 2.9 * depth - 3.2 * east + (part === 'foot' ? height * 3 : 0)
  return surface.skin(0.5 + east * 6, 0.5 + depth * 4, shade)
}
function corners(surface, part, points, triangles, sign) {
  const words = new Uint32Array(triangles.length)
  for (let index = 0; index < triangles.length; index += 4) {
    const slot = triangles[index + 3]
    for (let corner = index; corner < index + 3; corner++) {
      const start = triangles[corner] * 3
      words[corner] = pigment(surface, part, slot, sign, points[start], points[start + 1], points[start + 2])
    }
  }
  return words
}
export function wardrobe({ models, triangles }, role) {
  const model = models[role]
  if (model.wardrobe) return model.wardrobe
  const surface = surfaces(model.tile)
  const arm = armRenderer(model.arm, triangles.arm, surface.skin)
  const cache = {}
  function draw(mesh, frame, part, sign, amount = 0) {
    const hair = part === 'hair'
    const points = hair ? model.hair.points : part === 'closed' ? model.expression : model[part]
    const faces = hair ? model.hair.triangles : part === 'closed' ? triangles.head : triangles[part]
    const words = (cache[part + sign] ??= corners(surface, part, points, faces, sign))
    mesh.indexed(frame, points, faces, words, sign, amount ? model.expression : points, amount)
  }
  return (model.wardrobe = { surface, draw, arm, role })
}
