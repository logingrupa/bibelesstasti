import { vec3 } from 'wgpu-matrix'
import { ground, joint, randomPoint } from './geometry.js'
import { halfWidth } from './dimensions.js'

export const reflectionLimit = 32
export const leaves = [0x1d4037, 0x31543d, 0x547743, 0x81994e, 0xb0ba69]
export const grass = [0x2d5239, 0x426434, 0x617f3a, 0x819e46, 0xa0ae5b]
function tuft(mesh, random, south, base, west, size, count) {
  if (Math.abs(south) < 2.7) return
  if (south < 0 && south > -3.5) {
    for (let draw = 0; draw < 2 * count; draw++) random()
    return
  }
  mesh.plant(base, () => {
    for (let blade = 0; blade < count; blade++) {
      const angle = blade * 2.4 + west
      const lateral = Math.sin(angle),
        forward = Math.cos(angle)
      const spread = (0.23 + random() * 0.46) * size
      const length = (0.46 + random() * 0.71) * size
      const width = 0.009 + 0.021 * size
      const point = (extent, lift, side) => [
        south + lateral * extent + forward * side,
        base + lift,
        west + forward * extent - lateral * side,
      ]
      const lower = point(0.26 * spread, -0.05, -width)
      const upper = point(0.26 * spread, -0.05, width)
      const left = point(0.5 * spread, length * 0.58, -width * 0.66)
      const right = point(0.5 * spread, length * 0.58, width * 0.66)
      const tip = point(spread, length, 0)
      const shade = blade % 4
      mesh.quad(lower, upper, right, left, grass[shade])
      mesh.triangle(left, right, tip, grass[shade + 1])
    }
  })
}
function leafCluster(mesh, frame, size, random, count, shade, treeId) {
  for (let tuft = 0; tuft < count; tuft++) {
    const angle = tuft * 2.4
    const radius = Math.sqrt(random()) * size * 0.21
    const rise = 0.135 * size - 0.52 * radius + randomPoint(random, 0.23) * size
    const center = joint(
      frame,
      [Math.sin(angle) * radius, rise, Math.cos(angle) * radius],
      randomPoint(random, 2.2),
      angle,
      randomPoint(random, 1.5),
    )
    const breadth = size * (count > 30 ? 0.068 : count > 12 ? 0.103 : 0.144) * (0.72 + random() * 0.68)
    const point = (across, lift) => vec3.transformMat4([across * breadth, lift * breadth * 0.79, 0], center)
    const tone = Math.max(0, Math.min(4, shade + Math.floor((rise / size) * 6 + random())))
    const word = 0xf80000 | (treeId << 8) | (tone << 2)
    const left = point(-1, -1),
      right = point(1, -1),
      tip = point(1, 1),
      top = point(-1, 1)
    mesh.triangle(left, right, tip, word, word | 1, word | 3)
    mesh.triangle(tip, top, left, word | 3, word | 2, word)
  }
}
function fork(mesh, branch, reach, size, random, treeId, shade) {
  for (let index = 0; index < 4; index++) {
    const twig = joint(branch, [0, reach * (0.52 + 0.15 * index), 0], 0.84 - index * 0.21, index * 2.4)
    const length = size * (0.1 + random() * 0.1)
    mesh.shape(twig, [0, length * 0.48, 0], [size * 0.014, length * 1.1, size * 0.014], 0x725441, 5, 0.22)
    const end = joint(twig, [0, length, 0])
    leafCluster(mesh, end, size * 0.72, random, 41, shade, treeId)
  }
}
function tree(mesh, { height, trees }, random, south, west, size, detail) {
  if (south > 0) west = Math.sign(west) * Math.max(Math.abs(west), 36 + south * 0.32 + size * 0.44)
  const base = height(south, west)
  const treeId = trees.push([south, west, size])
  if (treeId > 255) throw Error('River tree count')
  const close = detail === 'close'
  const trunk = joint(ground, [south, base, west], 0, south, 0.08)
  mesh.plant(base, () => {
    if (detail === 'distant') {
      mesh.shape(trunk, [0, size * 0.29, 0], [size * 0.05, size * 0.65, size * 0.06], 0x624434, 3, 0.24)
      leafCluster(mesh, joint(trunk, [0, size * 0.64, 0]), size * 1.3, random, 15, 2, treeId)
      return
    }
    mesh.shape(
      trunk,
      [0, size * 0.23, 0],
      [size * 0.056, size * 0.6, size * 0.065],
      0x624434,
      close ? 9 : 5,
      0.42,
    )
    for (let limb = 0; limb < 6; limb++) {
      const angle = limb * 2.4
      const branch = joint(
        trunk,
        [0, size * (0.21 + limb * 0.051), 0],
        1.04 - limb * 0.17 + randomPoint(random, 0.42),
        angle,
      )
      const reach = size * (0.27 + 0.16 * random())
      mesh.shape(
        branch,
        [0, reach * 0.49, 0],
        [size * 0.032, reach * 1.07, size * 0.036],
        0x684934,
        close ? 6 : 3,
        0.22,
      )
      const end = joint(branch, [0, reach, 0], 0, 0, 0)
      const shade = limb < 3 ? 1 : 2
      if (close) fork(mesh, branch, reach, size, random, treeId, shade)
      else leafCluster(mesh, end, size, random, detail === 'near' ? 27 : 10, shade, treeId)
    }
  })
}
function grove(mesh, surface, random, side) {
  for (let group = 0; group < 26; group++) {
    const near = group < 12
    const south = near ? -10 - group * 3.14 - random() * 3 : -48 - random() * 145
    const west = surface.centerline(south) + side * (halfWidth + 1.9 + random() * (near ? 9 : 15))
    const size = 3.1 + random() * 5.6
    tree(mesh, surface, random, south, west, size, near ? 'near' : 'far')
  }
}
function hillside(mesh, surface, random, side) {
  for (let group = 0; group < 44; group++) {
    const distance = group % 3
    const south = group % 4 === 0 ? 10 + random() * 32 : -7.9 - random() * (distance === 0 ? 14 : 35)
    const west = side * (35 + distance * 19 + random() * 19)
    const size = 3.5 + random() * 4.4 + distance * 1.6
    tree(mesh, surface, random, south, west, size, 'far')
  }
}
function floodplain(mesh, surface, random, side) {
  for (let group = 0; group < 33; group++) {
    const south = group < 14 ? 9 + random() * 54 : -35 - random() * 111
    const west = surface.centerline(south) + side * (halfWidth + 2 + random() * (group < 14 ? 13 : 58))
    const size = 4 + random() * 8
    tree(mesh, surface, random, south, west, size, 'distant')
  }
}
export function plantBanks(mesh, surface, random) {
  const { height, centerline } = surface
  surface.trees = []
  tree(mesh, surface, random, -5, -26, 4, 'close')
  tree(mesh, surface, random, -8, 29, 4, 'close')
  for (const side of [-1, 1]) {
    grove(mesh, surface, random, side)
    hillside(mesh, surface, random, side)
    for (let index = 0; index < 238; index++) {
      const south = (index % 4 === 0 ? 1 : -1) * (2.7 + random() ** 1.7 * 16)
      const west = side * (24 + random() ** 1.4 * 21)
      const size = 0.18 + random() * 0.38
      const base = height(south, west)
      tuft(mesh, random, south, base, west, size, 7)
    }
    for (let index = 0; index < 146; index++) {
      const south = -2.7 - random() ** 2.35 * 35
      const west = centerline(south) + side * (halfWidth + random() ** 1.6 * 6)
      const size = 0.16 + random() ** 2 * 0.52
      tuft(mesh, random, south, height(south, west), west, size, 8)
    }
  }
  for (const side of [-1, 1]) floodplain(mesh, surface, random, side)
  for (let index = 0; index < 135; index++) {
    const south = randomPoint(random, 16) + 4
    if (Math.abs(south) < 2.3) continue
    const west = randomPoint(random, 67)
    const size = 0.04 + random() ** 3 * 0.36
    if (south < 0 && south > -3.5) continue
    const rock = joint(ground, [south, height(south, west), west], 0.16, index)
    mesh.shape(rock, [0, 0, 0], [size, size * 0.58, size * 0.81], index % 3 ? 0x876358 : 0xc9a178, 4, 0.52)
  }
  for (const [south, west] of [
    [5.6, -32],
    [8.8, -35],
    [-5.7, 36],
    [6.3, 41],
  ])
    camp(mesh, height, south, west)
}
function camp(mesh, height, south, west) {
  const point = (side, lift, depth) => [south + side, height(south + side, west + depth) + lift, west + depth]
  for (const side of [-1, 1]) {
    const pole = joint(ground, point(0, 0.82, side * 1.35))
    mesh.shape(pole, [0, 0, 0], [0.095, 1.7, 0.095], 0x684934)
    for (let panel = 0; panel < 4; panel++) {
      const start = panel * 0.7 - 1.4
      mesh.quad(
        point(0, 1.66, start),
        point(side * 1.3, 0.19, start),
        point(side * 1.3, 0.19, start + 0.7),
        point(0, 1.66, start + 0.7),
        panel % 3 ? 0x93553e : 0xd6ac6f,
      )
    }
  }
  const jar = joint(ground, point(-0.64, 0, 1.73))
  mesh.contour(
    jar,
    [
      [0, 0.11, 0.11],
      [0.28, 0.21, 0.21],
      [0.42, 0.09, 0.09],
      [0.48, 0.105, 0.105],
    ],
    0xb7643e,
    8,
  )
  mesh.shape(jar, [0, 0.295, 0], [0.425, 0.065, 0.425], 0xe9ca89, 8, 0.95)
  mesh.shape(
    joint(ground, point(0.45, 0.16, 1.72), 0, 0, Math.PI / 2),
    [0, 0, 0],
    [0.32, 0.98, 0.32],
    0x476665,
    8,
  )
}
