import * as Three from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const ramp = new Three.DataTexture(new Uint8Array([19, 22, 55, 90, 201, 255]), 6, 1, Three.RedFormat)
ramp.minFilter = ramp.magFilter = Three.NearestFilter
ramp.needsUpdate = true
const toon = new Three.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, side: Three.DoubleSide })
const ink = new Three.ShaderMaterial({
  side: Three.BackSide,
  vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.004,1.);}',
  fragmentShader: 'void main(){gl_FragColor=vec4(.115,.065,.139,1.);}',
})

export function outline(mesh) {
  mesh.add(new Three.Mesh(mesh.geometry, ink))
  return mesh
}

export { createRandom as randomSequence } from '../../reader/engine/drawing.js'

export function batch() {
  const parts = []
  function add(geometry, color, positionX = 0, positionY = 0, positionZ = 0, tilt = 0) {
    const bufferGeometry = geometry.index ? geometry.toNonIndexed() : geometry
    bufferGeometry.deleteAttribute('uv')
    bufferGeometry.rotateZ(tilt)
    bufferGeometry.translate(positionX, positionY, positionZ)
    const vertexColor = new Three.Color(color)
    const colors = new Three.BufferAttribute(
      new Float32Array(bufferGeometry.attributes.position.count * 3),
      3,
    )
    for (let index = 0; index < colors.count; index++)
      colors.setXYZ(index, vertexColor.r, vertexColor.g, vertexColor.b)
    bufferGeometry.setAttribute('color', colors)
    parts.push(bufferGeometry)
  }
  function ball(color, positionX, positionY, positionZ, width, height, length, tilt = 0, detail = 1) {
    add(
      new Three.IcosahedronGeometry(1, detail).scale(width, height, length),
      color,
      positionX,
      positionY,
      positionZ,
      tilt,
    )
  }
  function band(
    color,
    positionX,
    positionY,
    positionZ,
    top,
    bottom,
    height,
    depth = 1,
    tilt = 0,
    sides = 16,
  ) {
    add(
      new Three.CylinderGeometry(top, bottom, height, sides).scale(1, 1, depth),
      color,
      positionX,
      positionY,
      positionZ,
      tilt,
    )
  }
  function strip(leftEdge, rightEdge, color) {
    add(makeStrip(leftEdge, rightEdge), color)
  }
  function finish() {
    const mesh = new Three.Mesh(mergeGeometries(parts), toon)
    parts.length = 0
    return mesh
  }
  return { add, ball, band, strip, finish }
}
function makeStrip(leftEdge, rightEdge) {
  const positions = []
  for (let index = 0; index < leftEdge.length - 1; index++)
    positions.push(
      ...leftEdge[index],
      ...rightEdge[index],
      ...rightEdge[index + 1],
      ...leftEdge[index],
      ...rightEdge[index + 1],
      ...leftEdge[index + 1],
    )
  const bufferGeometry = new Three.BufferGeometry()
  bufferGeometry.setAttribute('position', new Three.Float32BufferAttribute(positions, 3))
  bufferGeometry.computeVertexNormals()
  return bufferGeometry
}
