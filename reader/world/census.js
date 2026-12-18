import { halfWidth } from './dimensions.js'

export const tribes = [
  ['Jūda', 76500, 0xa34b38],
  ['Rūbens', 43730, 0x346672],
  ['Simeons', 22200, 0xc38942],
  ['Gads', 40500, 0x624f7b],
  ['Isašars', 64300, 0x718047],
  ['Zebulons', 60500, 0xae594b],
  ['Manase', 52700, 0x486488],
  ['Efraims', 32500, 0x9b5938],
  ['Benjamīns', 45600, 0x317873],
  ['Dans', 64400, 0x884361],
  ['Ašers', 53400, 0x897341],
  ['Naftalis', 45400, 0x514477],
].map(([name, count, color]) => ({ name, count, color }))
export const total = tribes.reduce((sum, tribe) => sum + tribe.count, 0)
const leadingFamily = [-42, -45.26, -42.85, -42.54, -46.85]
export const columns = 600
export const groupSize = 6

function sample(key) {
  let value = Math.imul(key ^ 0xa3bc4fa1, 0x45d9f3b)
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b)
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296
}

function* formation() {
  let first = 0,
    lane = 0
  for (const [tribe, { count }] of tribes.entries()) {
    const end = Math.round(((first + count) * columns) / total)
    const width = end - lane
    const reserved = tribe === 0 ? leadingFamily.length : 0
    first += reserved
    const available = count - reserved
    for (let offset = 0; offset < width; offset++, lane++) {
      const length = Math.floor(available / width) + Number(offset < available % width)
      const armed = tribe === 1 || tribe === 3 || (tribe === 6 && offset < Math.floor(width / 2))
      yield { first, length, lane, tribe, armed }
      first += length
    }
  }
}
export function unitSize(first, remaining) {
  const size = Math.min(remaining, 2 + Math.floor(sample(first + 321) * 6))
  return remaining - size === 1 ? size + (size === 7 ? -1 : 1) : size
}
function role(first, member, armed) {
  const roll = sample(first + member + 917)
  if (armed) return roll < 0.85 ? 'man' : 'elder'
  if (!member) return roll < 0.48 ? 'woman' : roll < 0.84 ? 'man' : 'elder'
  if (member % 2 && roll < 0.62) return 'child'
  return roll < 0.4 ? 'man' : roll < 0.83 ? 'woman' : 'elder'
}
export function households() {
  const selected = new Map()
  for (const { first, length, tribe, armed } of formation()) {
    if (selected.has(tribe) || unitSize(first, length) !== groupSize) continue
    const roles = Array.from({ length: groupSize }, (unused, index) => role(first, index, armed))
    if (armed || roles.includes('child')) selected.set(tribe, { first, tribe, armed, roles })
  }
  return [...selected.values()].sort((left, right) => Number(right.armed) - Number(left.armed))
}
function placeUnit(depths, first, size, west) {
  for (let member = 0; member < size; member++) {
    const index = first + member
    if (member) west -= member % 2 ? 0.15 + 0.99 * sample(index + 432) : 1.76 + 0.74 * sample(index + 541)
    depths[index] = west
  }
  return west
}
function fillColumn(depths, { first, length, tribe, lane }) {
  let west = -61 - sample(lane) * 10 - sample(tribe) * 24
  const end = first + length
  while (first < end) {
    const size = unitSize(first, end - first)
    west = placeUnit(depths, first, size, west)
    first += size
    west -= 4.45 + sample(first + 168) * 2.6
  }
  return depths[end - 1]
}
export function population() {
  const depths = new Float32Array(total)
  depths.set(leadingFamily)
  const files = [...formation()]
  let rear = 0,
    index = 0
  function advance() {
    const file = files[index++]
    rear = Math.min(rear, fillColumn(depths, file))
    return index < files.length
  }
  function distance(fraction) {
    return (halfWidth + 1 - rear) * fraction
  }
  function arrivals(fraction) {
    const edge = halfWidth - distance(fraction)
    const reached = new Uint32Array(tribes.length)
    for (let member = 0; member < leadingFamily.length; member++) if (depths[member] >= edge) reached[0]++
    for (const file of files) reached[file.tribe] += cutoff(depths, file, edge)
    return reached
  }
  return { depths, files, advance, arrivals, distance }
}
function cutoff(depths, { first, length }, edge) {
  let lower = first,
    upper = first + length
  while (lower < upper) {
    const middle = (lower + upper) >>> 1
    if (depths[middle] < edge) upper = middle
    else lower = middle + 1
  }
  return lower - first
}
