import { ground, joint } from './geometry.js'
import { createRandom } from '../engine/drawing.js'

export const rimRadius = 0.72
export const floorLevel = -0.92

export function hollow(mesh, spacing) {
  const sides = 32
  const columns = Array.from({ length: sides }, (unused, index) => {
    const angle = (index * Math.PI * 2) / sides
    const east = Math.cos(angle),
      depth = Math.sin(angle)
    const point = (radius, height) => [east * radius, height, depth * radius]
    const edge = spacing / Math.max(Math.abs(east), Math.abs(depth))
    const grain = Math.sin(index * 4.8)
    return [
      point(edge, 0),
      point(rimRadius + 0.082 + grain * 0.024, 0),
      point(rimRadius, 0),
      point(rimRadius - 0.015, -0.102 + grain * 0.035),
      point(rimRadius - 0.028, -0.32 + grain * 0.05),
      point(rimRadius - 0.045, -0.56 + grain * 0.028),
      point(rimRadius - 0.052, floorLevel),
    ]
  })
  const colors = [0xca8b54, 0xb87b4a, 0x9b5938, 0x794133, 0x603333, 0x4c2631]
  columns.forEach((column, index) => {
    const next = columns[(index + 1) % sides]
    colors.forEach((color, row) => mesh.quad(column[row], column[row + 1], next[row + 1], next[row], color))
    mesh.triangle(next.at(-1), column.at(-1), [0, floorLevel, 0], 0x352133)
  })
}
function thornBush(mesh, stem, random) {
  mesh.shape(stem, [0, 0.28, 0], [0.058, 0.62, 0.054], 0x69402d, 5, 0.24)
  for (let branch = 0; branch < 5; branch++) {
    const twig = joint(stem, [0, 0.12 + branch * 0.093, 0], 0.82 + random() * 0.72, branch * 2.39)
    mesh.shape(twig, [0, 0.15, 0], [0.03, 0.32, 0.034], 0x58312e, 5, 0.12)
    for (const side of [-1, 1]) {
      const thorn = joint(twig, [0, 0.15 + side * 0.06, 0], 0, 0, side * 1.14)
      mesh.shape(thorn, [0, 0.046, 0], [0.029, 0.11, 0.029], 0xf1bd77, 5, 0.025)
      mesh.oval(twig, [0.024 * side, 0.244, 0], [0.048, 0.078, 0.018], 0x657742, 5)
    }
  }
}
export function thorns(mesh) {
  const random = createRandom(734)
  for (const side of [-1, 1]) {
    for (let index = 0; index < 10; index++) {
      const stem = joint(
        ground,
        [side * (1.8 + random() * 0.5), 0, random() * 2.9 - 1.85],
        random() * 0.7,
        index,
        side * (random() - 0.58),
      )
      thornBush(mesh, stem, random)
    }
  }
}
