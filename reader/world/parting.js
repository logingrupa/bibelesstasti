import { advanceAction } from './timing.js'

export const openingSeconds = 8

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
  if (seconds > 0) advanceAction(state, seconds)
}
