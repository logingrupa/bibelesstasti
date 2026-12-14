import * as Three from 'three'
import { batch, outline } from './geometry.js'

const dark = '#241c23',
  brown = '#39252a',
  walnut = '#53352e'
function createSides(ball, wave) {
  for (const side of [-1, 1]) {
    ball(brown, side * 0.103, 0.094, -0.013, 0.051, 0.07, 0.073, 0, 3)
    for (let segmentIndex = 0; segmentIndex < 5; segmentIndex++) {
      const angle = segmentIndex * 0.34,
        positionX = Math.cos(angle) * side,
        positionZ = -Math.sin(angle)
      wave(
        [
          [0.094 * positionX, 0.155, 0.118 * positionZ - 0.028],
          [0.124 * positionX, 0.079, 0.127 * positionZ - 0.05],
          [0.128 * positionX, -0.018, 0.116 * positionZ - 0.058],
          [0.116 * positionX, -0.105 + 0.018 * Math.sin(segmentIndex * 4), 0.1 * positionZ - 0.089],
        ],
        0.036,
        segmentIndex % 2 ? brown : dark,
        walnut,
      )
    }
    wave(
      [
        [side * 0.09, 0.129, 0.054],
        [side * 0.12, 0.089, 0.047],
        [side * 0.13, 0.043, 0.012],
        [side * 0.137, 0.012, -0.083],
      ],
      0.03,
      brown,
      '#756059',
    )
    for (let segmentIndex = 0; segmentIndex < 4; segmentIndex++) {
      wave(
        [
          [side * 0.115, 0.105 - segmentIndex * 0.01, 0.059],
          [side * 0.14, 0.087 - segmentIndex * 0.011, 0.022],
          [side * 0.15, 0.062 - segmentIndex * 0.008, -0.042],
          [side * 0.137, 0.024 - segmentIndex * 0.008, -0.114],
        ],
        0.009,
        segmentIndex % 2 ? '#8f8073' : '#584949',
        '#ae9b87',
      )
    }
    wave(
      [
        [side * 0.124, 0.093, 0.042],
        [side * 0.137, 0.051, 0.035],
        [side * 0.135, -0.025, 0.037],
      ],
      0.012,
      '#423439',
      '#80746b',
    )
  }
}
function createCrown(wave) {
  for (const [positionX, positionY, positionZ, lean, radius] of [
    [-0.122, 0.084, 0.043, 0.012, 0.028],
    [-0.091, 0.118, 0.077, 0.055, 0.036],
    [-0.049, 0.119, 0.099, 0.056, 0.043],
    [0.009, 0.11, 0.11, 0.045, 0.041],
    [0.058, 0.12, 0.099, 0.028, 0.034],
    [0.09, 0.11, 0.075, 0.016, 0.03],
    [0.12, 0.08, 0.049, 0.004, 0.025],
  ]) {
    const crest = 0.195 - 0.068 * (positionX / 0.13) ** 2
    wave(
      [
        [positionX, positionY, positionZ],
        [positionX + lean * 0.57, crest - 0.017, positionZ - 0.017],
        [positionX + lean, crest, -0.023],
        [positionX + lean * 0.76, crest - 0.052, -0.098],
        [positionX * 0.75, 0.057, -0.152],
      ],
      radius,
      positionX < 0 ? brown : dark,
      walnut,
    )
  }
  wave(
    [
      [-0.125, 0.066, 0.059],
      [-0.106, 0.132, 0.075],
      [-0.045, 0.16, 0.098],
      [0.043, 0.18, 0.063],
      [0.084, 0.166, 0.013],
    ],
    0.02,
    brown,
    '#754a37',
  )
  wave(
    [
      [-0.095, 0.114, 0.091],
      [-0.058, 0.14, 0.115],
      [0.006, 0.17, 0.1],
      [0.056, 0.195, 0.034],
    ],
    0.009,
    walnut,
    '#956343',
  )
}
export function hair() {
  const { ball, strip, finish } = batch()
  ball(dark, 0, 0.052, -0.086, 0.146, 0.15, 0.092, 0, 3)
  ball(brown, 0, 0.143, -0.035, 0.134, 0.069, 0.132, 0, 3)
  function wave(points, radius, color, shine) {
    const curve = new Three.CatmullRomCurve3(points.map((point) => new Three.Vector3(...point)))
    const frames = curve.computeFrenetFrames(16, false)
    const rails = []
    for (let index = 0; index <= 10; index++) {
      const angle = (Math.PI * index) / 5
      const line = []
      for (let segmentIndex = 0; segmentIndex <= 16; segmentIndex++) {
        const progress = segmentIndex / 16
        const width = radius * Math.sin(Math.PI * progress) ** 0.52
        const point = curve.getPointAt(progress)
        point.addScaledVector(frames.normals[segmentIndex], width * Math.sin(angle))
        point.addScaledVector(frames.binormals[segmentIndex], width * Math.cos(angle))
        line.push(point.toArray())
      }
      if (index) strip(rails[index - 1], line, index === 4 || index === 9 ? shine : color)
      rails.push(line)
    }
  }
  createSides(ball, wave)
  createCrown(wave)
  return outline(finish())
}
