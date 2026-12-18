import { mat4, vec3 } from 'wgpu-matrix'
import { ground, joint } from './geometry.js'
import { stepAt, walkingPhase, crossingTravel } from './crossing.js'
import { crossingStart } from './dimensions.js'

const leather = 0x5c3324,
  oak = 0xa2693c,
  dark = 0x33262b,
  cream = 0xeed4a1
export const axleHalf = 0.62
const wheelRadius = 0.44
export const lane = 1
function shade(mesh, height, south, west, width, length) {
  function edge(angle) {
    const lateral = south + width * Math.cos(angle)
    const depth = west + length * Math.sin(angle)
    return [lateral, height(lateral, depth) + 0.012, depth]
  }
  const center = [south, height(south, west) + 0.012, west]
  for (let step = 0; step < 12; step++)
    mesh.triangle(center, edge((step * Math.PI) / 6), edge(((step + 1) * Math.PI) / 6), 0x6f513d)
}
function wheel(mesh, height, south, west, travel) {
  const hub = joint(ground, [south, height(south, west) + wheelRadius, west], travel / wheelRadius)
  mesh.shape(joint(hub, [0, 0, 0], 0, 0, Math.PI / 2), [0, 0, 0], [0.155, 0.2, 0.155], leather, 7)
  for (let index = 0; index < 16; index++) {
    const rim = joint(hub, [0, 0, 0], (index * Math.PI) / 8)
    mesh.shape(rim, [0, 0.402, 0], [0.082, 0.071, 0.168], oak)
    if (index % 2 === 0) mesh.shape(rim, [0, 0.211, 0], [0.047, 0.36, 0.044], leather)
  }
}
function hitch(mesh, base, donkey, side) {
  const shaft = side * 0.335
  mesh.shape(base, [shaft, 0.73, 1.48], [0.061, 0.068, 2.1], oak)
  const end = vec3.transformMat4([shaft, 0.73, 2.44], base)
  const strap = vec3.transformMat4([side * 0.32, 0.24, 0.12], donkey)
  const length = vec3.distance(end, strap)
  mesh.shape(mat4.aim(end, strap, [1, 0, 0]), [0, 0, length / 2], [0.087, 0.053, length], leather)
}
function wagon(mesh, height, west, travel, donkey) {
  shade(mesh, height, lane, west, 0.67, 0.91)
  const pitch = Math.atan((height(lane, west - 0.8) - height(lane, west + 0.8)) / 1.6)
  const roll = Math.atan((height(lane + axleHalf, west) - height(lane - axleHalf, west)) / (2 * axleHalf))
  const base = joint(ground, [lane, height(lane, west), west], pitch, 0, roll)
  mesh.shape(base, [0, 0.57, 0], [1.04, 0.13, 1.58], leather)
  mesh.shape(base, [0, wheelRadius, 0], [1.32, 0.1, 0.1], oak)
  for (const side of [-1, 1]) {
    wheel(mesh, height, lane + side * axleHalf, west, travel)
    hitch(mesh, base, donkey, side)
    for (const depth of [-0.7, 0.7]) mesh.shape(base, [side * 0.48, 0.86, depth], [0.08, 0.64, 0.08], leather)
    for (const level of [0.73, 0.99]) mesh.shape(base, [side * 0.49, level, 0], [0.055, 0.16, 1.56], oak)
  }
  mesh.shape(base, [0, 0.79, -0.72], [0.99, 0.37, 0.1], oak)
  for (let index = 0; index < 4; index++) {
    const bag = joint(
      base,
      [((index % 2) - 0.5) * 0.454, 0.85, Math.floor(index / 2) * 0.62 - 0.37],
      0.12,
      index * 2,
    )
    mesh.oval(bag, [0, 0, 0], [0.245, 0.32, 0.298], index % 2 ? 0xa58055 : cream, 6)
    mesh.shape(bag, [0, 0.285, 0], [0.095, 0.116, 0.097], leather, 5, 1.6)
  }
  const blanket = joint(base, [0, 1.21, 0.17], 0, 0, Math.PI / 2)
  mesh.shape(blanket, [0, 0, 0], [0.38, 0.95, 0.38], 0x3e736f, 9)
  for (const knot of [-0.29, 0.29]) mesh.shape(blanket, [0, knot, 0], [0.393, 0.045, 0.393], cream, 9)
}
function hoof(mesh, root, side, front, phase, scale, height, weight, tint) {
  const { forward, lift } = stepAt(phase, scale, weight, side * front)
  const lateral = side * 0.135 * scale
  const along = 0.41 * scale * front
  const step = forward * scale
  const floor = height(root[12] + lateral, root[14] + along + step) - root[13] + 0.12 * scale * lift
  const drop = 0.65 * scale - floor
  const angle = Math.atan2(step, drop)
  const frame = joint(root, [lateral, 0.72 * scale, along], -angle)
  const length = Math.hypot(step, drop)
  mesh.shape(frame, [0, -length * 0.5, 0], [0.116 * scale, length, 0.13 * scale], tint, 5, 1.33)
  mesh.shape(
    root,
    [lateral, floor + 0.054 * scale, along + step],
    [0.13 * scale, 0.108 * scale, 0.16 * scale],
    0x36252a,
    5,
  )
}
function beast(mesh, height, lateral, depth, travel, kind, scale, weight) {
  shade(mesh, height, lateral, depth, 0.36 * scale, 0.8 * scale)
  const root = joint(ground, [lateral, height(lateral, depth), depth])
  const phase = walkingPhase(travel, scale)
  const wool = kind === 'sheep',
    donkey = kind === 'donkey'
  const hide = donkey ? 0x887467 : wool ? 0xf0dfbb : 0xb47744
  const bob = weight * 0.035 * Math.cos(phase * Math.PI * 2)
  for (const side of [-1, 1])
    for (const end of [-1, 1])
      hoof(mesh, root, side, end, phase, scale, height, weight, wool ? 0x694736 : hide)
  const body = joint(root, [0, (0.87 + bob) * scale, 0])
  for (let index = 0; index < 12; index++) body[index] *= scale
  mesh.oval(body, [0, 0, 0], [0.31, wool ? 0.42 : 0.335, 0.705], hide, 7)
  mesh.oval(body, [0, 0.27, 0.54], [0.194, 0.42, 0.22], hide, 7)
  const head = joint(body, [0, 0.575, 0.715], 0.29 + weight * 0.065 * Math.sin(phase * Math.PI))
  mesh.oval(head, [0, 0, 0], [0.185, 0.225, 0.298], wool ? leather : hide, 6)
  mesh.oval(head, [0, -0.076, 0.22], [0.154, 0.148, 0.165], wool ? dark : cream, 6)
  for (const side of [-1, 1]) {
    mesh.oval(head, [side * 0.157, 0.052, 0.11], [0.037, 0.044, 0.036], dark, 4)
    mesh.oval(head, [side * 0.068, -0.07, 0.364], [0.023, 0.019, 0.016], dark, 4)
    const ear = joint(head, [side * 0.088, 0.13, -0.09], -0.42, 0, -side * (donkey ? 0.37 : 1.04))
    mesh.oval(ear, [0, 0.108, 0], [0.065, donkey ? 0.21 : 0.135, 0.043], hide, 5)
    if (kind === 'goat')
      mesh.shape(
        joint(head, [side * 0.09, 0.24, -0.08], -0.73),
        [0, 0.13, 0],
        [0.086, 0.352, 0.09],
        cream,
        7,
        0.13,
      )
  }
  if (donkey) {
    mesh.shape(head, [0, -0.052, 0.19], [0.325, 0.31, 0.05], leather)
    mesh.shape(body, [0, 0.23, 0.02], [0.68, 0.22, 0.54], 0x924531)
    mesh.shape(body, [0, 0.33, 0.32], [0.65, 0.083, 0.086], leather)
  }
  const tail = joint(body, [0, 0.09, -0.61], 0.24, 0, weight * 0.19 * Math.sin(Math.PI * phase))
  mesh.shape(tail, [0, -0.21, 0], [0.066, 0.48, 0.064], dark, 4)
  mesh.oval(tail, [0, -0.45, 0], [0.07, 0.11, 0.08], dark, 4)
  return body
}

export function convoy(mesh, height, pose) {
  const travel = crossingTravel(pose.progress)
  const depth = crossingStart + travel - 13.6
  const donkey = beast(mesh, height, lane, depth, travel, 'donkey', 1, pose.weight)
  wagon(mesh, height, depth - 2.28, travel, donkey)
  beast(mesh, height, 0.63, depth - 4.32, travel, 'goat', 0.61, pose.weight)
  beast(mesh, height, 1.45, depth - 4.74, travel, 'sheep', 0.59, pose.weight)
}
