import { mat4, vec3 } from 'wgpu-matrix'
import { crossingPose, crossingTracks, walkingHips, plantedLeg } from './crossing.js'
import { joint } from './geometry.js'

function pivot(base, center, pitch, yaw = 0) {
  return mat4.translate(joint(base, center, pitch, yaw), vec3.negate(center))
}
function legBones(hips, rig, phase, sign, height) {
  const { spacing, scale } = rig
  const { thigh, knee, ankle } = plantedLeg(height, hips, scale, phase, sign, spacing)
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
  const swing = Math.max(0, (phase % 2) - 1)
  const shift = 0.52 * (0.5 - Math.min(phase % 2, 1) + swing * swing * (3 - 2 * swing))
  const ground = height(base[12] + 0.214 * scale, base[14] + (0.395 + shift) * scale)
  return mat4.translate(base, [0, (ground - base[13]) / scale + 0.1 * Math.sin(Math.PI * swing), shift])
}
export function walk(mesh, palette, rig, person, index, progress, height, glance) {
  const { scale, spacing, neck } = rig
  const { travel, stride, phase } = crossingPose(progress, scale)
  const south = person.east,
    west = person.depth + travel
  const base = mat4.uniformScale(mat4.translation([south, height(south, west), west]), scale)
  const hips = mat4.translate(base, [0, walkingHips(stride), 0])
  const torso = mat4.translate(base, [0, 0.019 * Math.sin(Math.PI * phase) ** 2, 0])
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
    ...legBones(hips, rig, phase, -1, height),
    ...legBones(hips, rig, phase, 1, height),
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
