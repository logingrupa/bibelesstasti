import { easeBetween } from './timing.js'
import { mat4, vec3, vec4 } from 'wgpu-matrix'

export function cameraView(
  panel,
  [horizontal, vertical],
  aspect,
  minimumEye = 0,
  { progress = 0, reduced } = {},
) {
  let [distance, eye, target] = panel.camera
  if (panel.illustration && !reduced && progress > 0) {
    const zoom = easeBetween(progress, 0.34, 0.89)
    distance += (0.85 - distance) * zoom
    eye += (0.72 - eye) * zoom
    target += (0.13 - target) * easeBetween(progress, 0.47, 0.68)
    minimumEye = 0.42
  }
  const radius = distance / Math.min(1, aspect)
  const position = [
    radius * Math.sin(horizontal),
    Math.max(minimumEye, eye + radius * vertical),
    radius * Math.cos(horizontal),
  ]
  const view = mat4.lookAt(position, [0, target, 0], [0, 1, 0])
  const projection = mat4.perspective((40 * Math.PI) / 180, aspect, 0.04, 160)
  return { matrix: mat4.multiply(projection, view), focal: projection[5], aspect, position }
}
export function skyLight(hour) {
  const angle = ((hour - 6) * Math.PI) / 12
  const altitude = Math.sin(angle)
  const arc = altitude >= 0 ? angle : angle + Math.PI
  return [...vec3.normalize([0.22 * Math.cos(arc), 0.04 + 0.16 * Math.abs(altitude), -1]), altitude]
}
function onCover(matrix, horizontal, vertical, target) {
  const inverse = mat4.inverse(matrix)
  const near = vec3.transformMat4([horizontal, vertical, 0], inverse)
  const far = vec3.transformMat4([horizontal, vertical, 1], inverse)
  const amount = (target.center[1] - near[1]) / (far[1] - near[1])
  if (!(amount >= 0 && amount <= 1)) return
  const [east, , depth] = vec3.lerp(near, far, amount)
  const [offset, forward, radius] = target.knot
  if (Math.hypot(east, depth) <= target.radius || Math.hypot(east - offset, depth - forward) < radius)
    return target
}
export function pickTarget(snapshot, rect, left, top) {
  if (!snapshot || !rect.width || !rect.height) return
  const { matrix, focal, aspect, targets } = snapshot
  const horizontal = (((left - rect.left) / rect.width) * 2 - 1) * aspect
  const vertical = 1 - ((top - rect.top) / rect.height) * 2
  let closest
  for (const target of targets) {
    if (target.flat) return onCover(matrix, horizontal / aspect, vertical, target)
    const [east, height, depth, weight] = vec4.transformMat4([...target.center, 1], matrix)
    if (weight <= 0.04 || depth < 0 || depth > weight || weight >= closest?.weight) continue
    const offset = horizontal - (east * aspect) / weight
    const distance = Math.hypot(offset, vertical - height / weight)
    if (distance <= Math.max(32 / rect.height, (target.radius * focal) / weight))
      closest = { index: target.index, weight, offset }
  }
  return closest
}
