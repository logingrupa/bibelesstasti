import { clamp } from '../engine/drawing.js'
import { vec3 } from 'wgpu-matrix'
import { joint } from './geometry.js'

const rings = new Map()
function circle(sides) {
  if (!rings.has(sides))
    rings.set(
      sides,
      Array.from({ length: sides + 1 }, (unused, index) => {
        const angle = ((index % sides) / sides - 0.5) * Math.PI * 2
        return {
          east: Math.sin(angle),
          forward: Math.cos(angle),
          horizontal: index / sides,
          fold: 0.65 * Math.cos(angle * 4 + 0.6) + 0.35 * Math.sin(angle * 3),
        }
      }),
    )
  return rings.get(sides)
}
export function garment(mesh, frame, rows, paint, sides = 16, folds = 0) {
  const bottom = rows[0][0],
    span = rows.at(-1)[0] - bottom
  const circlePoints = circle(sides)
  let previous
  for (const [height, width, depth, offset = 0] of rows) {
    const vertical = 1 - (height - bottom) / span
    const current = circlePoints.map(({ east, forward, horizontal, fold }) => {
      const radius = 1 + fold * folds
      const point = vec3.transformMat4(
        [east * width * radius, height, offset + forward * depth * radius],
        frame,
      )
      const light = 0.88 + 0.13 * forward - 0.12 * east + 0.045 * (1 - vertical) + fold * folds * 0.7
      return { point, color: paint(horizontal, vertical, light) }
    })
    if (previous) joinRows(mesh, previous, current)
    previous = current
  }
}
function joinRows(mesh, lower, upper) {
  for (let index = 1; index < upper.length; index++) {
    const left = lower[index - 1],
      right = lower[index],
      top = upper[index - 1],
      next = upper[index]
    mesh.triangle(left.point, top.point, next.point, left.color, top.color, next.color)
    mesh.triangle(next.point, right.point, left.point, next.color, right.color, left.color)
  }
}
export function sleeve(mesh, upper, { surface, role }, wiping) {
  const length = wiping ? -0.2 : role === 'child' ? -0.215 : role === 'angel' ? -0.25 : -0.232
  const width = role === 'woman' ? 0.083 : role === 'angel' ? 0.099 : role === 'traveler' ? 0.074 : 0.079
  const cuff = [length + (role === 'elder' ? 0.013 : 0.024), width, width + 0.004]
  garment(mesh, upper, [[length, width, width + 0.004], cuff], surface.trim, 12, 0.029)
  garment(
    mesh,
    upper,
    [
      cuff,
      [-0.124, 0.084, 0.093],
      [-0.045, 0.088, 0.096],
      [0.029, 0.072, 0.077],
      [0.053, 0.048, 0.057],
      [0.062, 0, 0],
    ],
    surface.sleeve,
    12,
    0.029,
  )
}
function tunic(mesh, body, { surface, role }) {
  garment(
    mesh,
    body,
    [
      [-0.054, 0.182, 0.148],
      [0.108, 0.163, 0.133],
      [0.32, 0.196, 0.146],
      [0.496, 0.234, 0.15],
      [0.565, 0.256, 0.124],
      [0.616, 0.159, 0.108],
      [0.64, 0.069, 0.069],
    ],
    surface.tunic,
    18,
    0.043,
  )
  const collar = [0.666, 0.074, 0.078]
  garment(mesh, body, [collar, [0.776, 0.068, 0.071]], surface.skin, 16)
  garment(
    mesh,
    body,
    [[0.614, 0.169, 0.116], [0.636, 0.124, 0.103], [0.652, 0.093, 0.092], collar],
    role === 'traveler' ? surface.wrap : surface.trim,
    16,
  )
  const belt = role === 'judge' || role === 'traveler' || role === 'joshua'
  garment(
    mesh,
    body,
    [
      [0.038, 0.19, 0.16],
      [belt ? 0.122 : 0.09, 0.182, 0.15],
    ],
    belt ? surface.belt : surface.wrap,
  )
  if (role === 'traveler' || role === 'child' || role === 'elder') return
  const sash = joint(body, [0, 0.345, 0.148], 0, 0, role === 'joshua' ? 0.58 : -0.568)
  const width = role === 'judge' ? 0.085 : 0.051
  garment(
    mesh,
    sash,
    [
      [-0.32, 0.027, 0.014, -0.07],
      [-0.25, width, 0.021, -0.04],
      [-0.03, width * 1.12, 0.014, 0.008],
      [0.16, width, 0.019, -0.004],
      [0.24, width, 0.021, -0.02],
      [0.318, 0.042, 0.023, -0.076],
    ],
    role === 'angel' ? surface.trim : role === 'woman' ? surface.sash : surface.wrap,
    10,
  )
}
function banded(mesh, frame, rows, color, trim, sides, folds) {
  garment(mesh, frame, rows.slice(0, 2), trim, sides, folds)
  garment(mesh, frame, rows.slice(1), color, sides, folds)
}
function skirtRows(role, { stride, bend, resting, hipsHeight, floor }) {
  const long = role === 'angel' || role === 'woman'
  const hem = long ? -0.64 : role === 'child' ? -0.37 : -0.46
  const bottom = resting ? hem : Math.min(0, Math.max(hem + 0.24 * bend, floor - hipsHeight + 0.025))
  const depth = resting ? 0.17 : 0.214 + Math.abs(stride) * 0.35 + bend * 0.09
  const width = long ? 0.282 : role === 'child' ? 0.231 : 0.256
  return [
    [bottom, width, depth],
    [bottom + 0.06 * (0.065 - bottom), width - 0.003, depth],
    [bottom + 0.55 * (0.065 - bottom), 0.219, resting ? 0.166 : 0.172],
    [0.065, 0.169, 0.138],
  ]
}
function capeRows(role, { bend, seated = 0, swing, resting }) {
  const shorten = Math.max(0.36 * clamp(seated), 0.2 * clamp(bend))
  const cut = role === 'child' ? 0.72 : role === 'traveler' ? 0.88 : role === 'judge' ? 0.94 : 1
  const spread = role === 'woman' ? 0.332 : role === 'child' ? 0.268 : 0.305
  function row(original, width, depth) {
    const weight = clamp(-original / 1.056)
    const length = original < 0 ? original * cut * (1 - shorten / 1.056) : original
    const angle = resting || !weight ? 0 : 0.148 + swing * weight
    return [
      length * Math.cos(angle),
      width,
      resting ? Math.min(depth, 0.062) : depth,
      length * Math.sin(angle),
    ]
  }
  return [
    row(-1.056, spread, 0.085),
    row(-1.021, spread - 0.002, 0.085),
    row(-0.8, spread - 0.014, 0.086),
    row(-0.55, 0.271, 0.086),
    row(-0.26, 0.261, 0.089),
    row(0, 0.254, 0.096),
    row(0.066, 0.136, 0.04),
  ]
}
export function dress(mesh, hips, body, { role, surface }, pose) {
  banded(mesh, hips, skirtRows(role, pose), surface.robe, surface.trim, 22, 0.048)
  const cape = joint(body, [0, 0.53, -0.115])
  banded(mesh, cape, capeRows(role, pose), surface.wrap, surface.trim, 18, 0.075)
  tunic(mesh, body, { role, surface })
}
