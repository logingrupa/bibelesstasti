import { clamp } from '../engine/drawing.js'
import { joint } from './geometry.js'
import { sleeve } from './garments.js'

const shoulderRoll = 0.14
const elbowHeight = -0.294

function bendArm(rest, posed, { bend, yaw, twist }) {
  const sideways = Math.sin(yaw)
  const forward = Math.cos(yaw)
  const radius = 0.063
  const length = radius * Math.tan(bend / 2)
  for (let index = 0; index < rest.length; index += 3) {
    const height = rest[index + 1]
    if (height >= length) continue
    const rotation = twist * clamp(-height / 0.245) - yaw
    const cosine = Math.cos(rotation),
      sine = Math.sin(rotation)
    const east = rest[index] * cosine + rest[index + 2] * sine
    const depth = rest[index + 2] * cosine - rest[index] * sine
    // The arc meets both straight bones tangentially.
    const angle = bend * Math.min(1, (length - height) / (2 * length))
    const extension = Math.max(0, -height - length)
    const distance = radius - depth
    const reach = radius - distance * Math.cos(angle) + extension * Math.sin(angle)
    posed[index] = forward * east + sideways * reach
    posed[index + 1] = length - distance * Math.sin(angle) - extension * Math.cos(angle)
    posed[index + 2] = forward * reach - sideways * east
  }
}

function surfaceNormals(points, triangles, normals) {
  normals.fill(0)
  for (let index = 0; index < triangles.length; index += 4) {
    const first = triangles[index] * 3,
      second = triangles[index + 1] * 3,
      third = triangles[index + 2] * 3
    const east = points[second] - points[first],
      height = points[second + 1] - points[first + 1],
      depth = points[second + 2] - points[first + 2]
    const side = points[third] - points[first],
      rise = points[third + 1] - points[first + 1],
      ahead = points[third + 2] - points[first + 2]
    const normalEast = height * ahead - depth * rise
    const normalUp = depth * side - east * ahead
    const normalDepth = east * rise - height * side
    for (let corner = index; corner < index + 3; corner++) {
      const start = triangles[corner] * 3
      normals[start] += normalEast
      normals[start + 1] += normalUp
      normals[start + 2] += normalDepth
    }
  }
}

function illuminate(rest, normals, colors, skin, sign, angle) {
  const lateral = -0.46 * sign
  const vertical = 0.66 * Math.cos(angle) + 0.59 * Math.sin(angle)
  const forward = 0.59 * Math.cos(angle) - 0.66 * Math.sin(angle)
  const east = lateral * Math.cos(shoulderRoll) + vertical * Math.sin(shoulderRoll)
  const rise = vertical * Math.cos(shoulderRoll) - lateral * Math.sin(shoulderRoll)
  for (let index = 0; index < rest.length; index += 3) {
    const side = normals[index],
      height = normals[index + 1],
      depth = normals[index + 2]
    const length = Math.sqrt(side * side + height * height + depth * depth)
    const diffuse = length ? (side * east + height * rise + depth * forward) / length : 0
    const heightOnArm = rest[index + 1]
    const cuff = clamp((heightOnArm + 0.005) / 0.105)
    const knuckles = clamp(1 - Math.abs(heightOnArm + 0.36) / 0.05)
    const shade = Math.max(0.5, 0.85 + 0.29 * diffuse - 0.15 * cuff - 0.08 * knuckles)
    colors[index / 3] = skin(0.5 + rest[index] * 6, 0.5 + rest[index + 2] * 5, shade)
  }
}

export function armRenderer(rest, triangles, skin) {
  const posed = rest.slice(),
    normals = new Float32Array(rest.length)
  const words = new Uint32Array(triangles.length),
    colors = new Uint32Array(rest.length / 3)
  return function drawArm(mesh, frame, sign, pose) {
    posed.set(rest)
    bendArm(rest, posed, pose)
    surfaceNormals(posed, triangles, normals)
    illuminate(rest, normals, colors, skin, sign, pose.angle)
    for (let index = 0; index < triangles.length; index += 4) {
      for (let corner = index; corner < index + 3; corner++) words[corner] = colors[triangles[corner]]
    }
    mesh.indexed(frame, posed, triangles, words, sign)
  }
}

function wipe(role, sign, progress, glance) {
  const veiled = role === 'woman'
  const leading = sign === (veiled ? -1 : 1)
  const lift = Math.sin(Math.PI * progress) ** 2
  if (!leading) return { angle: -0.12 - 0.09 * lift, bend: 0.44 + 0.2 * lift, yaw: -0.21, twist: 0.18 }
  return {
    angle: -0.38 - (veiled ? 0.788 : 0.75) * lift,
    bend: 1.43 + (veiled ? 0.717 : 0.727) * lift - Math.min(0.24, 0.75 * Math.abs(glance)) * lift,
    yaw: -0.45 - ((veiled ? 0.216 : 0.16) + 0.24 * (0.5 - progress)) * lift,
    twist: 0.49 + (veiled ? 1 : 0.43) * lift,
  }
}

export function arm(mesh, body, sign, outfit, { action, progress, glance, stride, reach, scripted }) {
  const wiping = action === 'weep'
  const raised = sign === 1 ? reach : 0
  const pose = wiping
    ? wipe(outfit.role, sign, progress, glance)
    : {
        angle: scripted?.arm(sign) ?? (-sign * stride - 0.09) * (1 - raised) - raised * 1.33,
        bend: scripted ? -scripted.elbow : 0.27 + 0.22 * raised,
        yaw: 0,
        twist: -0.48 * raised,
      }
  const shoulder = wiping ? 0.232 : 0.214
  const upper = joint(body, [sign * shoulder, 0.535, 0], pose.angle, 0, sign * shoulderRoll)
  sleeve(mesh, upper, outfit, wiping)
  outfit.arm(mesh, joint(upper, [0, elbowHeight, 0]), sign, pose)
}
