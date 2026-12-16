import { clamp } from '../engine/drawing.js'
import { ground, joint, randomPoint } from './geometry.js'

function sample(channel, north, east) {
  const row = 16 - north / 3.1
  const column = 16 + east / 2.63
  const index = Math.floor(row) * 33 + Math.floor(column)
  const fraction = column % 1
  const blend = (start) => channel[start] * (1 - fraction) + channel[start + 1] * fraction
  return blend(index) * (1 - (row % 1)) + blend(index + 33) * (row % 1)
}
export function bedHeight(channel, north, east) {
  const relief = sample(channel, north, east)
  const rough = 0.048 * Math.sin(north * 3 + east * 1.5) + 0.028 * Math.cos(east * 5 - north * 2)
  const channelFloor = (relief + 389.55) * 0.32 - 0.28 + rough
  const ford = clamp((Math.abs(north - 0.19 * Math.sin(east * 1.7)) - 0.93) * 1.8)
  return Math.max(channelFloor, -0.65 * ford) * clamp((Math.abs(east) - 1.9) * 0.95 + ford)
}
function surface(mesh, height, tint) {
  let last
  for (let row = 0; row <= 96; row++) {
    const north = (row - 48) * 0.35
    const current = Array.from({ length: 89 }, (unused, index) => {
      const east = (index - 44) * 0.31
      return [north, height(north, east), east]
    })
    if (last)
      current
        .slice(1)
        .forEach((point, index) => mesh.quad(last[index], last[index + 1], point, current[index], tint))
    last = current
  }
}
function reeds(mesh, random, north, east, height, index) {
  const clump = joint(ground, [north, height - 0.05, east], 0, index)
  for (let leaf = -2; leaf <= 2; leaf++) {
    const reed = joint(clump, [leaf * 0.039, 0, 0], 0.22, 0, leaf * 0.24)
    mesh.shape(reed, [0, 0.21, 0], [0.055, 0.43 + random() * 0.23, 0.08], 0x758542, 4, 0.09)
  }
}
export function riverbank(mesh, channel, random, tree) {
  const elevation = (north, east) => bedHeight(channel, north, east)
  surface(mesh, elevation, 0xad8060)
  surface(mesh, () => 0.38, 0x217e91)
  for (let index = 0; index < 460; index++) {
    const north = randomPoint(random, 16),
      east = randomPoint(random, 14) - 2.5
    const height = elevation(north, east)
    const size = 0.026 + random() ** 3 * 0.25
    if (height > 0.42 && index % 3 === 0) {
      reeds(mesh, random, north, east, height, index)
    } else if (Math.abs(north) > 0.95 || size < 0.078) {
      mesh.oval(
        ground,
        [north, height, east],
        [size, size * 0.58, size * 0.83],
        index % 2 ? 0x876358 : 0xc9a178,
        6,
      )
    }
  }
  for (const [north, east] of [
    [-3.95, -7.2],
    [3.6, -4.8],
    [5.3, -7],
    [-6.3, -10.7],
  ]) {
    tree(mesh, north, east, 0.85 + random() * 0.57, random, elevation(north, east) - 0.08)
  }
}
