import * as Three from 'three'
import { batch, outline } from './geometry.js'
import { limbs, hide, brass, iron, skin } from './limbs.js'
import { hair } from './hair.js'
import { face } from './face.js'
import { collar } from './collar.js'
import { cloak } from './cloak.js'

function brooch() {
  const { ball, add, finish } = batch()
  const bronze = '#94512e',
    gold = '#ffcc75'
  ball(bronze, 0, 0, 0, 0.118, 0.118, 0.022, 0, 3)
  ball('#43282a', 0, 0, 0.009, 0.101, 0.101, 0.02, 0, 3)
  for (const radius of [0.11, 0.051]) {
    add(new Three.TorusGeometry(radius, 0.008, 6, 36), gold, 0, 0, 0.019)
  }
  for (let index = 0; index < 12; index++) {
    const angle = (index * Math.PI) / 6
    ball(
      index % 3 ? '#d19045' : gold,
      -0.073 * Math.sin(angle),
      0.073 * Math.cos(angle),
      0.027,
      0.013,
      0.028,
      0.008,
      angle,
      0,
    )
    ball(bronze, -0.105 * Math.sin(angle), 0.105 * Math.cos(angle), 0.028, 0.005, 0.005, 0.004, 0, 0)
  }
  ball('#117067', 0, 0, 0.03, 0.044, 0.044, 0.023)
  ball('#97ebc5', -0.012, 0.012, 0.051, 0.011, 0.008, 0.003)
  for (let segmentIndex = 0; segmentIndex < 8; segmentIndex++) {
    const angle = 0.58 * segmentIndex + 0.31
    ball('#ffe3a2', 0.116 * Math.sin(angle), 0.106 * Math.cos(angle), 0.024, 0.012, 0.002, 0.001, angle, 0)
  }
  const pin = finish()
  pin.scale.setScalar(0.81)
  pin.position.set(-0.206, 2.035, 0.242)
  pin.rotation.y = -0.28
  return pin
}

function clothing() {
  const { ball, band, strip, finish } = batch()
  band(iron, 0, 1.164, 0, 0.276, 0.333, 0.569, 0.68)
  band('#703d2d', 0, 0.923, 0, 0.33, 0.346, 0.085, 0.69)
  band(brass, 0, 0.906, 0, 0.347, 0.35, 0.017, 0.69)
  band('#562f28', 0, 1.732, 0, 0.395, 0.24, 0.63, 0.61)
  for (let rowIndex = 0; rowIndex < 7; rowIndex++) {
    const width = 0.271 + rowIndex * 0.016
    for (let index = -5; index <= 5; index++) {
      const angle = index * 0.243 + (rowIndex % 2) * 0.108
      ball(
        (rowIndex + index) % 3 ? '#98572d' : '#ac6937',
        width * Math.sin(angle),
        1.529 + 0.07 * rowIndex,
        0.63 * width * Math.cos(angle),
        0.051,
        0.061,
        0.022,
        0,
        0,
      )
    }
  }
  band(hide, 0, 1.416, 0, 0.285, 0.287, 0.15, 0.78)
  for (const positionY of [1.35, 1.483]) band(brass, 0, positionY, 0, 0.29, 0.29, 0.009, 0.78)
  for (let segmentIndex = -4; segmentIndex <= 4; segmentIndex++)
    ball(
      brass,
      0.288 * Math.sin(segmentIndex * 0.31),
      1.42,
      0.23 * Math.cos(segmentIndex * 0.31),
      0.012,
      0.013,
      0.011,
    )
  ball(brass, 0, 1.42, 0.226, 0.083, 0.061, 0.023)
  ball(iron, 0, 1.42, 0.238, 0.052, 0.04, 0.019)
  const left = [],
    right = []
  for (let index = 0; index <= 18; index++) {
    const progress = index / 18,
      positionX = 0.288 - progress * 0.53,
      positionY = 1.958 - 0.48 * progress,
      positionZ = 0.168 + 0.12 * Math.sin(Math.PI * progress)
    left.push([positionX - 0.056, positionY + 0.038, positionZ])
    right.push([positionX + 0.056, positionY - 0.038, positionZ])
  }
  strip(left, right, hide)
  strip(
    left,
    left.map(([positionX, positionY, positionZ]) => [
      positionX + 0.009,
      positionY - 0.006,
      positionZ + 0.002,
    ]),
    brass,
  )
  band(skin, 0, 2.164, -0.016, 0.098, 0.147, 0.263, 0.94)
  ball('#0c3535', 0, 2.022, -0.048, 0.447, 0.113, 0.225, -0.033, 2)
  band('#703723', 0, 2.219, -0.015, 0.104, 0.11, 0.082, 0.97)
  return outline(finish())
}

export function character(scene) {
  const { head, expression } = face()
  const robe = cloak()
  const root = new Three.Group(),
    upper = new Three.Group()
  const disc = new Three.CircleGeometry(1, 32)
  const tint = new Three.Float32BufferAttribute(new Float32Array(disc.attributes.position.count * 4), 4)
  tint.setXYZW(0, 1, 1, 1, 0.65)
  disc.setAttribute('color', tint)
  const shadow = new Three.Mesh(
    disc,
    new Three.MeshBasicMaterial({
      color: 0x23162a,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.set(0.72, 0.74, 1)
  shadow.position.set(0.045, 0.009, -0.07)
  upper.add(clothing(), collar(), brooch(), robe.mesh, head)
  head.add(hair())
  root.add(upper, shadow)
  const stride = limbs(root, upper)
  scene.add(root)
  return (seconds, actor) => {
    root.position.set(actor.x, 0, actor.z)
    root.rotation.y = actor.yaw
    stride(actor)
    const breath = Math.sin(seconds * 1.72)
    upper.scale.y = 1 + 0.002 * breath
    head.rotation.y = (0.087 * Math.sin(0.63 * seconds) - 0.035) * (1 - actor.blend) - upper.rotation.y * 0.7
    head.rotation.x = 0.021 * Math.cos(seconds * 0.8) - 0.024
    head.rotation.z = 0.017 * Math.sin(0.56 * seconds) - upper.rotation.z
    head.position.set(0, 2.379 + 0.004 * breath, 0.043)
    expression(seconds)
    robe.move(seconds, actor.blend)
  }
}
