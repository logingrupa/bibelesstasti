import { vec3 } from 'wgpu-matrix'
import { ground, joint } from './geometry.js'
import { waveField } from './waves.js'
import { actionDuration } from './timing.js'
import { waterLevel } from './dimensions.js'

export const bankWest = -22.9
export const olivePosition = [-5, -26]
export const landing = [-7, waterLevel, -20.4]
export function stonePosition(height) {
  return [1.1, height(1.1, -21.4) + 0.14, -21.4]
}
function birds(mesh, origin, time) {
  for (let index = 0; index < 7; index++) {
    const age = Math.max(0, time - index * 0.092)
    const spread = Math.sin(index * 23.4)
    const size = Math.min(0.94, (3.5 - time) * 3, age * 9)
    const body = joint(
      ground,
      [
        origin[0] + spread * 0.52 + Math.min(age * 3.8, 3.4) - age * 0.58,
        origin[1] + origin[3] * 0.33 + 0.14 * index + age * (0.48 + spread * 0.39) + age ** 2 * 0.19,
        origin[2] + age * (3.17 + spread) + 0.4 * spread,
      ],
      -0.18,
      spread * 0.6,
    )
    mesh.oval(body, [0, 0, 0], [0.047 * size, 0.046 * size, 0.168 * size], 0x373444, 5)
    const vertex = (lateral, lift, depth) =>
      vec3.transformMat4([lateral * size, lift * size, depth * size], body)
    mesh.triangle(vertex(-0.091, 0.02, -0.29), vertex(0.091, 0.02, -0.29), vertex(0, 0, 0.03), 0x433e4d)
    for (const side of [-1, 1]) {
      const wing = joint(
        body,
        [0, 0, 0],
        0,
        0,
        side * (0.21 + Math.sin(age * 18 + index) * (0.52 + 0.3 * Math.cos(age * 3))),
      )
      const tip = vec3.transformMat4([side * 0.54 * size, 0.012, -0.2 * size], wing)
      const center = vec3.transformMat4([side * 0.21 * size, 0.11 * size, 0.068 * size], wing)
      mesh.quad(vertex(0, 0, 0.13), center, tip, vertex(0, 0, -0.08), 0x393348)
    }
  }
}
function splash(mesh, point, time) {
  for (let index = 0; index < 24; index++) {
    const angle = index * 2.4,
      radius = time * (1 + (index % 4) * 0.48)
    const lift = time * (1.4 + (index % 6) * 0.48 - 4.905 * time)
    if (lift < 0) continue
    const drop = [point[0] + radius * Math.sin(angle), point[1] + lift, point[2] + radius * Math.cos(angle)]
    mesh.shape(ground, drop, [0.042, 0.105, 0.042], 0xccefed, 4, 0.46)
  }
}
export function trajectory(start, end, time) {
  const point = vec3.lerp(start, end, time)
  point[1] += 4.905 * time * (1 - time)
  return point
}
export function riverEffects() {
  const waves = waveField()
  const tree = [olivePosition[0], 0, olivePosition[1], 0]
  const state = { waves, tree, revision: 0, draw, step, throwStone, shake, active: false }
  let flight, flock, foam
  function shake(south, west, size = 4) {
    tree[0] = south
    tree[2] = west
    tree[1] = size
    flock = 0
    state.active = true
  }
  function throwStone(start, end = landing, wall = false) {
    flight = { start, end, wall, time: 0 }
    state.active = true
  }
  function step(seconds) {
    if (flight || foam || flock !== undefined) state.revision++
    waves.advance(seconds)
    if (foam && (foam.time += seconds) > 0.82) foam = undefined
    if (flight) {
      flight.time += seconds
      if (flight.time >= 1) {
        waves.disturb(flight.end, flight.wall, 0.24)
        foam = { point: flight.end, time: 0 }
        flight = undefined
      }
    }
    if (flock !== undefined) {
      flock += seconds
      tree[3] = Math.sin(flock * 18) * Math.exp(-2.2 * flock) * 1.35
      if (flock >= 3.5) {
        flock = undefined
        tree[3] = 0
      }
    }
    state.active = Boolean(waves.active || flight || foam || flock !== undefined)
  }
  function draw(mesh, { height }, progress = 0, reduced = false) {
    if (!state.bank && !reduced && progress > 0 && progress < 1) {
      const seconds = progress * actionDuration('crossing')
      const age = (seconds + 9) % 16
      const west = seconds < 16 ? -26 : seconds < 32 ? -7 : 14
      if (age < 3.5) birds(mesh, [-8, Math.max(waterLevel, height(-8, west)), west, 6], age)
    }
    if (flock !== undefined) birds(mesh, [tree[0], height(tree[0], tree[2]), tree[2], tree[1]], flock)
    if (foam) splash(mesh, foam.point, foam.time)
    if (!state.bank) return
    const stone = flight
      ? trajectory(flight.start, flight.end, flight.time)
      : (state.held ?? stonePosition(height))
    mesh.oval(ground, stone, [0.21, 0.17, 0.22], 0x59465a, 7)
    mesh.oval(ground, [stone[0], stone[1] + 0.045, stone[2]], [0.204, 0.15, 0.217], 0xbd9377, 7)
    if (state.lamp) mesh.oval(ground, state.lamp, [0.113, 0.113, 0.113], 0xfff3b6, 9)
  }
  return state
}
