import { cameraView, skyLight } from './camera.js'
import { mat4 } from 'wgpu-matrix'
import { skyColors } from '../engine/lighting.js'
import { batch } from './geometry.js'
import { landscape } from './land.js'
import { actor } from './actors.js'
import { props } from './props.js'

const uniformLength = 88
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
function uniforms({ panel, hour, elapsed, progress }, height, mesh, camera) {
  const values = new Float32Array(uniformLength)
  values.set(camera.matrix)
  values.set(mat4.inverse(camera.matrix), 72)
  const { palette, darkness, cloudCover } = skyColors(hour, 'summer', panel.weather)
  values.set(colorValues(palette[1]), 16)
  values[19] = panel.cast.some((person) => person.role === 'angel') ? 1 : 0
  values.set(colorValues(palette[3]), 20)
  values[23] = height
  values.set(skyLight(hour), 24)
  values.set(mesh.light, 28)
  values.set([(1 - darkness) * (1 - cloudCover * 0.4), camera.aspect, cloudCover, mesh.rain], 32)
  values.set(mesh.blockers.flat(), 36)
  values.set([elapsed, progress, camera.focal, 0], 68)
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
    pending.focal = camera.focal
    pending.aspect = camera.aspect
    pending.panel = state.panel
    pending.targets = targets
    return commit
  }
  return record
}
export function createScene(chapter, state, stage, figures) {
  const mesh = batch()
  let previous, lastProgress, lastGlance, targets, crossing
  const record = snapshots(state)
  return function prepare(width, height) {
    const { panel, progress } = state
    if (previous !== panel) {
      const land = batch()
      crossing = landscape(land, chapter, panel)
      stage.write(land)
      previous = panel
      lastProgress = undefined
    }
    if (lastProgress !== progress || lastGlance !== state.glance) {
      mesh.reset()
      mesh.people = state.people
      props(mesh, panel, progress)
      panel.cast.forEach((person, index) =>
        actor(mesh, person, progress, { index, glance: state.glance, height: crossing?.height }),
      )
      figures.write(mesh)
      targets = mesh.targets.slice()
      lastGlance = state.glance
      lastProgress = progress
    }
    mesh.rain = panel.weather === 'storm' ? 1 : panel.weather === 'rain' ? 0.72 : 0
    const camera = cameraView(panel, state.look, width / height, crossing?.minimumEye, state)
    return { values: uniforms(state, height, mesh, camera), rain: mesh.rain, commit: record(camera, targets) }
  }
}
