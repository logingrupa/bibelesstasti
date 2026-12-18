import { clamp } from '../engine/drawing.js'

export function easeBetween(progress, start, end) {
  const part = clamp((progress - start) / (end - start))
  return part * part * (3 - 2 * part)
}
export function advanceHour(hour, milliseconds) {
  return (hour + milliseconds / 3600000) % 24
}
export function stopActions(state) {
  state.fade = null
  state.opacity = 1
  state.performing = false
  state.glance = null
}
export function canActivate(state) {
  return !state.fade && (state.panel.prop !== 'snare' || (!state.performing && state.progress === 0))
}
export function startReplay(state, reduced) {
  if (state.fade || (state.panel.prop === 'snare' && canActivate(state))) return
  state.performing = false
  if (reduced) {
    resetPose(state)
    state.performing = state.panel.prop !== 'snare'
  } else state.fade = 'out'
}
function resetPose(state) {
  state.snapshot = null
  state.progress = 0
  state.glance = null
}
function fade(state, seconds) {
  if (state.fade === 'out') {
    state.opacity = Math.max(0, state.opacity - seconds / 0.14)
    if (state.opacity > 0) return
    resetPose(state)
    state.hold = state.submitted
    state.fade = 'hold'
  } else if (state.fade === 'hold') {
    if (state.submitted > state.hold) state.fade = 'in'
  } else {
    state.opacity = Math.min(1, state.opacity + seconds / 0.18)
    if (state.opacity < 1) return
    state.fade = null
    state.performing = state.panel.prop !== 'snare'
  }
}
export function actionDuration(prop) {
  return prop === 'crossing' ? 45 : 4.4
}
export function advanceAction(state, seconds) {
  if (state.fade) return fade(state, seconds)
  if (state.glance) {
    const { index, direction, time } = state.glance
    const elapsed = time + seconds
    state.glance =
      elapsed >= 1.15
        ? null
        : { index, direction, time: elapsed, angle: direction * 0.77 * Math.sin((Math.PI * elapsed) / 1.15) }
  }
  if (!state.performing) return
  const duration = actionDuration(state.panel.prop)
  state.progress = Math.min(1, state.progress + seconds / duration)
  state.performing = state.progress < 1
}
