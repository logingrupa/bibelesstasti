import { batch, randomSequence } from './geometry.js'

export function cloak() {
  const { strip, finish } = batch()
  const nextRandom = randomSequence(718)
  const cuts = Array.from({ length: 53 }, () => nextRandom() * 0.041)
  function point(across, down) {
    const hem = cuts[Math.round(across * 52)] + (across > 0.74 && across < 0.79 ? 0.09 : 0)
    return [
      (across - 0.5) * (0.81 + down * 0.42) + 0.22 * down * down,
      2.066 - down * (1.55 - hem),
      -0.103 - 0.131 * Math.sin(across * Math.PI) - 0.616 * down + 0.054 * Math.sin(across * 29 + down * 1.6),
    ]
  }
  for (let index = 0; index < 52; index++) {
    const leftEdge = [],
      rightEdge = []
    for (let segmentIndex = 0; segmentIndex <= 32; segmentIndex++) {
      leftEdge.push(point(index / 52, segmentIndex / 32))
      rightEdge.push(point((index + 1) / 52, segmentIndex / 32))
    }
    const edge = index === 1 || index === 50
    const dye = ['#143c3f', '#164844', '#1a544b', '#1a534c'][Math.floor(index / 3) % 4]
    strip(leftEdge.slice(0, 30), rightEdge.slice(0, 30), edge ? '#bd8349' : dye)
    strip(leftEdge.slice(29, 31), rightEdge.slice(29, 31), index % 7 ? '#bf8d54' : '#775634')
    strip(leftEdge.slice(30), rightEdge.slice(30), dye)
  }
  const mesh = finish()
  const positions = mesh.geometry.attributes.position
  const rest = positions.array.slice()
  mesh.frustumCulled = false
  let lastTime, lastBlend
  function move(seconds, blend) {
    if (lastTime === seconds && lastBlend === blend) return
    lastBlend = blend
    lastTime = seconds
    for (let index = 0; index < positions.count; index++) {
      const positionX = rest[index * 3],
        positionY = rest[index * 3 + 1],
        positionZ = rest[index * 3 + 2],
        fraction = (2.07 - positionY) * 0.57
      positions.setXYZ(
        index,
        positionX + fraction * fraction * (0.17 + 0.18 * Math.sin(seconds * 1.7 + positionY)),
        positionY +
          fraction * 0.036 * Math.sin(positionX * 5 - seconds * 2) +
          0.32 * fraction * fraction * blend,
        positionZ -
          0.23 * fraction * fraction * blend +
          fraction * 0.068 * Math.sin(14 * positionX + positionY * 4 - seconds * 3),
      )
    }
    positions.needsUpdate = true
    mesh.geometry.computeVertexNormals()
  }
  return { mesh, move }
}
