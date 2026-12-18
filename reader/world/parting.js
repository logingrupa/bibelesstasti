import { crossingLength, arrivalDistance } from './dimensions.js'
import { advanceAction, actionDuration, easeBetween } from './timing.js'

export const openingSeconds = 8

const speed = crossingLength / actionDuration('crossing')
const slowing = 2
const coast = arrivalDistance / speed - slowing / 2
export const arrivalSeconds = coast + slowing

export function arrivalPose({ progress, arrival = 0, river, reduced, elapsed = 0 }) {
  const time = progress === 1 && !river?.bank ? arrival : 0
  const part = Math.max(0, time - coast) / slowing
  const distance = speed * (time - slowing * part ** 3 * (1 - part * 0.5))
  const weight = 1 - easeBetween(time, coast, arrivalSeconds)
  const idle = reduced || river?.bank ? 0 : 1 - weight
  return { distance, progress: progress + distance / crossingLength, weight, idle, elapsed }
}
export function advanceScene(state, seconds) {
  if (state.performing && state.opening < 1 && !state.fade) {
    const remaining = (1 - state.opening) * openingSeconds
    const elapsed = Math.min(remaining, seconds)
    state.opening = elapsed === remaining ? 1 : state.opening + elapsed / openingSeconds
    state.performing = false
    advanceAction(state, elapsed)
    state.performing = true
    seconds -= elapsed
  }
  if (seconds <= 0) return
  const crossing =
    state.panel.prop === 'crossing' &&
    !state.fade &&
    (!state.reduced || state.performing) &&
    !state.river?.bank &&
    (state.opening ?? 1) >= 1
  const remaining = (1 - state.progress) * actionDuration(state.panel.prop)
  advanceAction(state, seconds)
  if (!crossing || state.progress < 1) return
  state.arrival = Math.min(arrivalSeconds, (state.arrival ?? 0) + Math.max(0, seconds - remaining))
  if (state.reduced) state.performing = state.arrival < arrivalSeconds
}
