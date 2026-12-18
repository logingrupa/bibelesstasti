import { mat4, vec3 } from 'wgpu-matrix'
import { crossingPose, crossingTracks, stepAt, plantedLeg } from './crossing.js'
import { joint } from './geometry.js'

function pivot(base, center, pitch, yaw = 0) {
  return mat4.translate(joint(base, center, pitch, yaw), vec3.negate(center))
}
function footTarget(base, rig, phase, sign, height, weight) {
  const { scale, spacing } = rig
  const { forward, lift } = stepAt(phase, scale, weight, sign)
  const floor = height(base[12] + sign * spacing * scale, base[14] + forward * scale)
  const reach = Math.sqrt(0.701 ** 2 - forward ** 2)
  const limit = (floor - base[13]) / scale + 0.066 + 0.063 * lift + reach
  return { sign, weight, limit, ground: (south, west) => height(south, west) - 0.042 * lift * scale }
}
function legBones(hips, rig, phase, { sign, ground, weight }) {
  const { spacing, scale } = rig
  const { thigh, knee, ankle } = plantedLeg(ground, hips, scale, phase, sign, spacing, weight)
  const upper = joint(hips, [0, 0, 0], thigh)
  const lower = joint(upper, [0, -0.39, 0], knee)
  const foot = joint(lower, [0, -0.315, 0], ankle)
  return [
    mat4.translate(upper, [0, -0.771, 0]),
    mat4.translate(lower, [0, -0.381, 0]),
    mat4.translate(foot, [0, -0.066, 0]),
  ]
}
const staffPivot = pivot(mat4.identity(), [0.16, 1.355, 0], 0, 0.75)
const staffTip = vec3.transformMat4([0.21441, 0, 0.3953], staffPivot)

function staffArm(base, scale, phase, height, weight) {
  const { forward: shift, lift } = stepAt(phase, scale, weight)
  const [south, , west] = vec3.transformMat4([staffTip[0], 0, staffTip[2] + shift], base)
  const offset = (height(south, west) - base[13]) / scale + 0.1 * lift
  return mat4.multiply(mat4.translate(base, [0, offset, shift]), staffPivot)
}
export function poseWalker(
  palette,
  rig,
  person,
  index,
  progress,
  height,
  glance,
  { weight = 1, idle = 0, elapsed = 0 } = {},
) {
  const { scale, neck } = rig
  const { travel, stride: swing, phase } = crossingPose(progress, scale)
  const stride = swing * weight
  const south = person.east,
    west = person.depth + travel
  const base = mat4.uniformScale(mat4.translation([south, height(south, west), west]), scale)
  const leftFoot = footTarget(base, rig, phase, -1, height, weight)
  const rightFoot = footTarget(base, rig, phase, 1, height, weight)
  const difference = leftFoot.limit - rightFoot.limit
  const rise = (leftFoot.limit + rightFoot.limit - Math.hypot(difference, 0.028)) * 0.5
  const hips = mat4.translate(base, [0, rise, 0])
  const rhythm = elapsed * (1.63 + index * 0.32) + index * 2
  const breath = idle * 0.009 * Math.sin(rhythm)
  const torso = mat4.translate(base, [0, (rise - 0.718) * 0.52 + breath, 0])
  const turn = (glance?.index === index ? glance.angle * 0.57 : 0) + idle * 0.16 * Math.sin(0.53 * rhythm)
  const head = pivot(
    torso,
    [neck[0], neck[1] - 0.11, neck[2] - 0.1],
    0.025 * stride + breath,
    0.12 + turn + 0.06 * stride,
  )
  const hair = mat4.translate(head, [0.004 * weight * Math.sin(phase * 3.1), 0, 0])
  const hem = mat4.translate(torso, [0.012 * weight * Math.sin(phase * 2.9), 0.012, 0.03 * stride])
  const left = pivot(torso, [-0.16, 1.3, 0], stride * 0.75)
  const right =
    index === 0 ? staffArm(base, scale, phase, height, weight) : pivot(torso, [0.16, 1.3, 0], -stride * 0.75)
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
  return { torso, head, base, phase }
}
export function walk(mesh, palette, rig, person, index, progress, height, glance, pose) {
  const { scale, spacing, neck } = rig
  const { torso, head, base, phase } = poseWalker(palette, rig, person, index, progress, height, glance, pose)
  const chest = vec3.transformMat4([0, 1.08, 0.04], torso)
  mesh.blockers.push([...chest, 0.29 * scale])
  mesh.targets.push(
    { index, center: chest, radius: 0.33 * scale },
    { index, center: vec3.transformMat4(neck, head), radius: 0.21 * scale },
  )
  crossingTracks(mesh, height, base, phase, scale, spacing)
}
