import { crossingStart, crossingLength } from './dimensions.js'
import { easeBetween } from './timing.js'
import { mat4, vec3, vec4 } from 'wgpu-matrix'

const fieldAngle = (40 * Math.PI) / 180
function riverView(
  [distance, eye, target],
  horizontal,
  vertical,
  aspect,
  minimumEye,
  { progress, reduced, height, opening, wide, distanceBeyond },
) {
  const overview = Math.min(134, Math.max(40, (1.3 * -crossingStart) / (aspect * Math.tan(fieldAngle / 2))))
  const tilt = reduced ? 0 : wide ? 1 : 1 - easeBetween(opening, 0.62, 1)
  const approach = reduced || wide ? 0 : easeBetween(progress, 0, 0.134)
  const reveal =
    reduced || wide ? 0 : easeBetween(progress, 0.075, 0.2) * (1 - easeBetween(progress, 0.34, 0.52))
  distance += reveal * 12
  eye += reveal * 3.25
  const radius = overview * (distance / overview) ** approach
  const follow = (overview - radius) / (overview - distance)
  const west = (crossingStart + crossingLength * progress + distanceBeyond) * follow
  const floor = height?.(0, west) ?? 0
  const angle =
    horizontal + tilt * 0.24 + approach * (1.04 + 0.11 * Math.cos(progress * Math.PI * 2)) + reveal * 0.13
  const south = radius * Math.cos(angle)
  const depth = west + radius * Math.sin(angle)
  const lift = Math.max(-6, Math.min(6, radius * vertical))
  const level =
    (1 - follow) * Math.max(minimumEye, overview * (0.3 + 0.38 * tilt)) + follow * (floor + eye) + lift
  const position = [south, Math.max((height?.(south, depth) ?? 0) + 1.15, level), depth]
  return project(position, [0, floor + target, west], aspect, 0.25, 850)
}
function project(position, focus, aspect, near, far) {
  const view = mat4.lookAt(position, focus, [0, 1, 0])
  const projection = mat4.perspective(fieldAngle, aspect, near, far)
  return { matrix: mat4.multiply(projection, view), focal: projection[5], aspect, position }
}
export function cameraView(
  panel,
  [horizontal, vertical],
  aspect,
  minimumEye = 0,
  {
    progress = 0,
    reduced,
    height,
    bank,
    wall,
    station = 0,
    opening = 1,
    wide = false,
    distanceBeyond = 0,
  } = {},
) {
  if (bank) {
    const angle = 0.055 + horizontal
    const radius = 7.1
    return project(
      [radius * Math.cos(angle), 6.8 + vertical * radius, bank + radius * Math.sin(angle)],
      [0, 4.8, bank],
      aspect,
      0.25,
      850,
    )
  }
  if (wall && opening >= 1 && !reduced) {
    const angle = 0.49 + horizontal
    const radius = aspect < 1 ? 7.25 : 5.7
    const south = radius * Math.cos(angle) - 0.9
    const west = station + radius * Math.sin(angle)
    const floor = height(-0.9, station)
    const level = Math.max(height(south, west) + 1.15, floor + 2.45 + vertical * radius)
    return project([south, level, west], [-0.9, floor + 0.94, station], aspect, 0.25, 850)
  }
  if (panel.prop === 'crossing')
    return riverView(panel.camera, horizontal, vertical, aspect, minimumEye, {
      progress,
      reduced,
      height,
      opening,
      wide,
      distanceBeyond,
    })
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
  return project(position, [0, target, 0], aspect, 0.04, 160)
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
  const crossing = snapshot.panel?.prop === 'crossing'
  let closest
  for (const target of targets) {
    if (target.flat) return onCover(matrix, horizontal / aspect, vertical, target)
    const [east, height, depth, weight] = vec4.transformMat4([...target.center, 1], matrix)
    if (weight <= 0.04 || depth < 0 || depth > weight) continue
    const offset = horizontal - (east * aspect) / weight
    const distance = Math.hypot(offset, vertical - height / weight)
    if (distance > Math.max(32 / rect.height, (target.radius * focal) / weight)) continue
    const priority = crossing ? distance : weight
    if (!closest || priority < closest.priority || (priority === closest.priority && weight < closest.weight))
      closest = { index: target.index, weight, offset, priority }
  }
  return closest
}
