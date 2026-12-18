import { batch } from './geometry.js'
import { crossingSurface } from './profile.js'
import { halfWidth, heldEdge, waterLevel, depthZero, depthScale, wallShift } from './dimensions.js'
import { plantBanks } from './riverbank-flora.js'

export { crossingSurface }
function strip(mesh, previous, current) {
  if (!previous) return
  for (let index = 1; index < current.length; index++) {
    const first = previous[index - 1],
      second = previous[index],
      third = current[index],
      fourth = current[index - 1]
    mesh.triangle(first, second, third, first[3], second[3], third[3])
    mesh.triangle(third, fourth, first, third[3], fourth[3], first[3])
  }
}
function water({ rows, centerline, height }) {
  const mesh = batch()
  let tint = 0x217e91
  function depth(south, west) {
    const metres = waterLevel - height(south, west)
    return tint | (Math.min(126, Math.max(0, Math.round(metres * depthScale + depthZero))) << 24)
  }
  const extent = halfWidth + 8
  function section(south) {
    const center = centerline(south)
    return Array.from({ length: 77 }, (unused, index) => {
      const west = center + extent * (index / 38 - 1)
      return [south, waterLevel, west, depth(south, west)]
    })
  }
  const stations = rows.filter((south) => south < heldEdge - 16)
  for (let step = 40; step >= 0; step--) stations.push(heldEdge - step * 0.4)
  let previous
  for (const south of stations) {
    const current = section(south)
    strip(mesh, previous, current)
    previous = current
  }
  for (const fraction of [0.91, 0.66, 0.29, 0]) {
    const face = previous.map(([, , west, color]) => [
      heldEdge + (1 - fraction) * wallShift,
      (waterLevel + 0.4) * fraction - 0.4,
      west,
      color,
    ])
    strip(mesh, previous, face)
    previous = face
  }
  tint = 0x217e92
  previous = section(heldEdge)
  for (const south of rows) {
    if (south <= heldEdge) continue
    const current = section(south)
    strip(mesh, previous, current)
    previous = current
  }
  return mesh
}
export function riverbank(mesh, channel, random) {
  const surface = crossingSurface(channel)
  let previous
  for (const south of surface.rows) {
    const current = surface.columns.map((west) => [
      south,
      surface.height(south, west),
      west,
      0xad8060 | (Math.round(surface.incision(south, west) * 126) << 24),
    ])
    strip(mesh, previous, current)
    previous = current
  }
  surface.water = water(surface)
  plantBanks(mesh, surface, random)
  return surface
}
