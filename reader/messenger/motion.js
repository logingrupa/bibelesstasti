import { mat4, vec3 } from 'wgpu-matrix'
import { easeBetween } from '../world/timing.js'
export const duration = 10
export const voiceStart = 3.1
const curls = [
  [0.59, 0.388, 0.792],
  [0.79, 0.568, 0.95],
  [0.848, 0.422, 0.87],
  [0.602, 0.321, 0.61],
  [-0.127, -0.367, -1.199],
]
const pivotTurn = (base, center, rotation) => {
  const joint = mat4.translate(base, center)
  return mat4.translate(mat4.multiply(joint, rotation), vec3.negate(center))
}
function gripPose(bones, pivots, amount, angle) {
  const rotation = mat4.rotateX(mat4.rotateY(mat4.rotationZ(-0.033), 0.4792), -1.11182)
  bones[5] = pivotTurn(bones[4], pivots[0], mat4.multiply(mat4.rotationX(-angle), rotation))
  curls.forEach((finger, index) => {
    const thumb = index === 4
    const axis = thumb ? [0.932, 0.334, -0.141] : [0.4611, 0.7955, -0.3931]
    const progress = thumb ? 0.97 + 0.03 * amount : amount
    let previous = bones[5]
    finger.forEach((limit, part) => {
      const offset = index * 3 + part
      previous = pivotTurn(previous, pivots[offset + 1], mat4.axisRotation(axis, limit * progress))
      bones[6 + offset] = previous
    })
  })
  const grip = mat4.translate(bones[5], [0.220177, -0.206011, 0.849627])
  bones[21] = mat4.multiply(grip, mat4.transpose(rotation))
}
function articulation(sound, previous) {
  if (sound === 'ː') return previous
  if ('æa'.includes(sound)) return [0.98, 17]
  if (sound === 'u') return [0.56, 9]
  if (sound === 'i') return [0.33, 20]
  if (sound === 'e') return [0.64, 18]
  if ('ʃʒ'.includes(sound)) return [0.32, 12]
  if ('sz'.includes(sound)) return [0.19, 17]
  if (' ^$.mb'.includes(sound)) return [0, 18]
  return [0.27, 16]
}
export function visemes(cues) {
  const keys = []
  let shape = [0, 18]
  for (const [stamp, sound] of cues) {
    if ('ˈˌ'.includes(sound)) continue
    shape = articulation(sound, shape)
    keys.push([stamp / 1000 + voiceStart, ...shape])
  }
  return (time) => {
    const next = keys.findIndex((key) => key[0] > time)
    if (next <= 0) return [0, 18]
    const [end, open, width] = keys[next],
      [start, closed, narrow] = keys[next - 1]
    const fade = easeBetween(time, Math.max(start, end - 0.075), end)
    return [closed + (open - closed) * fade, narrow + (width - narrow) * fade]
  }
}
function gesture(index, time) {
  const attention = easeBetween(time, 0.35 + index * 0.13, 2.7)
  const bow = easeBetween(time, 6.45 + index * 0.14, 8.52 + index * 0.14)
  const speak = easeBetween(time, 2, 3.8) * (1 - easeBetween(time, 6.1, 8))
  const breath = Math.sin(time * 2.7 + index * 1.6)
  const bend = 0.015 * breath + [0.022 * speak, 0.19 * bow, 0.14 * bow, 0.06 * bow, -0.04 * attention][index]
  const nod =
    0.024 * Math.sin(4.5 * time + index) +
    [0.075 * Math.sin(time * 3) * speak, 0.13 * bow, 0.1 * bow, 0.065 * bow, -0.31 * attention][index]
  const turn = [0.17 * Math.sin((time - 3) * 1.13), 0.35, 0.27, -0.32, -0.54][index] * attention
  return { bend, nod, turn, speak, breath }
}
function springs(index) {
  const rows = []
  let robe = 0,
    hair = 0,
    speed = 0,
    flutter = 0,
    prior = gesture(index, 0)
  for (let frame = 0; frame <= duration * 60; frame++) {
    const time = frame / 60,
      pose = gesture(index, time)
    const wind = Math.sin(3.2 * time + index) + 0.52 * Math.cos(6.6 * time - index)
    speed += (0.53 * wind - 34 * robe - 5 * speed) / 60 - 0.58 * (pose.bend - prior.bend)
    flutter += (0.24 * wind - 81 * hair - 8 * flutter) / 60 - 0.28 * (pose.turn - prior.turn)
    robe += speed / 60
    hair += flutter / 60
    rows.push([robe, hair])
    prior = pose
  }
  return rows
}
export function createPose(actor, index) {
  const cloth = springs(index)
  const palette = new Float32Array(25 * 16)
  const bones = Array(25)
  const child = actor.role === 'child'
  return (time, reduced) => {
    const { bend, nod, turn, speak, breath } = gesture(index, time)
    const root = actor.root
    bones[0] = root
    bones[1] = pivotTurn(root, [0, 0, 0.98], mat4.rotationX(bend))
    const neck = mat4.multiply(bones[1], actor.head)
    bones[24] = neck
    bones[2] = pivotTurn(neck, [0, 0.04, -0.074], mat4.rotateX(mat4.rotationZ(turn), nod))
    const holding = !!actor.pivots
    const lift = holding ? -0.18 - 0.07 * easeBetween(time, 2.15, 2.65) : -0.045 * breath - 0.17 * speak
    const elbow = holding ? -0.89 : -0.06 - 0.065 * breath - 0.45 * speak
    const level = child ? -0.088 : 0
    for (const side of [-1, 1]) {
      const start = side === 1 ? 3 : 22
      const upper = side === 1 ? lift : -0.035 * breath - 0.085 * speak
      bones[start] = pivotTurn(bones[1], [side * 0.16, 0, 1.355 + level], mat4.rotationX(upper))
      bones[start + 1] = pivotTurn(
        bones[start],
        [side * (child ? 0.22 : 0.249), holding ? -0.03 : -0.014, 1.11 + level],
        mat4.rotationX(side === 1 ? elbow : -0.04 - 0.04 * breath - 0.095 * speak),
      )
    }
    if (holding) gripPose(bones, actor.pivots, easeBetween(time, 1.55, 2.22), lift + elbow + bend)
    bones.forEach((bone, slot) => palette.set(bone, slot * 16))
    const blink = Math.max(
      ...[1.13, 4.62, 7.88].map(
        (beat) => 1 - easeBetween(Math.abs(time - beat - 0.31 * index), 0.014, 0.115),
      ),
    )
    const movement = reduced ? [0, 0] : cloth[Math.round(time * 60)]
    return {
      palette,
      expression: [blink, 0.45 + 0.45 * Math.sin(time * 2.6 + index), ...movement],
      center: vec3.transformMat4([0, 0.045, 0.02], bones[2]),
    }
  }
}
