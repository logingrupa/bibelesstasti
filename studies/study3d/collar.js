import { batch } from './geometry.js'

export function collar() {
  const { strip, ball, finish } = batch()
  function surface(angle, progress) {
    const positionX = Math.sin(angle),
      positionZ = Math.cos(angle)
    const fold =
      0.018 * Math.sin(10 * progress + 1.6 * positionX) + 0.011 * Math.sin(25 * progress - 2 * positionX)
    return [
      (0.177 + 0.285 * progress + fold) * positionX,
      2.184 -
        progress * (0.182 + 0.078 * positionZ) +
        0.045 * positionX +
        0.023 * Math.sin(3 * angle + progress * 3),
      (0.162 + 0.116 * progress + fold) * positionZ,
    ]
  }
  const tones = [
    '#0f3934',
    '#245d51',
    '#276654',
    '#174438',
    '#173733',
    '#22564b',
    '#386f59',
    '#225346',
    '#103937',
    '#286351',
    '#326957',
    '#154338',
    '#0e352e',
    '#1c564a',
    '#31604d',
    '#ae8146',
    '#daa459',
    '#143d38',
  ]
  for (let index = 0; index < tones.length; index++) {
    const upperEdge = [],
      lowerEdge = []
    for (let segmentIndex = 0; segmentIndex <= 60; segmentIndex++) {
      const angle = (Math.PI * segmentIndex) / 30
      upperEdge.push(surface(angle, index / tones.length))
      lowerEdge.push(surface(angle, (index + 1) / tones.length))
    }
    strip(upperEdge, lowerEdge, tones[index])
  }
  const seam = []
  for (let segmentIndex = 0; segmentIndex < 12; segmentIndex++) {
    const angle = 0.43 + segmentIndex * 0.016
    const progress = 0.37 + segmentIndex * 0.037
    const [positionX, positionY, positionZ] = surface(angle, progress)
    seam.push([positionX, positionY, positionZ + 0.004])
    if (segmentIndex % 2 === 0)
      ball('#dba860', positionX, positionY, positionZ + 0.009, 0.003, 0.014, 0.003, -0.6, 0)
  }
  strip(
    seam,
    seam.map(([positionX, positionY, positionZ]) => [positionX, positionY - 0.009, positionZ]),
    '#13242a',
  )
  return finish()
}
