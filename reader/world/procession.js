import { ground, joint } from './geometry.js'
import { crossingStart } from './dimensions.js'
import { crossingTravel, walkingPhase } from './crossing.js'

const families = [
  0xa34b38, 0x346672, 0xc38942, 0x624f7b, 0x718047, 0xae594b, 0x486488, 0x9b5938, 0x317873, 0x884361,
  0x897341, 0x514477,
]
const linen = [0xe4cf99, 0xc68a59, 0x92afb6, 0xe9d9bb, 0xbc866b, 0x9caaa0, 0xdeb071]
export const scales = [1.02, 0.92, 0.78, 0.89, 0.67, 0.98]
export const groupSpacing = 3.5
export const members = families.length * scales.length

function traveler(mesh, index) {
  const family = families[Math.floor(index / scales.length)]
  const leader = index % scales.length === 0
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
  const bottom = index % 5 === 2 ? 0.51 : 0.26
  dress(mesh, bottom, tunic, wrap, skin, index % 3 === 2 ? dark : wrap)
  if (index % 3 !== 2) mesh.shape(ground, [0, 1.43, -0.12], [0.24, 0.39, 0.123], wrap, 4, 0.9)
  if (index % 4 === 0) mesh.shape(ground, [0, 1.409, 0.113], [0.145, 0.162, 0.09], dark, 4, 1.37)
  for (const side of [-1, 1]) {
    const foot = side * 0.113
    mesh.shape(ground, [foot, 0.32, 0], [0.125, 0.55, 0.13], skin, 3, 1.3)
    mesh.shape(ground, [foot, 0.05, 0.049], [0.134, 0.095, 0.237], dark, 4, 0.86)
    const arm = joint(ground, [side * 0.214, 1.28, 0], side === 1 && leader ? -0.63 : -0.15, 0, side * 0.13)
    mesh.shape(arm, [0, -0.153, 0], [0.14, 0.36, 0.15], tunic, 4, 1.21)
    mesh.shape(arm, [0, -0.395, 0], [0.102, 0.22, 0.11], skin)
    mesh.triangle([side * 0.028, 1.54, 0.123], [side * 0.072, 1.54, 0.11], [side * 0.048, 1.511, 0.126], dark)
  }
  if (leader) mesh.shape(ground, [0.28, 0.874, 0.272], [0.043, 1.73, 0.043], paint(0x67452e, true), 4, 0.72)
  else if (index % 2) mesh.shape(ground, [0, 1.08, -0.204], [0.383, 0.41, 0.224], paint(0x896043), 5, 0.85)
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
    8,
  )
  mesh.contour(
    ground,
    [
      [1.54, 0.136, 0.11, -0.032],
      [1.66, 0.139, 0.155],
      [1.71, 0.003, 0.003],
    ],
    hair,
    8,
  )
}
export function procession(mesh) {
  for (let index = 0; index < members; index++) traveler(mesh, index)
}
export function march(values, progress, height, bank) {
  const travel = crossingTravel(progress)
  const front = crossingStart + travel - 3
  for (let index = 0; index < members; index++) {
    const slot = index % scales.length
    const south = (slot % 3) - 1 + 0.088 * Math.sin(index * 13)
    const west =
      front -
      Math.floor(index / scales.length) * groupSpacing -
      Math.floor(slot / 3) * 1.25 +
      0.13 * Math.sin(index * 4.8)
    const offset = index * 4
    values[offset] = south
    values[offset + 1] = height(south, west)
    values[offset + 2] = west
    values[offset + 3] = bank ? -1 : walkingPhase(travel, scales[slot]) + index * 0.37
  }
}
