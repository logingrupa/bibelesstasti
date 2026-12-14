import * as Three from 'three'
import { batch, randomSequence } from './geometry.js'

import { bounds } from './walk.js'

const fork = (progress) => progress * 0.53 + 0.51 * Math.sin(progress * 0.8)
const terrainHeight = (positionX, positionZ) =>
  Math.max(0, Math.abs(positionX) - Math.max(bounds.x + 2, 3 + Math.max(0, -positionZ - 2) * 0.56)) *
  (0.16 + 0.064 * Math.sin(positionZ * 0.64 + positionX * 0.2))
function createTerrain(strip) {
  let edge
  for (let positionZ = 38; positionZ >= -38; positionZ -= 2) {
    const row = []
    for (let positionX = -38; positionX <= 38; positionX += 2)
      row.push([positionX, terrainHeight(positionX, positionZ), positionZ])
    if (edge) strip(row, edge, ['#a89a39', '#b1973a', '#ab9032'][Math.abs(positionZ) % 3])
    edge = row
  }
  for (const side of [-1, 1]) {
    const leftEdge = [],
      rightEdge = [],
      rail = [],
      bright = []
    for (let index = -80; index < 90; index++) {
      const progress = Math.max(index * 0.35, 0),
        positionZ = -2 - index * 0.35,
        positionX = side * fork(progress)
      const width =
        (index < 0 ? 1.13 : 0.76 + 0.36 * Math.exp(-progress * 1.65)) + 0.045 * Math.sin(index * 1.33)
      leftEdge.push([positionX - width, 0.002, positionZ])
      rightEdge.push([positionX + width, 0.002, positionZ])
      rail.push([positionX + side * (width + 0.08), 0.004, positionZ])
      bright.push([positionX + side * (width - 0.065), 0.004, positionZ])
    }
    strip(leftEdge, rightEdge, '#efb973')
    strip(rail, bright, '#ffd989')
  }
}
function scatterVegetation({ ball, band }, nextRandom) {
  for (let index = 0; index < 880; index++) {
    const side = index % 2 ? 1 : -1,
      positionZ = 9 - nextRandom() * 27,
      positionX = side * nextRandom() * (3 + Math.abs(positionZ) * 0.86)
    const positionY = terrainHeight(positionX, positionZ),
      pathDistance = Math.abs(positionX - side * fork(Math.max(0, -positionZ - 2)))
    const inside =
      Math.abs(positionX) <= bounds.x + 0.5 &&
      positionZ >= bounds.minZ - 0.5 &&
      positionZ <= bounds.maxZ + 0.5
    const width = 0.04 + nextRandom() ** 3 * (inside ? 0.047 : 0.25)
    if (pathDistance < 1.17 && nextRandom() >= 0.4) continue
    if (pathDistance < 1.17) {
      ball(
        nextRandom() < 0.5 ? '#ce935c' : '#f6d692',
        positionX,
        positionY + 0.004,
        positionZ,
        width * 0.54,
        0.003,
        width * 0.27,
        0,
        0,
      )
      continue
    }
    if (index % 4 === 0) {
      ball(
        ['#97504a', '#ae6850', '#d29958'][index % 3],
        positionX,
        positionY,
        positionZ,
        width * 1.3,
        width * 0.83,
        width,
        nextRandom() * 0.41,
        0,
      )
      continue
    }
    for (let segmentIndex = 0; segmentIndex < 3; segmentIndex++)
      band(
        ['#49613d', '#e1b543', '#576b44'][segmentIndex],
        positionX + 0.6 * width * (segmentIndex - 1),
        positionY + width * 0.38,
        positionZ,
        0,
        width * 0.21,
        width * (1 + nextRandom()),
        0.8,
        (1 - segmentIndex) * 0.55,
        3,
      )
  }
}
function createVillage({ add, ball, band }, nextRandom, side) {
  for (let segmentIndex = 0; segmentIndex < 22; segmentIndex++) {
    const positionZ = 11 - segmentIndex * 1.55 - nextRandom(),
      positionX =
        side * (Math.max(bounds.x + 5.1, fork(Math.max(0, -positionZ - 2)) + 2) + nextRandom() * 3.8)
    const positionY = terrainHeight(positionX, positionZ),
      height = 1.35 + nextRandom() * 2.9
    band(
      '#633438',
      positionX,
      positionY + height * 0.32,
      positionZ,
      height * 0.023,
      height * 0.044,
      height * 0.65,
      1,
      0,
      6,
    )
    for (let step = 0; step < 4; step++)
      ball(
        ['#243746', '#315044', '#43593d', '#596837'][step],
        positionX + 0.04 * height * Math.sin(step),
        positionY + height * (0.49 + step * 0.12),
        positionZ,
        0.115 * height * (1 - 0.12 * step),
        0.28 * height,
        0.13 * height,
        0,
        0,
      )
  }
  for (let segmentIndex = 0; segmentIndex < 30; segmentIndex++) {
    const positionX = side * (2 + nextRandom() * 17),
      positionZ = -20 - nextRandom() * 10,
      height = 1 + nextRandom() * 3
    add(new Three.BoxGeometry(1.38, height, 1.45), '#f8bc74', positionX, height * 0.5, positionZ)
    add(new Three.BoxGeometry(1.47, 0.1, 1.54), '#ffc36a', positionX, height - 0.15, positionZ)
    for (let step = -1; step <= 1; step++)
      add(
        new Three.BoxGeometry(0.143, 0.24, 0.055),
        '#642a39',
        positionX + step * 0.36,
        height - 0.49,
        positionZ + 0.735,
      )
    add(new Three.BoxGeometry(0.36, 0.79, 0.06), '#70363a', positionX, 0.38, positionZ + 0.735)
    if (segmentIndex % 3 === 0) ball('#e3814b', positionX, height, positionZ, 0.69, 0.66, 0.69)
  }
}
export function landscape(scene) {
  const nextRandom = randomSequence(31)
  const geometry = batch()
  const { strip, finish, band } = geometry
  createTerrain(strip)
  scatterVegetation(geometry, nextRandom)
  for (const side of [-1, 1]) createVillage(geometry, nextRandom, side)
  const valley = finish()
  scene.add(valley)

  for (const [radius, base, color] of [
    [50, 9, '#a47388'],
    [36, 4.2, '#763f56'],
  ]) {
    for (let index = 0; index < 57; index++) {
      const angle = (index / 57) * Math.PI * 2
      const positionX = Math.sin(angle) * radius,
        positionZ = Math.cos(angle) * radius
      const height = base + nextRandom() * 6 + Math.sin(angle * 7) * 2
      band(color, positionX, height * 0.5 - 1, positionZ, 0.7, 9, height + 2, 1, nextRandom() * 0.35, 6)
    }
  }
  const peaks = finish()
  peaks.material = new Three.MeshLambertMaterial({ vertexColors: true, side: Three.DoubleSide })
  scene.add(peaks)
  return snowCover(valley)
}

function snowCover(mesh) {
  const { color, normal, position } = mesh.geometry.attributes
  const frost = new Three.Color('#c0d8ee')
  const tint = new Three.Color()
  let snowy = false,
    winter
  return (kind) => {
    if (snowy === (kind === 'snow')) return
    snowy = !snowy
    if (!winter) {
      winter = color.clone()
      for (let index = 0; index < color.count; index++) {
        const slope = Math.abs(normal.getY(index))
        const strength = position.getY(index) < 0.03 ? 0.84 : Math.max(0, slope - 0.12)
        tint.fromBufferAttribute(color, index).lerp(frost, strength)
        winter.setXYZ(index, tint.r, tint.g, tint.b)
      }
    }
    mesh.geometry.setAttribute('color', snowy ? winter : color)
  }
}
