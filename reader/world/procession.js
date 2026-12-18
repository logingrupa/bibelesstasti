import { ground, joint } from './geometry.js'
import { crossingStart } from './dimensions.js'
import { crossingTravel, walkingPhase, stepAt } from './crossing.js'
import { easeBetween } from './timing.js'
import { tribes, households, groupSize } from './census.js'

const linen = [0xe4cf99, 0xc68a59, 0x92afb6, 0xe9d9bb, 0xbc866b, 0x9caaa0, 0xdeb071]
export const groupSpacing = 3.5
export const members = tribes.length * groupSize
export const shadowBounds = { start: -3.3, end: 0, margin: 1.05 }
const spacing = 0.113
const staffSide = 0.315,
  staffDepth = 0.272
const sizes = { man: 1, elder: 0.975, woman: 0.925, child: 0.635 }
let travelers
function prepare() {
  return households().flatMap(({ tribe, armed, first, roles }, group) =>
    roles.map((role, slot) => {
      const seed = first + slot
      return {
        group,
        slot,
        role,
        armed,
        color: tribes[tribe].color,
        scale: Math.fround(sizes[role] + 0.037 * Math.sin(seed * 3.7)),
        south: -2.57 + (slot % 3) * 0.95 + 0.04 * Math.sin(seed * 13),
        west:
          crossingStart - 3 - group * groupSpacing - Math.floor(slot / 3) * 1.25 + 0.1 * Math.sin(seed * 4.8),
      }
    }),
  )
}
function traveler(mesh, index) {
  const { slot, role, armed, color: family } = travelers[index]
  const leader = slot === 0
  function paint(color, rigid = false) {
    return (
      0x7f000000 |
      (index << 16) |
      (rigid ? 0x800000 : 0) |
      ((color >> 8) & 0xf800) |
      ((color >> 5) & 0x7e0) |
      ((color >> 3) & 31)
    )
  }
  const wrap = paint(family)
  const tunic = paint(linen[(index * 3) % linen.length])
  const skin = paint([0xc48159, 0xb56b47, 0xdfa479, 0x9d573c][index % 4])
  const dark = paint(0x482c2a)
  const beard = role === 'elder' ? paint(0xcebea4) : dark
  const bottom = armed || role === 'child' ? 0.5 : role === 'woman' ? 0.2 : 0.31
  dress(mesh, bottom, tunic, wrap, skin, role === 'child' || armed ? dark : wrap)
  if (armed) {
    const shield = joint(ground, [0, 1.04, -0.209], Math.PI / 2)
    mesh.shape(shield, [0, 0, 0], [0.54, 0.085, 0.59], paint(0x714431), 8)
    mesh.shape(shield, [0, -0.05, 0], [0.22, 0.04, 0.22], paint(0xc5934a), 4, 0.8)
  } else if (role !== 'child') mesh.shape(ground, [0, 1.43, -0.12], [0.24, 0.39, 0.123], wrap, 4, 0.9)
  if ((role === 'elder' || role === 'man') && !armed)
    mesh.shape(ground, [0, 1.409, 0.113], [0.145, 0.162, 0.09], beard, 4, 1.37)
  for (const side of [-1, 1]) {
    const foot = side * spacing
    mesh.shape(ground, [foot, 0.32, 0], [0.125, 0.55, 0.13], skin, 3, 1.3)
    mesh.shape(ground, [foot, 0.05, 0.049], [0.134, 0.095, 0.237], dark, 4, 0.86)
    const arm = joint(
      ground,
      [side * (leader && side === 1 ? 0.26 : 0.214), 1.28, 0],
      side === 1 && leader ? -0.63 : -0.15,
      0,
      side * 0.13,
    )
    mesh.shape(arm, [0, -0.153, 0], [0.14, 0.36, 0.15], tunic, 4, 1.21)
    mesh.shape(arm, [0, -0.395, 0], [0.102, 0.22, 0.11], skin)
    mesh.triangle([side * 0.028, 1.54, 0.123], [side * 0.072, 1.54, 0.11], [side * 0.048, 1.511, 0.126], dark)
  }
  if (leader)
    mesh.shape(ground, [staffSide, 0.865, staffDepth], [0.043, 1.73, 0.043], paint(0x67452e, true), 4, 0.72)
  else if (!armed && role !== 'child' && index % 2)
    mesh.shape(ground, [0, 1.08, -0.204], [0.383, 0.41, 0.224], paint(0x896043), 5, 0.85)
}
function dress(mesh, bottom, tunic, wrap, skin, hair) {
  mesh.contour(
    ground,
    [
      [bottom, 0.262, 0.19],
      [0.88, 0.158, 0.13],
      [1.27, 0.232, 0.13],
      [1.4, 0.074, 0.08],
    ],
    tunic,
    6,
    0.045,
  )
  mesh.contour(
    ground,
    [
      [0.83, 0.18, 0.148],
      [0.94, 0.18, 0.142],
    ],
    wrap,
    6,
  )
  mesh.contour(
    ground,
    [
      [1.27, 0.254, 0.16],
      [1.34, 0.235, 0.17],
      [1.44, 0.105, 0.114],
    ],
    wrap,
    6,
  )
  mesh.contour(
    ground,
    [
      [1.37, 0.06, 0.062],
      [1.46, 0.092, 0.112, 0.023],
      [1.59, 0.117, 0.124],
      [1.66, 0.08, 0.08],
    ],
    skin,
    6,
  )
  mesh.contour(
    ground,
    [
      [1.54, 0.136, 0.11, -0.032],
      [1.66, 0.139, 0.155],
      [1.71, 0.003, 0.003],
    ],
    hair,
    6,
  )
}
export function procession(mesh) {
  travelers ??= prepare()
  for (let index = 0; index < members; index++) traveler(mesh, index)
}
export function familyTravel(group, distance) {
  return distance + 0.18 * Math.sin(distance * (0.42 + 0.02 * group)) * (1 - easeBetween(distance, 92, 96))
}
function placeFoot(steps, offset, actor, west, level, phase, weight, height, side) {
  const { south, scale, slot } = actor
  const { forward, lift } = stepAt(phase, scale, weight, side)
  const lateral = south + side * spacing * scale
  const depth = west + forward * scale
  const floor = height(lateral, depth)
  steps[offset] = forward
  steps[offset + 1] = (floor - level) / scale + 0.094 * lift
  steps[offset + 2] = (height(lateral, depth + 0.13) - height(lateral, depth - 0.13)) / 0.26
  if (side < 0) steps[offset + 3] = scale
  else if (slot === 0)
    steps[offset + 3] =
      (height(south + staffSide * scale, depth + staffDepth * scale) - level) / scale + 0.1 * lift
}
export function march(values, steps, pose, height, bank) {
  travelers ??= prepare()
  const distance = crossingTravel(pose.progress)
  for (const [index, actor] of travelers.entries()) {
    const travel = familyTravel(actor.group, distance)
    const west = actor.west + travel
    const level = height(actor.south, west)
    const phase = walkingPhase(travel, actor.scale)
    const offset = index * 4
    values[offset] = actor.south
    values[offset + 1] = level
    values[offset + 2] = west
    values[offset + 3] = bank ? -1 : phase
    placeFoot(steps, index * 8, actor, west, level, phase, pose.weight, height, -1)
    placeFoot(steps, index * 8 + 4, actor, west, level, phase, pose.weight, height, 1)
  }
}
