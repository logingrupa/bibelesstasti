import { riverbank } from './river.js'
import { createRandom } from '../engine/drawing.js'
import { ground, joint, randomPoint } from './geometry.js'

function terrain(mesh, grid, size, west, river = false) {
  const center = (size - 1) / 2
  const origin = grid[center * size + center]
  const vertices = grid.map((height, index) => {
    const east = (index % size) - center
    const south = Math.floor(index / size) - center
    const distance = Math.hypot(east, south)
    if (river) {
      const slope = Math.max(0, Math.min(1, (-east - 5) / 10))
      return [-south * 1.72, (height + 390) * 0.082 * slope - 1, east * 1.72]
    }
    const elevation = (height - origin) * 0.024 * Math.min(1, distance / 8)
    return [west ? -south * 1.72 : east * 1.72, elevation - 0.22, west ? east * 1.72 : south * 1.72]
  })
  for (let index = 0; index < vertices.length - size; index++) {
    if (index % size === size - 1) continue
    const point = vertices[index]
    const color = point[1] > 1.8 ? 0xc88054 : point[1] > 0.6 ? 0xd89a62 : 0xb2905d
    mesh.quad(point, vertices[index + size], vertices[index + size + 1], vertices[index + 1], color)
  }
}
const foliage = [0x495937, 0x657742, 0x85924f, 0xadb759, 0x758542]
function olive(mesh, east, depth, scale, random, height = 0) {
  const trunk = joint(ground, [east, height, depth], 0, east, 0.11)
  const bark = 0x654032
  mesh.contour(
    trunk,
    [
      [-0.12, 0.21, 0.23],
      [0.26, 0.137, 0.15],
      [0.77 * scale, 0.094, 0.1, 0.049],
      [1.44 * scale, 0.048, 0.045, -0.06],
    ],
    bark,
    9,
    0.15,
  )
  for (let branch = 0; branch < 7; branch++) {
    const limb = joint(trunk, [0, 0.6 * scale + branch * 0.094, 0], 0.46 + random() * 0.72, branch * 2.39)
    mesh.shape(limb, [0, 0.51 * scale, 0], [0.126, 1.07 * scale, 0.133], bark, 7, 0.31)
    const crown = joint(limb, [0, 1.06 * scale, 0], -0.75)
    for (let layer = 0; layer < 12; layer++) {
      const size = (0.19 + random() * 0.29) * scale
      const level = random()
      mesh.oval(
        crown,
        [randomPoint(random, 1.17) * scale, level * 0.62 * scale, randomPoint(random, 0.96) * scale],
        [size, size * 0.68, size * 0.92],
        foliage[Math.floor(level * 3.93)],
        7,
      )
    }
  }
}
function house(mesh, east, depth, height) {
  const frame = joint(ground, [east, 0, depth], 0, east * 0.07)
  const { shape } = mesh
  shape(frame, [0, height / 2, 0], [2.67, height, 2.15], 0xf1c186)
  shape(frame, [0, height, 0], [2.8, 0.17, 2.32], 0x995137)
  shape(frame, [0, height + 0.16, 0], [2.69, 0.2, 2.21], 0xffda97)
  shape(frame, [-0.48, 0.65, 1.086], [0.59, 1.33, 0.06], 0x482337)
  shape(frame, [0.59, height * 0.66, 1.086], [0.42, 0.51, 0.07], 0x53283d)
  shape(frame, [0.59, height * 0.66 - 0.264, 1.135], [0.64, 0.079, 0.26], 0xa8684a)
  for (const side of [-1, 1]) {
    shape(frame, [0.59 + side * 0.115, height * 0.66, 1.129], [0.029, 0.54, 0.04], 0x965837)
    shape(frame, [-0.48 + side * 0.355, 0.69, 1.14], [0.125, 1.41, 0.2], 0xcc8d5b)
  }
  shape(frame, [-0.48, 1.432, 1.154], [0.984, 0.143, 0.229], 0x794133)
  shape(frame, [-0.48, 0.065, 1.296], [0.96, 0.13, 0.61], 0xdfa466)
  mesh.contour(
    joint(frame, [0.42, 0, 1.458]),
    [
      [0, 0.106, 0.106],
      [0.18, 0.182, 0.182],
      [0.34, 0.174, 0.174],
      [0.422, 0.089, 0.089],
      [0.48, 0.115, 0.115],
    ],
    0xad4f30,
  )
  for (let index = -3; index <= 3; index++)
    shape(frame, [index * 0.36, height - 0.16, 1.13], [0.12, 0.12, 0.32], 0x72362b)
}
function path(mesh, sign) {
  const edge = (depth, side) => {
    const bend = 0.42 * Math.sin(depth * 0.62) + Math.sin(depth * 0.36) * 0.21
    const offset = sign * Math.max(0, 1 - depth) * 0.59
    return [
      offset + bend + side * (0.91 + 0.119 * Math.sin(depth * 2.4 + side) + 0.08 * Math.sin(depth * 6)),
      0.006,
      depth,
    ]
  }
  for (let index = 0; index < 92; index++) {
    const depth = 6 - index * 0.2
    mesh.quad(edge(depth, -1), edge(depth, 1), edge(depth - 0.2, 1), edge(depth - 0.2, -1), 0xdca15f)
  }
}
function grass(mesh, random, east, depth, index) {
  const sprig = joint(ground, [east, 0, depth], 0, index)
  for (let blade = -2; blade <= 2; blade++) {
    const stem = joint(sprig, [blade * 0.024, 0, 0], random() * 0.5, 0, blade * 0.29)
    mesh.shape(
      stem,
      [0, 0.076, 0],
      [0.041, 0.16 + random() * 0.138, 0.048],
      index % 4 ? 0x758542 : 0xc2a04b,
      4,
      0.075,
    )
  }
}
function trail(mesh, random) {
  for (let index = 0; index < 740; index++) {
    const east = randomPoint(random, 13),
      depth = randomPoint(random, 12) - 2
    const center = Math.abs(east - 0.42 * Math.sin(depth * 0.62))
    const size = 0.018 + random() ** 3 * (center > 1.3 ? 0.21 : 0.041)
    if (center > 1.1 && index % 6 === 0) {
      grass(mesh, random, east, depth, index)
    } else {
      const stone = joint(ground, [east, 0.006, depth], 0.12, index)
      mesh.shape(
        stone,
        [0, size * 0.14, 0],
        [size * 1.94, size * 0.57, size * 1.3],
        [0xc08a59, 0x88564a, 0xf6c482, 0xa46e46][index % 4],
        6,
        0.64,
      )
    }
  }
}
export function landscape(mesh, chapter, panel) {
  const random = createRandom(panel.verseNumber * 587)
  const grid = chapter.grids[panel.place]
  if (panel.prop === 'crossing') {
    terrain(mesh, grid.heights, chapter.gridSize, true, true)
    return riverbank(mesh, grid.channel, random, olive)
  }
  terrain(mesh, grid.heights, chapter.gridSize, panel.place === 'gilgala')
  mesh.shape(ground, [0, -0.4, -3], [31, 0.8, 23], 0xca8b54, 12)
  if (panel.prop === 'fork') {
    path(mesh, -1)
    path(mesh, 1)
  } else path(mesh, 0)
  trail(mesh, random)
  for (const sign of [-1, 1]) {
    olive(mesh, sign * 2.98, -2.36, 1.06 + random() * 0.35, random)
    olive(mesh, sign * 5.67, -4.75, 0.91, random)
    if (['camp', 'grave', 'tombs'].includes(panel.prop)) continue
    for (let index = 0; index < 3; index++)
      house(mesh, sign * (2.34 + index * 2.4), -8.8 + random() * 2, 1.9 + random() * 1.7)
  }
}
