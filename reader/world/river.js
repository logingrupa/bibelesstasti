import { batch } from './geometry.js'
import { crossingSurface } from './profile.js'
import { halfWidth, heldEdge, waterLevel } from './dimensions.js'
import { plantBanks } from './riverbank-flora.js'

export { crossingSurface }
function strip(mesh, previous, current, tint) {
  if (!previous) return
  for (let index = 1; index < current.length; index++) {
    mesh.quad(previous[index - 1], previous[index], current[index], current[index - 1], tint)
  }
}
function water({ rows, centerline, height }) {
  const mesh = batch()
  function depth(point) {
    const metres = waterLevel - height(point[0], point[2])
    return 0x217e91 | (Math.min(126, Math.max(0, Math.round(metres * 35))) << 24)
  }
  function connect(previous, current) {
    if (!previous) return
    for (let index = 1; index < current.length; index++) {
      const first = previous[index - 1],
        second = previous[index],
        third = current[index],
        fourth = current[index - 1]
      mesh.triangle(first, second, third, depth(first), depth(second), depth(third))
      mesh.triangle(third, fourth, first, depth(third), depth(fourth), depth(first))
    }
  }
  const extent = halfWidth + 8
  const stations = rows.filter((south) => south < heldEdge - 16)
  for (let step = 40; step >= 0; step--) stations.push(heldEdge - step * 0.4)
  let previous
  for (const south of stations) {
    const center = centerline(south)
    const current = Array.from({ length: 105 }, (unused, index) => [
      south,
      waterLevel,
      center + extent * (index / 52 - 1),
    ])
    connect(previous, current)
    previous = current
  }
  for (const fraction of [0.91, 0.66, 0.29, 0]) {
    const face = previous.map(([, , west]) => [
      heldEdge + (1 - fraction) * 0.85,
      (waterLevel + 0.4) * fraction - 0.4,
      west,
    ])
    connect(previous, face)
    previous = face
  }
  return mesh
}
export function riverbank(mesh, channel, random) {
  const surface = crossingSurface(channel)
  let previous
  for (const south of surface.rows) {
    const current = surface.columns.map((west) => [south, surface.height(south, west), west])
    strip(mesh, previous, current, 0xad8060)
    previous = current
  }
  surface.water = water(surface)
  plantBanks(mesh, surface, random)
  return surface
}
