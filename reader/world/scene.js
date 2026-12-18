import { reflectionLimit } from './riverbank-flora.js'
import { convoy } from './stock.js'
import { procession, march, members } from './procession.js'
import { arrivalPose } from './parting.js'
import { walk, poseWalker } from './gait.js'
import { cameraView, skyLight } from './camera.js'
import { mat4 } from 'wgpu-matrix'
import { skyColors } from '../engine/lighting.js'
import { batch } from './geometry.js'
import { landscape } from './land.js'
import { actor } from './actors.js'
import { props } from './props.js'

const jointStart = 100,
  waveStart = jointStart + 32 * 16,
  ridgeStart = waveStart + 1024
const crowdStart = ridgeStart + 360 * 4
const proxyStart = crowdStart + members * 4
const stepStart = proxyStart + reflectionLimit * 4
const uniformLength = stepStart + members * 8

function groves(values, { trees, height }) {
  values.fill(0, proxyStart)
  const nearest = trees
    .slice()
    .sort((first, second) => Math.hypot(first[0], first[1]) - Math.hypot(second[0], second[1]))
    .slice(0, reflectionLimit)
  nearest.forEach(([south, west, size], index) => {
    values.set([south, height(south, west) + size * 0.65, west, size * 0.45], proxyStart + index * 4)
  })
}
function drawWalkers(mesh, palette, state, crossing, pose) {
  const { panel, walkers, glance, river, progress, reduced } = state
  panel.cast.forEach((person, index) => {
    const rig = walkers.rigs[index]
    if (mesh) walk(mesh, palette, rig, person, index, pose.progress, crossing.height, glance, pose)
    else poseWalker(palette, rig, person, index, pose.progress, crossing.height, glance, pose)
  })
  if (mesh && !river?.bank) convoy(mesh, crossing.height, pose)
  if (mesh) river?.draw(mesh, crossing, progress, reduced)
}
function sceneCamera(state, aspect, crossing, pose, crowd) {
  return cameraView(state.panel, state.look, aspect, crossing?.minimumEye, {
    progress: state.progress,
    reduced: state.reduced,
    height: crossing?.height,
    bank: state.river?.bank,
    opening: state.opening,
    wide: state.wide,
    wall: state.wall,
    station: state.wall ? Math.min(crowd[2], Math.max(0, crowd.at(-2))) : 0,
    distanceBeyond: pose?.distance,
  })
}
export const uniformBytes = uniformLength * Float32Array.BYTES_PER_ELEMENT
export function decodePalette({ steps, colors, indices } = import.meta.env.PALETTE) {
  const table = Uint32Array.from(atob(indices), (character) => colors[character.charCodeAt(0)])
  return { steps, table }
}
export function resizeCanvas(canvas, maximum, mobile, desktop) {
  const width = canvas.clientWidth,
    height = canvas.clientHeight
  if (!width || !height) return false
  const limit = Math.min(maximum, width <= 640 ? mobile : desktop)
  const scale = Math.min(devicePixelRatio, limit / width, limit / height)
  const wide = Math.max(1, Math.floor(width * scale)),
    high = Math.max(1, Math.floor(height * scale))
  if (canvas.width !== wide) canvas.width = wide
  if (canvas.height !== high) canvas.height = high
  return true
}
function colorValues(hex) {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
}
function uniforms(
  values,
  { panel, hour, elapsed, progress, river, surface, opening = 1 },
  height,
  mesh,
  camera,
) {
  values.fill(0, 0, jointStart)
  values.set(camera.position, 88)
  values[91] = river?.bank ? 1 : opening
  if (river) {
    values.set(river.waves.origin, 92)
    values.set(river.tree, 96)
    values[97] =
      river.tree[3] && surface
        ? 1 + surface.trees.findIndex(([south, west]) => south === river.tree[0] && west === river.tree[2])
        : 0
    values.set(river.waves.field, waveStart)
  }
  values.set(camera.matrix)
  values.set(mat4.inverse(camera.matrix), 72)
  const { palette, darkness, cloudCover } = skyColors(hour, 'summer', panel.weather)
  values.set(colorValues(palette[1]), 16)
  values[19] = panel.cast.some((person) => person.role === 'angel') ? 1 : 0
  values.set(colorValues(palette[3]), 20)
  values[23] = height
  values.set(skyLight(hour), 24)
  values.set(river?.lamp ?? mesh.light, 28)
  values.set([(1 - darkness) * (1 - cloudCover * 0.4), camera.aspect, cloudCover, mesh.rain], 32)
  values.set(mesh.blockers.flat(), 36)
  values.set([elapsed, progress, camera.focal, Number(panel.prop === 'crossing')], 68)
  return values
}
function snapshots(state) {
  const make = () => ({ matrix: new Float32Array(16) })
  let pending = make(),
    published = make()
  function commit() {
    const old = published
    published = pending
    pending = old
    state.onFrame(published)
    state.submitted++
  }
  function record(camera, targets) {
    pending.matrix.set(camera.matrix)
    pending.position = camera.position
    pending.surface = state.surface
    pending.elapsed = state.elapsed
    pending.focal = camera.focal
    pending.aspect = camera.aspect
    pending.panel = state.panel
    pending.targets = targets
    return commit
  }
  return record
}

export function createScene(chapter, state, stage, figures, walkers, water) {
  const values = new Float32Array(uniformLength)
  const palette = values.subarray(jointStart, waveStart)
  const crowd = values.subarray(crowdStart, proxyStart)
  const steps = values.subarray(stepStart)
  const mesh = batch()
  const record = snapshots(state)
  let previous, lastProgress, lastGlance, targets, crossing, uploaded, lastRiver, lastBank, lastReduced
  function loadPanel(panel) {
    const land = batch()
    crossing = landscape(land, chapter, panel)
    state.surface = crossing
    if (crossing) {
      procession(land)
      groves(values, crossing)
      values.set(chapter.grids[panel.place].horizon, ridgeStart)
      water.write(crossing.water)
      if (!uploaded) {
        walkers.write(state.walkers)
        uploaded = true
      }
    } else steps.fill(0)
    stage.write(land)
    previous = panel
    lastProgress = undefined
  }
  return function prepare(width, height) {
    const { panel, progress, river } = state
    if (previous !== panel) loadPanel(panel)
    const pose = crossing ? arrivalPose(state) : null
    const position = pose?.progress ?? progress
    if (
      lastProgress !== position ||
      (!crossing && lastGlance !== state.glance) ||
      lastRiver !== river?.revision ||
      lastBank !== river?.bank ||
      lastReduced !== state.reduced
    ) {
      mesh.reset()
      mesh.people = state.people
      if (crossing) {
        march(crowd, steps, pose, crossing.height, river?.bank)
        drawWalkers(mesh, palette, state, crossing, pose)
      } else {
        props(mesh, panel, progress)
        panel.cast.forEach((person, index) => actor(mesh, person, progress, { index, glance: state.glance }))
      }
      figures.write(mesh)
      targets = mesh.targets.slice()
      lastProgress = position
      lastRiver = river?.revision
      lastBank = river?.bank
      lastReduced = state.reduced
    } else if (crossing && (pose.idle || lastGlance !== state.glance))
      drawWalkers(null, palette, state, crossing, pose)
    lastGlance = state.glance
    mesh.rain = panel.weather === 'storm' ? 1 : panel.weather === 'rain' ? 0.72 : 0
    const camera = sceneCamera(state, width / height, crossing, pose, crowd)
    uniforms(values, state, height, mesh, camera)
    if (pose) {
      values[96] = pose.weight
      values[98] = pose.idle
    }
    return { values, rain: mesh.rain, commit: record(camera, targets) }
  }
}
