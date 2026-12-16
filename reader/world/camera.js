import { mat4, vec3, vec4 } from 'wgpu-matrix'

export function cameraView(panel, [horizontal, vertical], aspect, minimumEye = 0) {
  const [distance, eye, target] = panel.camera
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
export function pickTarget(snapshot, rect, left, top) {
  if (!snapshot || !rect.width || !rect.height) return
  const { matrix, focal, aspect, targets } = snapshot
  const horizontal = (((left - rect.left) / rect.width) * 2 - 1) * aspect
  const vertical = 1 - ((top - rect.top) / rect.height) * 2
  let closest
  for (const target of targets) {
    const [east, height, depth, weight] = vec4.transformMat4([...target.center, 1], matrix)
    if (weight <= 0.04 || depth < 0 || depth > weight || weight >= closest?.weight) continue
    const offset = horizontal - (east * aspect) / weight
    const distance = Math.hypot(offset, vertical - height / weight)
    if (distance <= Math.max(32 / rect.height, (target.radius * focal) / weight))
      closest = { index: target.index, weight, offset }
  }
  return closest
}
