import { ground, joint } from './geometry.js'
import { vec3 } from 'wgpu-matrix'
const bark = 0x654032
const leaves = [0x495937, 0x657742, 0x758542, 0x85924f, 0xadb759]
function spray(mesh, frame, scale, random) {
  const point = (east, height, depth) =>
    vec3.transformMat4([east * scale, height * scale, depth * scale], frame)
  const length = 0.28 + random() * 0.25
  const shade = Math.floor(random() * 2)
  const base = point(0, -0.055, 0)
  const tip = point(0, length, 0)
  for (let leaf = 0; leaf < 9; leaf++) {
    const angle = leaf * 2.39
    const distance = 0.12 + random() * 0.14
    const east = Math.cos(angle) * distance,
      depth = Math.sin(angle) * distance
    const level = (length * (leaf + 1)) / 11
    const middle = point(east, level + 0.09, depth)
    const left = point(east * 0.45 - depth * 0.42, level, depth * 0.45 + east * 0.42)
    const right = point(east * 0.45 + depth * 0.42, level, depth * 0.45 - east * 0.42)
    mesh.quad(base, left, middle, right, leaves[shade + Math.floor(leaf / 4)])
    mesh.triangle(middle, left, tip, leaves[shade + 1 + Math.floor(leaf / 4)])
  }
}
function branch(mesh, trunk, scale, random, index) {
  const length = (0.69 + random() * 0.48) * scale
  const limb = joint(trunk, [0, (0.54 + index * 0.094) * scale, 0], 0.68 + random() * 0.59, index * 2.39)
  mesh.shape(limb, [0, length * 0.47, 0], [0.15 * scale, length * 1.1, 0.132 * scale], bark, 7, 0.29)
  for (let fork = 0; fork < 4; fork++) {
    const twig = joint(
      limb,
      [0, length * (0.53 + 0.15 * fork), 0],
      -0.39 - random(),
      0,
      (fork % 2 ? 1 : -1) * (0.31 + random() * 0.56),
    )
    const reach = scale * (0.29 + random() * 0.35)
    mesh.shape(twig, [0, reach * 0.48, 0], [0.063 * scale, reach * 1.06, 0.062 * scale], bark, 5, 0.18)
    for (let fan = 0; fan < 6; fan++) {
      const tuft = joint(twig, [0, reach * (0.52 + 0.095 * fan), 0], 0.46 + random() * 0.92, fan * 2.39)
      spray(mesh, tuft, scale, random)
    }
  }
}
export function olive(mesh, east, depth, scale, random, height) {
  const trunk = joint(ground, [east, height, depth], 0, east, 0.08 * Math.sin(east))
  mesh.plant(height, () => {
    mesh.contour(
      trunk,
      [
        [-0.17, 0.23, 0.22],
        [0.19, 0.147, 0.152],
        [0.7 * scale, 0.12, 0.1, 0.049],
        [1.29 * scale, 0.069, 0.061, -0.026],
      ],
      bark,
      10,
      0.17,
    )
    for (let index = 0; index < 7; index++) branch(mesh, trunk, scale, random, index)
  })
}
