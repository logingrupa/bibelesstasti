import { colors } from './scenery.js'
import { nations } from './nations.js'
import { palace } from './palace.js'
import { escape } from './escape.js'

const finish =
  '<path stroke="none" fill="url(#shade)" d="M0 0H800V1000H0Z"/><path stroke="none" fill="url(#light)" d="M0 0H800V1000H0Z"/>'
const scenes = { ...nations, ...palace, ...escape }

export function renderScene(scene) {
  if (!Object.hasOwn(scenes, scene)) return ''
  return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${colors}<g stroke="#321d30" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#291a2b">${scenes[scene]()}${finish}</g></svg>`
}
