const parts = ['head', 'arm', 'shin', 'foot']
export const sizes = { regular: 1024, compact: 512 }

function requireField(valid, field) {
  if (!valid) throw Error('people.json ' + field)
}
function fields(value, names, field) {
  requireField(
    value &&
      Object.getPrototypeOf(value) === Object.prototype &&
      Object.keys(value).length === names.length &&
      names.every((name) => Object.hasOwn(value, name)),
    field,
  )
}
function bytes(encoded, field) {
  requireField(typeof encoded === 'string' && encoded.length > 0, field)
  let binary
  try {
    binary = atob(encoded)
  } catch {
    throw Error('people.json ' + field)
  }
  requireField(btoa(binary) === encoded, field)
  const result = new Uint8Array(binary.length)
  for (let index = 0; index < result.length; index++) result[index] = binary.charCodeAt(index)
  return result
}
function validateAtlas(encoded, size) {
  const raw = bytes(encoded, 'atlas')
  const view = new DataView(raw.buffer)
  const word = (offset) => view.getUint16(offset)
  const check = (valid) => requireField(valid, 'atlas JPEG')
  check(raw.length > 8 && word(0) === 0xffd8 && word(raw.length - 2) === 0xffd9)
  let frame = false,
    offset = 2
  while (offset < raw.length - 2) {
    check(raw[offset] === 255)
    while (raw[offset] === 255) offset++
    const marker = raw[offset++]
    if (marker === 1 || (marker >= 208 && marker <= 215)) continue
    check(offset + 2 <= raw.length - 2)
    const length = word(offset)
    check(length >= 2 && offset + length <= raw.length - 2)
    if (marker === 0xda) {
      check(frame && length === 12 && raw[offset + 2] === 3 && offset + length < raw.length - 2)
      return
    }
    if (marker === 0xc0) {
      check(
        !frame &&
          length === 17 &&
          raw[offset + 2] === 8 &&
          word(offset + 3) === size &&
          word(offset + 5) === size &&
          raw[offset + 7] === 3,
      )
      frame = true
    } else
      check(
        marker === 0xc4 ||
          marker === 0xdb ||
          marker === 0xdd ||
          marker === 0xfe ||
          (marker >= 224 && marker <= 239),
      )
    offset += length
  }
  check(false)
}
function indices(encoded, field) {
  const raw = bytes(encoded, field)
  requireField(raw.length % 8 === 0, field)
  const view = new DataView(raw.buffer)
  const result = new Uint16Array(raw.length / 2)
  for (let index = 0; index < result.length; index++) result[index] = view.getUint16(index * 2, true)
  return result
}
function checkTriangle(points, first, second, third, slot, field) {
  const count = points.length / 3
  requireField(
    first < count &&
      second < count &&
      third < count &&
      first !== second &&
      second !== third &&
      first !== third &&
      slot < 15,
    field,
  )
  const start = first * 3,
    middle = second * 3,
    end = third * 3
  const along = points[middle] - points[start],
    rise = points[middle + 1] - points[start + 1],
    forward = points[middle + 2] - points[start + 2]
  const across = points[end] - points[start],
    lift = points[end + 1] - points[start + 1],
    depth = points[end + 2] - points[start + 2]
  requireField(
    rise * depth !== forward * lift || forward * across !== along * depth || along * lift !== rise * across,
    field,
  )
}
function positions(encoded, triangles, field, expected) {
  const raw = bytes(encoded, field)
  requireField(
    raw.length % 6 === 0 && raw.length <= 65535 * 6 && (!expected || expected.length * 2 === raw.length),
    field,
  )
  const view = new DataView(raw.buffer)
  const points = new Float32Array(raw.length / 2)
  for (let index = 0; index < points.length; index++) {
    points[index] = view.getInt16(index * 2, true)
    requireField(Math.abs(points[index]) <= 24000, field)
  }
  for (let index = 0; index < triangles.length; index += 4)
    checkTriangle(
      points,
      triangles[index],
      triangles[index + 1],
      triangles[index + 2],
      triangles[index + 3],
      field,
    )
  for (let index = 0; index < points.length; index++) points[index] /= 40000
  return points
}
function roles(panels) {
  const result = new Map()
  for (const { cast, illustration } of panels) {
    for (const { role, action } of illustration ? [illustration] : cast) {
      const previous = result.get(role)
      const expression = ['weep', 'rest', 'fall'].includes(action) ? action : null
      requireField(!previous || !expression || previous === expression, role + ' action')
      result.set(role, expression || previous)
    }
  }
  return result
}
function decodeModel(model, role, expression, triangles, tiles) {
  const names = [...parts, 'tile', 'hair']
  if (expression) names.push('expression')
  fields(model, names, role + ' fields')
  const { hair, tile } = model
  requireField(Number.isInteger(tile) && tile >= 0 && tile < 7 && !tiles.has(tile), role + ' tile')
  tiles.add(tile)
  const result = { tile }
  for (const part of parts) result[part] = positions(model[part], triangles[part], role + ' ' + part)
  if (expression)
    result.expression = positions(model.expression, triangles.head, role + ' expression', result.head)
  fields(hair, ['points', 'triangles'], role + ' hair')
  const faces = indices(hair.triangles, role + ' hair triangles')
  result.hair = { points: positions(hair.points, faces, role + ' hair points'), triangles: faces }
  return result
}
export function decodePeople(source, panels, size) {
  fields(source, ['atlas', 'triangles', 'models'], 'fields')
  validateAtlas(source.atlas, size)
  fields(source.triangles, parts, 'triangles')
  const triangles = {},
    models = {},
    tiles = new Set()
  for (const part of parts) triangles[part] = indices(source.triangles[part], 'triangles ' + part)
  const cast = roles(panels)
  fields(source.models, [...cast.keys()], 'models')
  for (const [role, expression] of cast)
    models[role] = decodeModel(source.models[role], role, expression, triangles, tiles)
  return { triangles, models, size }
}
