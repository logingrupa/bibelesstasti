import { triangleHeight } from './surface.js'
import { easeBetween } from './timing.js'
import { halfWidth, waterLevel, crossingStart } from './dimensions.js'

// One arcsecond at the centre of the Copernicus patch, in metres.
export const rowStep = 30.8011
export const columnStep = 26.29405
const middle = 16
const size = middle * 2 + 1

function axis(spacing, inner) {
  const values = new Set(inner)
  for (let index = 0; index <= middle; index++) values.add(index * spacing)
  const positive = [...values].sort((first, second) => first - second)
  return positive
    .slice(1)
    .reverse()
    .map((value) => -value)
    .concat(positive)
}
const rows = axis(rowStep, [
  1,
  2,
  3,
  4,
  5,
  6,
  8,
  12,
  16,
  20,
  24,
  28,
  ...Array.from({ length: 16 }, (unused, index) => (index + 0.5) * rowStep),
])
const columns = axis(columnStep, [
  ...Array.from({ length: 33 }, (unused, index) => index),
  halfWidth,
  ...Array.from({ length: 48 }, (unused, index) => 36 + index * 6),
])
function locate(points, value) {
  let lower = 0,
    upper = points.length - 1
  while (upper - lower > 1) {
    const center = (upper + lower) >> 1
    if (points[center] <= value) lower = center
    else upper = center
  }
  return lower + (value - points[lower]) / (points[upper] - points[lower])
}
function traceChannel(channel) {
  const offsets = new Float64Array(size)
  for (const sign of [-1, 1]) {
    let column = middle
    for (let row = middle + sign; row >= 0 && row < size; row += sign) {
      column = lowestNearby(channel, row, column)
      offsets[row] = (middle - column) * columnStep
    }
  }
  return (south) => {
    const row = Math.max(0, Math.min(size - 1, middle + south / rowStep))
    const lower = Math.min(size - 2, Math.floor(row))
    const distance = offsets[lower] + (row - lower) * (offsets[lower + 1] - offsets[lower])
    return distance * easeBetween(Math.abs(south), 5, 38)
  }
}
function lowestNearby(channel, row, previous) {
  let best = previous
  const cost = (column) => channel[row * size + column] + Math.abs(column - previous) * 0.18
  for (let column = Math.max(2, previous - 2); column <= Math.min(size - 3, previous + 2); column++) {
    if (cost(column) < cost(best)) best = column
  }
  return best
}
function bed(channel, south, west, center) {
  const distance = Math.abs(west - center)
  const terrain =
    waterLevel +
    triangleHeight(channel, size, middle + south / rowStep, middle - west / columnStep) -
    channel[middle * size + middle]
  const bank = distance - halfWidth
  if (bank >= 38) return terrain
  const away = easeBetween(Math.abs(south), 1, 15)
  const ramp = easeBetween(distance, 0, halfWidth)
  const floor = waterLevel * (ramp + away * (Math.min(1, distance / halfWidth) ** 1.6 - ramp))
  const rise = Math.max(0, bank) * (0.13 + 0.12 * away)
  const variation = 0.14 * Math.sin(south * 0.32 + west * 0.4) + 0.07 * Math.cos(west * 0.81 - south * 0.24)
  const shore = floor + Math.min(rise, 3.8) + away * variation
  return shore + (terrain - shore) * easeBetween(bank, 16, 38)
}
export function crossingSurface(channel) {
  const centerline = traceChannel(channel)
  const elevations = new Float32Array(rows.length * columns.length)
  let maximum = 0
  rows.forEach((south, row) => {
    const center = centerline(south)
    columns.forEach((west, column) => {
      const level = bed(channel, south, west, center)
      elevations[row * columns.length + column] = level
      if (Math.abs(south) <= 1 && Math.abs(west) <= 1 - crossingStart) maximum = Math.max(maximum, level)
    })
  })
  const height = (south, west) =>
    triangleHeight(elevations, columns.length, locate(rows, south), locate(columns, west))
  return { height, minimumEye: maximum + 2.12, centerline, rows, columns }
}
