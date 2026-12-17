import { ground, joint, shadow } from './geometry.js'
import { actor } from './actors.js'
import { plantedLeg, walkingStep, walkingHips, walkingPhase, walkingStride } from './crossing.js'
import { rimRadius, floorLevel } from './hollow.js'
import { capeSwing } from './cloth.js'
import { easeBetween, actionDuration } from './timing.js'
import { createRandom, clamp } from '../engine/drawing.js'

const release = 0.43
const duration = actionDuration('snare')
const restingHips = floorLevel + 0.25
const leafColors = [0x78823d, 0xb7a547, 0x59723c, 0xcf8730, 0x8e983e, 0xd7b655]

function loop(mesh, amount) {
  const radius = 0.9 - 0.1 * amount
  const center = [0, 0.055, 0]
  for (let index = 0; index < 48; index++) {
    const frame = joint(ground, center, 0, (index * Math.PI) / 24)
    mesh.shape(frame, [0, 0, radius], [radius * 0.15, 0.077, 0.082], 0x563027, 7)
    mesh.shape(frame, [0, 0.027, radius], [radius * 0.145, 0.047, 0.061], index % 2 ? 0xf9c071 : 0xc87c3a, 6)
  }
  const knot = joint(ground, [radius, 0.07, 0])
  for (let turn = 0; turn < 3; turn++)
    mesh.oval(knot, [turn * 0.04, 0.009, 0], [0.038, 0.077, 0.082], turn % 2 ? 0x935026 : 0xf5af52, 8)
}

function leaf(mesh, angle, distance, size, height, twist, tint) {
  const east = Math.cos(angle) * distance,
    depth = Math.sin(angle) * distance
  const along = Math.cos(twist) * size,
    across = Math.sin(twist) * size
  const base = [east - along, height, depth - across]
  const tip = [east + along, height + 0.018, depth + across]
  const ridge = [east, height + 0.04, depth]
  for (const sign of [-1, 1]) {
    const edge = [east + sign * across * 0.56, height + 0.009, depth - sign * along * 0.56]
    mesh.quad(base, edge, tip, ridge, sign === 1 ? tint : tint - 0x181004)
  }
}
function cover(mesh, progress) {
  const random = createRandom(874)
  const fall = easeBetween(progress, release, release + 0.09)
  for (let index = 0; index < 32; index++) {
    const angle = (index * Math.PI) / 16
    const point = (turn) => [
      Math.cos(turn) * rimRadius,
      0.015 + fall * floorLevel,
      Math.sin(turn) * rimRadius,
    ]
    mesh.triangle([0, 0.022 + floorLevel * fall, 0], point(angle + Math.PI / 16), point(angle), 0x72692c)
  }
  for (let index = 0; index < 176; index++) {
    const distance = Math.sqrt(random()) * 0.705
    const angle = index * 2.4
    const seconds = Math.max(0, (progress - release) * duration - random() * 0.21)
    const rise = random() * 2.2
    const drift = Math.min(1, seconds * 1.25)
    const level = 0.024 + 0.046 * random() + rise * seconds - 4.905 * seconds ** 2
    const height = Math.max(floorLevel + 0.02, level)
    const twist = random() * Math.PI + drift * 4
    const size = 0.092 + random() * 0.086
    leaf(
      mesh,
      angle + 0.34 * drift,
      distance * (1 - 0.28 * drift),
      size,
      height,
      twist,
      leafColors[index % leafColors.length],
    )
  }
}
function seatedLeg(phase, standing, sit, sign) {
  const walking = plantedLeg(() => 0, { 12: 0, 13: standing, 14: 0 }, 1, phase, sign)
  return {
    thigh: walking.thigh * (1 - sit) - 2.34 * sit,
    knee: walking.knee * (1 - sit) + 2.19 * sit,
    ankle: walking.ankle * (1 - sit) + 0.15 * sit,
  }
}
function advance(person, progress) {
  return (-person.depth - 0.18) * clamp(progress / release)
}
function travelerHips(
  person,
  progress,
  standing = walkingHips(walkingStride(walkingPhase(advance(person, progress), 1))),
) {
  const drop = clamp((progress - release) / 0.132)
  const settle = Math.sin(Math.PI * clamp((progress - 0.562) / 0.085))
  return standing + (restingHips - standing) * drop ** 2 + 0.046 * settle
}
function travelerPose(person, progress) {
  const travel = (phase) => advance(person, phase) + 0.18 * easeBetween(phase, release, 0.54)
  const { phase, stride } = walkingStep(advance(person, progress), 1)
  const standing = walkingHips(stride)
  const sit = easeBetween(progress, release, 0.565)
  const surprise = easeBetween(progress, 0.395, 0.5) * (1 - easeBetween(progress, 0.57, 0.72))
  const sadness = easeBetween(progress, 0.59, 0.78)
  return {
    travel: travel(progress),
    seated: sit,
    floor: floorLevel,
    swing: capeSwing(progress, duration, travel, (phase) => travelerHips(person, phase)),
    stride: stride * (1 - sit),
    bend: sit,
    turn: 0,
    reach: 0,
    hips: travelerHips(person, progress, standing),
    lean: 0.065 * (1 - sit) - 0.105 * surprise,
    pitch: 0.11 - 0.5 * surprise - 0.68 * sadness + 0.04 * Math.sin(sadness * Math.PI * 2),
    arm: (sign) => -0.14 - 1.92 * surprise - 0.54 * sit - sign * stride * (1 - sit),
    elbow: -0.28 - 0.55 * sit,
    leg: (sign) => seatedLeg(phase, standing, sit, sign),
    sadness,
  }
}
export function illustrateFall(mesh, person, progress) {
  if (progress === 0)
    mesh.targets.push({ center: [0, 0.055, 0], radius: 0.95, knot: [0.96, 0, 0.09], flat: true, index: -1 })
  loop(mesh, easeBetween(progress, release, 0.54))
  cover(mesh, progress)
  const scripted = travelerPose(person, progress)
  const depth = person.depth + scripted.travel
  const size = clamp((-depth - rimRadius) * 2)
  if (size > 0) shadow(mesh, joint(ground, [0, 0, depth]), size)
  actor(mesh, person, progress, { scripted })
}
