import { batch, outline } from './geometry.js'
import { stride } from './walk.js'

export const hide = '#4f2c26',
  brass = '#c3894a',
  iron = '#2c2932',
  skin = '#975032'
const hipY = 1.17,
  ankleY = 0.106,
  length = 0.55

function leg(root, side) {
  const { ball, band, finish } = batch()
  band('#382835', 0, -0.268, 0, 0.151, 0.101, 0.58, 0.96)
  ball(iron, 0, -length, 0, 0.117, 0.121, 0.121)
  const hip = outline(finish())
  root.add(hip)
  band(hide, 0, -0.292, 0, 0.113, 0.079, 0.55, 1.08)
  for (let index = 0; index < 4; index++)
    band(
      index === 3 ? brass : '#8c5734',
      0,
      -0.468 + index * 0.127,
      0,
      0.089 + index * 0.009,
      0.091 + index * 0.009,
      0.04,
      1.05,
      0.072 * side,
    )
  band(iron, 0, -0.025, 0, 0.116, 0.121, 0.071, 1.04)
  const knee = outline(finish())
  knee.position.y = -length
  hip.add(knee)
  ball(iron, 0, -0.044, 0.053, 0.114, 0.061, 0.205, 0, 2)
  ball('#6f3b2b', 0, 0.007, 0.048, 0.106, 0.08, 0.189, 0, 2)
  const ankle = outline(finish())
  ankle.position.y = -length
  knee.add(ankle)
  return (phase, blend, verticalBob) => {
    const progress = Math.max(0, phase * 2 - 1)
    const forward = phase < 0.5 ? 0.25 - phase : 0.5 * progress * progress * (3 - 2 * progress) - 0.25
    const positionZ = forward * stride * blend + 0.062 * side * (1 - blend)
    const lift = 0.157 * Math.sin(progress * Math.PI) ** 2 * blend
    hip.position.set(0.184 * side, hipY + verticalBob + 0.03 * (1 - blend), 0)
    const drop = hip.position.y - ankleY - lift
    const reach = Math.min(0.99999, Math.max(0.00001, Math.hypot(drop, positionZ) / (2 * length)))
    const bend = Math.acos(reach)
    hip.rotation.x = -Math.atan2(positionZ, drop) - bend
    knee.rotation.x = 2 * bend
    ankle.rotation.x = -hip.rotation.x - knee.rotation.x + lift * 1.6
  }
}

function arm(upper, side) {
  const { ball, band, finish } = batch()
  const positionX = 0.407 * side,
    positionY = 1.97
  ball(skin, 0.434 * side, 1.796, 0, 0.129, 0.232, 0.13, 0.14 * side, 2)
  ball(skin, 0.47 * side, 1.594, 0, 0.1, 0.106, 0.106)
  ball(iron, 0.362 * side, 1.974, -0.008, 0.202, 0.16, 0.182, 0.02 * side, 2)
  for (let segmentIndex = 0; segmentIndex < 3; segmentIndex++) {
    const radius = 0.18 - segmentIndex * 0.016
    band(
      segmentIndex % 2 ? '#77412b' : '#905530',
      side * (0.401 + segmentIndex * 0.017),
      1.959 - segmentIndex * 0.077,
      0,
      radius - 0.019,
      radius,
      0.084,
      1.09,
      side * 0.21,
    )
    band(
      brass,
      side * (0.407 + segmentIndex * 0.017),
      1.922 - segmentIndex * 0.077,
      0,
      radius,
      radius + 0.005,
      0.015,
      1.09,
      side * 0.21,
    )
  }
  const shoulder = finish()
  shoulder.geometry.translate(-positionX, -positionY, 0)
  shoulder.position.set(positionX, positionY, 0)
  upper.add(outline(shoulder))
  ball(skin, 0.472 * side, 1.446, 0.055, 0.101, 0.223, 0.118, 0.04 * side, 2)
  band(hide, 0.482 * side, 1.36, 0.097, 0.113, 0.079, 0.246, 1, 0.045 * side)
  for (const index of [0, 1, 2])
    band(
      index === 1 ? '#935331' : brass,
      0.482 * side,
      1.244 + index * 0.109,
      0.099,
      0.085 + 0.017 * index,
      0.087 + 0.016 * index,
      0.028,
      1,
      0.02 * side,
    )
  ball(skin, 0.487 * side, 1.143, 0.108, 0.079, 0.114, 0.087, 0.07 * side, 2)
  for (let segmentIndex = 0; segmentIndex < 4; segmentIndex++)
    ball('#995132', 0.457 * side, 1.098, 0.159 - 0.039 * segmentIndex, 0.049, 0.058, 0.024, 0.1 * side)
  ball('#bb6942', 0.431 * side, 1.166, 0.16, 0.037, 0.061, 0.031, 0.42 * side)
  const elbow = finish()
  elbow.geometry.translate(-0.47 * side, -1.594, 0)
  elbow.position.set(0.47 * side - positionX, 1.594 - positionY, 0)
  shoulder.add(outline(elbow))
  return (swing, blend) => {
    shoulder.rotation.x = 0.33 * swing + 0.035 * blend
    elbow.rotation.x = -0.14 * blend + 0.09 * swing
  }
}

export function limbs(root, upper) {
  const sides = [-1, 1].map((side) => ({ side, step: leg(root, side), swing: arm(upper, side) }))
  return ({ phase, blend }) => {
    const angle = phase * 2 * Math.PI
    const verticalBob = (0.046 * Math.sin(angle) ** 2 - 0.036) * blend
    upper.position.y = verticalBob
    upper.rotation.y = 0.085 * Math.cos(angle) * blend
    upper.rotation.z = 0.022 * Math.sin(angle) * blend
    for (const { side, step, swing } of sides) {
      step((phase + (side < 0 ? 0.5 : 0)) % 1, blend, verticalBob)
      swing(side * Math.cos(angle) * blend, blend)
    }
  }
}
