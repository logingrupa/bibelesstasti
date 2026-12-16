import { hollow, thorns, rimRadius } from './hollow.js'
import { olive } from './vegetation.js'
import { triangleHeight } from './surface.js'
import { riverbank } from './river.js'
import { createRandom } from '../engine/drawing.js'
import { ground, joint, randomPoint } from './geometry.js'

const spacing = 1.72
function terrain(mesh, grid, size, west, prop) {
  const river = prop === 'crossing'
  const center = (size - 1) / 2
  const origin = grid[center * size + center]
  const vertices = grid.map((height, index) => {
    const east = (index % size) - center
    const south = Math.floor(index / size) - center
    const lateral = west ? -south : east,
      depth = west ? east : south
    if (river) {
      const slope = Math.max(0, Math.min(1, (-east - 5) / 10))
      return [-south * spacing, (height + 390) * 0.082 * slope - 1, east * spacing]
    }
    const slope = Math.min(1, Math.max(0, Math.abs(lateral) - 7, Math.abs(depth + 1) - 8) / 6)
    return [lateral * spacing, (height - origin) * 0.024 * slope, depth * spacing]
  })
  for (let index = 0; index < vertices.length - size; index++) {
    if (index % size === size - 1) continue
    if (
      prop === 'snare' &&
      Math.abs((index % size) - center + 0.5) < 1 &&
      Math.abs(Math.floor(index / size) - center + 0.5) < 1
    )
      continue
    const point = vertices[index]
    const color =
      !river && point[1] === 0 ? 0xca8b54 : point[1] > 1.8 ? 0xc88054 : point[1] > 0.6 ? 0xd89a62 : 0xb2905d
    mesh.quad(point, vertices[index + size], vertices[index + size + 1], vertices[index + 1], color)
  }
  const elevations = vertices.map((point) => point[1])
  return (east, depth) =>
    triangleHeight(
      elevations,
      size,
      center + (west ? -east : depth) / spacing,
      center + (west ? depth : east) / spacing,
    )
}
function house(mesh, east, depth, height, base) {
  const frame = joint(ground, [east, base, depth], 0, east * 0.07)
  const { shape } = mesh
  shape(frame, [0, -0.34, 0.21], [2.79, 0.72, 2.83], 0x94684e)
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
function path(mesh, sign, opening = false) {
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
    if (opening && depth > -rimRadius && depth - 0.2 < rimRadius) continue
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
function trail(mesh, random, opening) {
  for (let index = 0; index < 740; index++) {
    const east = randomPoint(random, 13),
      depth = randomPoint(random, 12) - 2
    const center = Math.abs(east - 0.42 * Math.sin(depth * 0.62))
    const size = 0.018 + random() ** 3 * (center > 1.3 ? 0.21 : 0.041)
    if (opening && Math.hypot(east, depth) < rimRadius + 0.41) continue
    if (center > 1.1 && index % 6 === 0) {
      mesh.plant(0, () => grass(mesh, random, east, depth, index))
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
    terrain(mesh, grid.heights, chapter.gridSize, true, panel.prop)
    return riverbank(mesh, grid.channel, random, olive)
  }
  const elevation = terrain(mesh, grid.heights, chapter.gridSize, panel.place === 'gilgala', panel.prop)
  const opening = panel.prop === 'snare'
  if (opening) {
    hollow(mesh, spacing)
    thorns(mesh)
  }
  if (panel.prop === 'fork') {
    path(mesh, -1)
    path(mesh, 1)
  } else path(mesh, 0, opening)
  trail(mesh, random, opening)
  const { trees, houses = [] } = settlement(panel)
  const grove = createRandom(751)
  for (const [east, depth, scale] of trees) olive(mesh, east, depth, scale, grove, elevation(east, depth))
  for (const [east, depth, height] of houses) house(mesh, east, depth, height, elevation(east, depth))
}
function settlement({ place, prop, scene }) {
  if (place === 'timnat')
    return {
      trees:
        prop === 'tombs'
          ? [
              [2.9, -2, 0.94],
              [-6, -8, 1.4],
            ]
          : [
              [-2.2, -4, 1.43],
              [-4.5, -5, 0.87],
              [5, -9, 1.17],
            ],
    }
  if (place === 'gilgala')
    return {
      trees:
        prop === 'camp'
          ? [
              [5, -4, 1.3],
              [-7, -6, 1],
            ]
          : [
              [-3.4, -5, 1.23],
              [-5.7, -8, 1],
              [4, -9, 1.15],
            ],
    }
  if (prop === 'snare' || prop === 'fork' || prop === 'grave')
    return {
      trees: [
        [-3, -5, 1.2],
        [4, -8, 0.9],
        [6, -7, 1.4],
      ],
    }
  return villageView(prop, scene)
}
function villageView(prop, scene) {
  const village = [
    [3.15, -7, 2.7],
    [6.3, -9, 1.95],
    [-5, -11, 2.2],
  ]
  if (scene === 'woman')
    return {
      trees: [
        [-1.88, -1.85, 1.32],
        [4.8, -5, 0.91],
      ],
      houses: village.slice(0, 1),
    }
  if (prop === 'flame' || prop === 'altar')
    return {
      trees: [
        [-3.13, -2.8, 1.23],
        [4.8, -4, 0.95],
      ],
      houses: village,
    }
  if (prop === 'idol' || prop === 'pair')
    return {
      trees: [
        [3.6, -2, 1.27],
        [-6, -5, 1],
      ],
      houses: [
        [-2.54, -5, 2.48],
        [0.2, -9, 1.9],
        [-6, -7, 2.8],
      ],
    }
  return {
    trees: [
      [-3.13, -2.8, 1.23],
      [-6, -5, 0.98],
      [2.9, -7, 1.45],
    ],
    houses: [
      [-4.5, -10, 2.3],
      [6.3, -9, 1.95],
    ],
  }
}
