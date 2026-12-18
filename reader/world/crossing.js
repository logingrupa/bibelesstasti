import { crossingLength, arrivalDistance } from './dimensions.js'
export const stepLength = 0.52
export function walkingHips(stride) {
  return 0.719 - 0.48 * stride ** 2
}
export function walkingStride(phase) {
  return -0.37 * Math.cos(phase * Math.PI)
}
export function walkingPhase(travel, scale) {
  return travel / (stepLength * scale)
}
export function walkingStep(travel, scale) {
  const phase = walkingPhase(travel, scale)
  return { phase, stride: walkingStride(phase) }
}
export function crossingTravel(progress) {
  return progress * crossingLength
}
export function crossingPose(progress, scale) {
  const travel = crossingTravel(progress)
  return { travel, ...walkingStep(travel, scale), bend: 0, lean: 0.04, reach: 0, turn: 0 }
}
export function stepAt(phase, scale, weight = 1, sign = 1) {
  const cycle = (phase + (sign < 0 ? 1 : 0)) % 2
  if (cycle <= 1) return { forward: stepLength * (0.5 - cycle), lift: 0 }
  const swing = cycle - 1
  const remaining = weight < 1 ? walkingPhase(crossingLength + arrivalDistance, scale) - phase : 1
  const last = swing + remaining < 1
  const part = last ? swing / (swing + Math.max(0, remaining)) : swing
  const reach = last ? 0.5 : 1
  return {
    forward: stepLength * (reach * part * part * (3 - 2 * part) - 0.5),
    lift: weight * Math.sin(Math.PI * part),
  }
}
function mark(mesh, height, east, depth, width, length, tint, offset) {
  const point = (horizontal, vertical) => [horizontal, height(horizontal, vertical) + offset, vertical]
  const center = point(east, depth)
  let previous = point(east, depth + length)
  for (let index = 1; index <= 12; index++) {
    const angle = (index * Math.PI) / 6
    const next = point(east + Math.sin(angle) * width, depth + Math.cos(angle) * length)
    mesh.triangle(center, next, previous, tint)
    previous = next
  }
}
export function crossingTracks(mesh, height, base, phase, scale, spacing = 0.098) {
  const east = base[12],
    depth = base[14]
  mark(mesh, height, east, depth, 0.4 * scale, 0.24 * scale, 0x553841, 0.013)
  const last = Math.floor(phase)
  for (let step = Math.max(0, last - 23); step <= last; step++) {
    const lateral = east + (step % 2 ? -spacing : spacing) * scale
    const forward = depth + (step + 0.5 - phase) * stepLength * scale
    mark(mesh, height, lateral, forward + 0.09 * scale, 0.068 * scale, 0.078 * scale, 0x815042, 0.007)
    mark(mesh, height, lateral, forward - 0.025 * scale, 0.052 * scale, 0.044 * scale, 0x815042, 0.007)
  }
}
export function plantedLeg(height, hips, scale, phase, sign, spacing = 0.098, weight = 1) {
  const { forward, lift } = stepAt(phase, scale, weight, sign)
  const east = hips[12] + sign * spacing * scale
  const depth = hips[14] + forward * scale
  const slope = Math.atan2(height(east, depth + 0.13) - height(east, depth - 0.13), 0.26)
  const drop = (hips[13] - height(east, depth)) / scale - 0.066 - 0.105 * lift
  const length = Math.min(0.705, Math.hypot(drop, forward))
  const knee = Math.acos(Math.min(1, (length ** 2 - 0.39 ** 2 - 0.315 ** 2) / (2 * 0.39 * 0.315)))
  const thigh = Math.atan2(-forward, drop) - Math.atan2(0.315 * Math.sin(knee), 0.39 + 0.315 * Math.cos(knee))
  return { thigh, knee, ankle: -slope - thigh - knee }
}
