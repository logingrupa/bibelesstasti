import * as Three from 'three'
import { batch, outline } from './geometry.js'
import { paintFace, paintEyes } from './portrait.js'

const profile = [
  [0, 0, -36, -36],
  [15, 95, 48, -127],
  [54, 158, 109, -187],
  [111, 196, 149, -211],
  [162, 205, 163, -214],
  [200, 204, 170, -210],
  [235, 202, 163, -203],
  [269, 208, 169, -191],
  [305, 203, 170, -168],
  [346, 193, 172, -129],
  [385, 187, 178, -82],
  [418, 180, 180, -39],
  [448, 156, 182, -2],
  [477, 118, 180, 39],
  [501, 78, 166, 75],
  [512, 0, 124, 124],
]

function ring(row) {
  const rowIndex = Math.floor(row),
    fraction = row - rowIndex
  return profile[rowIndex].map((currentValue, columnIndex) => {
    const previousValue = profile[Math.max(0, rowIndex - 1)][columnIndex],
      nextValue = profile[rowIndex + 1][columnIndex],
      followingValue = profile[Math.min(rowIndex + 2, profile.length - 1)][columnIndex]
    return (
      currentValue +
      0.5 *
        fraction *
        (nextValue -
          previousValue +
          fraction *
            (2 * previousValue -
              5 * currentValue +
              4 * nextValue -
              followingValue +
              fraction * (3 * (currentValue - nextValue) + followingValue - previousValue)))
    )
  })
}

function sculpt() {
  const points = [0, 0.19456, -0.02484],
    textureCoordinates = [0.5, 1],
    index = []
  const columns = 88,
    rows = (profile.length - 1) * 5 - 1
  function addRow(rowIndex) {
    const [verticalPosition, faceWidth, front, back] = ring((rowIndex + 1) / 5)
    for (let columnIndex = 0; columnIndex <= columns; columnIndex++) {
      const angle = Math.PI * ((2 * columnIndex) / columns - 1)
      const positionX = faceWidth * Math.sin(angle),
        cosine = Math.cos(angle)
      const bump = (centerX, positionY, width, height) =>
        Math.exp(
          -(((Math.abs(positionX) - centerX) / width) ** 2 + ((verticalPosition - positionY) / height) ** 2),
        )
      const nose = 35 * bump(0, 278, 30, 66) + 33 * bump(0, 306, 35, 26) + 16 * bump(34, 315, 17, 14)
      const relief =
        nose +
        12 * bump(110, 274, 64, 35) +
        12 * bump(77, 202, 71, 20) -
        9 * bump(83, 234, 50, 24) +
        8 * bump(0, 361, 85, 33) +
        8 * bump(0, 450, 86, 40)
      const positionZ =
        (front + back) * 0.5 +
        (front - back) * 0.5 * cosine +
        Math.max(0, cosine) ** 2 * (relief + 36 * (1 - cosine))
      const absoluteAngle = Math.abs(angle)
      const offset =
        absoluteAngle < 0.7
          ? 196 * absoluteAngle
          : Math.min(255, 137.2 + (absoluteAngle - 0.7) * (169 - 49 * (absoluteAngle - 0.7)))
      points.push(positionX * 0.00069, (256 - verticalPosition) * 0.00076, positionZ * 0.00069)
      textureCoordinates.push(0.5 + (Math.sign(angle) * offset) / 512, 1 - verticalPosition / 512)
      if (!columnIndex) continue
      const vertexIndex = points.length / 3 - 1,
        previousVertex = vertexIndex - columns - 1
      if (rowIndex)
        index.push(
          previousVertex - 1,
          vertexIndex - 1,
          previousVertex,
          previousVertex,
          vertexIndex - 1,
          vertexIndex,
        )
      else index.push(0, vertexIndex - 1, vertexIndex)
      if (rowIndex === rows - 1) index.push(vertexIndex - 1, 1 + rows * (columns + 1), vertexIndex)
    }
  }
  for (let rowIndex = 0; rowIndex < rows; rowIndex++) addRow(rowIndex)
  points.push(0, -0.19456, 0.08556)
  textureCoordinates.push(0.5, 0)
  const shape = new Three.BufferGeometry()
  shape.setAttribute('position', new Three.Float32BufferAttribute(points, 3))
  shape.setAttribute('uv', new Three.Float32BufferAttribute(textureCoordinates, 2))
  shape.setIndex(index)
  shape.computeVertexNormals()
  const normal = shape.attributes.normal
  for (let vertexIndex = 1; vertexIndex < normal.count - 1; vertexIndex += columns + 1) {
    const vertexNormal = new Three.Vector3().fromBufferAttribute(normal, vertexIndex)
    vertexNormal.add(new Three.Vector3().fromBufferAttribute(normal, vertexIndex + columns)).normalize()
    normal.setXYZ(vertexIndex, vertexNormal.x, vertexNormal.y, vertexNormal.z)
    normal.setXYZ(vertexIndex + columns, vertexNormal.x, vertexNormal.y, vertexNormal.z)
  }
  return shape
}

export function face() {
  const skin = document.createElement('canvas')
  skin.width = skin.height = 512
  paintFace(skin.getContext('2d'))
  const frames = [0, 0.5, 1].map((blink) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    const context = canvas.getContext('2d')
    context.drawImage(skin, 0, 0)
    paintEyes(context, blink)
    const texture = new Three.CanvasTexture(canvas)
    texture.colorSpace = Three.SRGBColorSpace
    return texture
  })
  const material = new Three.MeshToonMaterial({ map: frames[0] })
  const head = outline(new Three.Mesh(sculpt(), material))
  const { ball, finish } = batch()
  for (const side of [-1, 1]) {
    ball('#bf6541', side * 0.14, -0.011, -0.018, 0.025, 0.048, 0.019, side * -0.17, 2)
    ball('#702e25', side * 0.149, -0.009, -0.008, 0.014, 0.032, 0.01, side * -0.17, 2)
    ball('#d78656', side * 0.146, -0.023, 0, 0.008, 0.017, 0.007, side * 0.14)
  }
  head.add(outline(finish()))
  return {
    head,
    expression(fraction) {
      material.map = frames[Math.round(2 * Math.max(0, 1 - Math.abs((fraction % 5.8) - 3.1) / 0.108))]
    },
  }
}
