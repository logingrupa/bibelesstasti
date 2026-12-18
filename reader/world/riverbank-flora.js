import { vec3 } from 'wgpu-matrix'
import { olive } from './vegetation.js'
import { ground, joint, randomPoint } from './geometry.js'
import { halfWidth } from './dimensions.js'

export const reflectionLimit = 32
export const leaves = [0x264936, 0x365c39, 0x4d713d, 0x789244, 0x9fad53]
export const grass = [0x47632e, 0x697f35, 0x91a244, 0xabb956, 0xc0ba62]
function reeds(mesh, random, south, base, west, size) {
  if (Math.abs(south) < 2.7) return
  mesh.plant(base, () => {
    for (let blade = 0; blade < 9; blade++) {
      const angle = blade * 2.4 + west
      const lateral = Math.sin(angle),
        forward = Math.cos(angle)
      const spread = (0.16 + random() * 0.27) * size
      const length = (0.46 + random() * 0.71) * size
      const width = 0.015 + 0.024 * size
      const point = (extent, lift, side) => [
        south + lateral * extent + forward * side,
        base + lift,
        west + forward * extent - lateral * side,
      ]
      const lower = point(0.26 * spread, -0.05, -width)
      const upper = point(0.26 * spread, -0.05, width)
      const left = point(0.46 * spread, length * 0.63, -width * 0.66)
      const right = point(0.46 * spread, length * 0.63, width * 0.66)
      const tip = point(spread, length, 0)
      const shade = blade % 3
      mesh.quad(lower, upper, right, left, grass[shade])
      mesh.triangle(left, right, tip, grass[shade + 2])
    }
  })
}
function meadow(mesh, random, south, base, west, size) {
  mesh.plant(base, () => {
    for (let blade = 0; blade < 9; blade++) {
      const lateral = randomPoint(random, 0.47)
      const depth = randomPoint(random, 0.58)
      const width = 0.028 + random() * 0.047
      const tip = [south + lateral * 1.53, base + size * (0.6 + random() * 0.74), west + depth * 1.57]
      const root = [south + lateral, base - 0.052, west + depth]
      mesh.triangle(
        root,
        [root[0] + width, root[1], root[2] + width * Math.sin(blade * 2.39)],
        tip,
        grass[blade % 4],
      )
    }
  })
}
function spray(mesh, frame, size, random, count, shade) {
  for (let tuft = 0; tuft < count; tuft++) {
    const angle = tuft * 2.4
    const radius = random() ** 0.5 * size * 0.218
    const rise = (0.17 - (0.62 * radius) / size + randomPoint(random, 0.22)) * size
    const center = joint(
      frame,
      [Math.sin(angle) * radius, rise, Math.cos(angle) * radius],
      randomPoint(random, 1.9),
      angle,
      randomPoint(random, 2.1),
    )
    const breadth = size * (0.124 + 0.101 * random())
    const point = (across, lift, depth) =>
      vec3.transformMat4([across * breadth, lift * breadth, depth * breadth], center)
    const color = leaves[Math.max(0, Math.min(4, shade + Math.floor((rise / size) * 5 + random())))]
    mesh.quad(
      point(-1, -0.28, 0),
      point(-0.38, 0.8, 0.44),
      point(1, 0.33, 0),
      point(0.17, -0.87, -0.33),
      color,
    )
  }
}
function tree(mesh, { height, trees }, random, south, west, size, near) {
  const base = height(south, west)
  trees.push([south, west, size])
  const trunk = joint(ground, [south, base, west], 0, south, 0.08)
  mesh.plant(base, () => {
    mesh.shape(trunk, [0, size * 0.23, 0], [size * 0.068, size * 0.6, size * 0.074], 0x624434, 5, 0.44)
    for (let limb = 0; limb < 6; limb++) {
      const angle = limb * 2.4
      const branch = joint(
        trunk,
        [0, size * (0.21 + limb * 0.051), 0],
        1.09 - limb * 0.17 + randomPoint(random, 0.42),
        angle,
      )
      const reach = size * (0.27 + 0.16 * random())
      mesh.shape(branch, [0, reach * 0.49, 0], [size * 0.032, reach * 1.07, size * 0.036], 0x684934, 3, 0.15)
      const end = joint(branch, [0, reach, 0], 0, 0, 0)
      spray(mesh, end, size, random, near ? 25 : 9, limb < 3 ? 1 : 2)
    }
  })
}
function grove(mesh, surface, random, side) {
  for (let group = 0; group < 26; group++) {
    const near = group < 12
    const south = near ? -10 - group * 3.14 - random() * 3 : -48 - random() * 145
    const west = surface.centerline(south) + side * (halfWidth + 1.9 + random() * (near ? 9 : 15))
    const size = 3.1 + random() * 5.6
    tree(mesh, surface, random, south, west, size, near)
  }
}
function hillside(mesh, surface, random, side) {
  for (let group = 0; group < 44; group++) {
    const distance = group % 3
    const south = group % 4 === 0 ? 10 + random() * 32 : -7.9 - random() * (distance === 0 ? 14 : 35)
    const west = side * (35 + distance * 19 + random() * 19)
    const size = 3.5 + random() * 4.4 + distance * 1.6
    tree(mesh, surface, random, south, west, size, false)
  }
}
export function plantBanks(mesh, surface, random) {
  const { height, centerline } = surface
  surface.trees = [
    [-5, -26, 4],
    [-8, 29, 4],
  ]
  for (const [south, west] of surface.trees) olive(mesh, south, west, 1.66, random, height(south, west))
  for (const side of [-1, 1]) {
    grove(mesh, surface, random, side)
    hillside(mesh, surface, random, side)
    for (let index = 0; index < 435; index++) {
      const south = (index % 4 === 0 ? 1 : -1) * (2.7 + random() ** 1.7 * 16)
      const west = side * (24 + random() ** 1.4 * 21)
      const size = 0.16 + random() * 0.37
      const base = height(south, west)
      meadow(mesh, random, south, base, west, size)
    }
    for (let index = 0; index < 146; index++) {
      const south = -2.7 - random() ** 1.7 * 43
      const west = centerline(south) + side * (halfWidth + random() ** 1.6 * 8)
      const size = 0.13 + random() ** 2 * 0.78
      reeds(mesh, random, south, height(south, west), west, size)
    }
  }
  for (let index = 0; index < 135; index++) {
    const south = randomPoint(random, 16) + 4
    if (Math.abs(south) < 2.3) continue
    const west = randomPoint(random, 67)
    const size = 0.04 + random() ** 3 * 0.36
    const rock = joint(ground, [south, height(south, west), west], 0.16, index)
    mesh.shape(rock, [0, 0, 0], [size, size * 0.58, size * 0.81], index % 3 ? 0x876358 : 0xc9a178, 4, 0.52)
  }
}
