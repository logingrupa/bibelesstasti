import { mat4, vec3 } from 'wgpu-matrix'
import { crossingPose, crossingTracks, stepLength, plantedLeg } from './crossing.js'
import { joint } from './geometry.js'

function pivot(base, center, pitch, yaw = 0) {
  return mat4.translate(joint(base, center, pitch, yaw), vec3.negate(center))
}
function stepAt(phase) {
  const cycle = phase % 2
  const swing = Math.max(0, cycle - 1)
  return {
    forward: stepLength * (0.5 - Math.min(cycle, 1) + swing * swing * (3 - 2 * swing)),
    lift: Math.sin(Math.PI * swing),
  }
}
function footTarget(base, rig, phase, sign, height) {
  const { scale, spacing } = rig
  const { forward, lift } = stepAt(phase + (sign < 0 ? 1 : 0))
  const floor = height(base[12] + sign * spacing * scale, base[14] + forward * scale)
  const reach = Math.sqrt(0.701 ** 2 - forward ** 2)
  const limit = (floor - base[13]) / scale + 0.066 + 0.063 * lift + reach
  return { sign, limit, ground: (south, west) => height(south, west) - 0.042 * lift * scale }
}
function legBones(hips, rig, phase, { sign, ground }) {
  const { spacing, scale } = rig
  const { thigh, knee, ankle } = plantedLeg(ground, hips, scale, phase, sign, spacing)
  const upper = joint(hips, [0, 0, 0], thigh)
  const lower = joint(upper, [0, -0.39, 0], knee)
  const foot = joint(lower, [0, -0.315, 0], ankle)
  return [
    mat4.translate(upper, [0, -0.771, 0]),
    mat4.translate(lower, [0, -0.381, 0]),
    mat4.translate(foot, [0, -0.066, 0]),
  ]
}
function staffArm(base, scale, phase, height) {
  const { forward: shift, lift } = stepAt(phase)
  const ground = height(base[12] + 0.214 * scale, base[14] + (0.395 + shift) * scale)
  return mat4.translate(base, [0, (ground - base[13]) / scale + 0.1 * lift, shift])
}
export function walk(mesh, palette, rig, person, index, progress, height, glance) {
  const { scale, spacing, neck } = rig
  const { travel, stride, phase } = crossingPose(progress, scale)
  const south = person.east,
    west = person.depth + travel
  const base = mat4.uniformScale(mat4.translation([south, height(south, west), west]), scale)
  const leftFoot = footTarget(base, rig, phase, -1, height)
  const rightFoot = footTarget(base, rig, phase, 1, height)
  const difference = leftFoot.limit - rightFoot.limit
  const rise = (leftFoot.limit + rightFoot.limit - Math.hypot(difference, 0.028)) * 0.5
  const hips = mat4.translate(base, [0, rise, 0])
  const torso = mat4.translate(base, [0, (rise - 0.718) * 0.52, 0])
  const turn = glance?.index === index ? glance.angle : 0
  const head = pivot(torso, [neck[0], neck[1] - 0.11, neck[2]], 0.025 * stride, 0.37 + turn + 0.06 * stride)
  const hair = mat4.translate(head, [0.004 * Math.sin(phase * 3.1), 0, 0])
  const hem = mat4.translate(torso, [0.012 * Math.sin(phase * 2.9), 0.012, 0.03 * stride])
  const left = pivot(torso, [-0.16, 1.3, 0], stride * 0.75)
  const right =
    index === 0 ? staffArm(base, scale, phase, height) : pivot(torso, [0.16, 1.3, 0], -stride * 0.75)
  const bones = [
    torso,
    head,
    hair,
    hem,
    left,
    right,
    ...legBones(hips, rig, phase, leftFoot),
    ...legBones(hips, rig, phase, rightFoot),
  ]
  bones.forEach((bone, slot) => palette.set(bone, (16 * index + slot) * 16))
  const chest = vec3.transformMat4([0, 1.08, 0.04], torso)
  mesh.blockers.push([...chest, 0.29 * scale])
  mesh.targets.push(
    { index, center: chest, radius: 0.33 * scale },
    { index, center: vec3.transformMat4(neck, head), radius: 0.21 * scale },
  )
  crossingTracks(mesh, height, base, phase, scale, spacing)
}
