import { readSelection, selectionHash } from '../../shared/links.js'
import { windowView } from '../world/view.js'
import { clock } from './clock.js'
import { duration } from './motion.js'
import { stage } from './stage.js'
import { loadCast } from './load.js'

const element = (selector) => document.querySelector(selector)
const scene = JSON.parse(element('#scene').textContent)
const canvas = element('canvas'),
  play = element('#play'),
  mute = element('#mute'),
  slider = element('input'),
  statusText = element('figcaption')
const player = clock(scene.voice, () => {
  element('#sound').hidden = false
  mute.disabled = true
})
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const state = { look: [0, 0] }
const tier = innerWidth <= 640 ? 'compact' : 'regular'
let renderer,
  actors,
  frame,
  context,
  limit,
  away = false
function back() {
  const selected = readSelection(new URL(location.href), scene)
  element('#back').setAttribute(
    'href',
    './index.html' + (selected ? selectionHash(selected.verseNumber, selected.language) : ''),
  )
}
function controls() {
  play.setAttribute(
    'aria-label',
    player.playing ? 'Pauzēt' : player.read() >= duration ? 'Atkārtot' : 'Atskaņot',
  )
  play
    .querySelector('path')
    .setAttribute('d', player.playing ? 'M5 4H10V20H5ZM14 4H19V20H14Z' : 'M6 3L21 12L6 21Z')
}
function pause() {
  player.pause()
  cancelAnimationFrame(frame)
  frame = 0
  controls()
}
function draw() {
  frame = 0
  if (!renderer || document.hidden || away) return
  const seconds = player.tick()
  const width = canvas.clientWidth,
    height = canvas.clientHeight
  const scale = Math.min(devicePixelRatio, 2, limit / Math.max(1, width, height))
  const wide = Math.max(1, Math.floor(width * scale)),
    high = Math.max(1, Math.floor(height * scale))
  if (canvas.width !== wide) canvas.width = wide
  if (canvas.height !== high) canvas.height = high
  renderer.draw(seconds, state.look, reduced.matches)
  slider.value = seconds
  element('output').textContent = '0:' + String(Math.floor(seconds)).padStart(2, '0')
  if (seconds >= duration) pause()
  if (player.playing) schedule()
}
function schedule() {
  if (!frame && renderer && !away && !document.hidden) frame = requestAnimationFrame(draw)
}
function toggle() {
  if (play.disabled) return
  if (player.playing) pause()
  else player.play()
  controls()
  schedule()
}
function message(text) {
  statusText.textContent = text
  statusText.hidden = !text
  play.disabled = slider.disabled = !!text
  mute.disabled = !!text || !element('#sound').hidden
  if (text) canvas.removeAttribute('tabindex')
  else canvas.tabIndex = 0
}
function dispose() {
  renderer?.dispose()
  renderer = null
}
function failed(error) {
  dispose()
  pause()
  console.error(error)
  message('3D aina nav pieejama. Panta vārdus vari izlasīt zem attēla.')
}
function restore() {
  if (!actors || renderer || away || context.isContextLost()) return
  try {
    renderer = stage(context, actors, scene.cues)
    draw()
    if (context.getError() !== context.NO_ERROR) throw Error('WebGL render')
    message('')
  } catch (error) {
    failed(error)
  }
}
async function initialize() {
  context = canvas.getContext('webgl2', { alpha: false, antialias: true })
  if (!context) return message('Pārlūks neatbalsta WebGL 2. Panta vārdus vari izlasīt zem attēla.')
  limit = Math.min(
    tier === 'compact' ? 960 : 1920,
    context.getParameter(context.MAX_TEXTURE_SIZE),
    context.getParameter(context.MAX_RENDERBUFFER_SIZE),
    ...context.getParameter(context.MAX_VIEWPORT_DIMS),
  )
  actors = await loadCast(scene.urls, tier)
  restore()
}
back()
window.addEventListener('hashchange', back)
play.onclick = toggle
mute.onclick = () => {
  const silent = player.toggle()
  mute.setAttribute('aria-label', silent ? 'Ieslēgt skaņu' : 'Izslēgt skaņu')
  element('#waves').setAttribute('d', silent ? 'M16 9l6 6m0-6-6 6' : 'M16 8q4 4 0 8m3-11q7 7 0 14')
}
slider.oninput = () => {
  player.seek(slider.valueAsNumber)
  controls()
  schedule()
}
const release = windowView(canvas, state, schedule, toggle)
window.addEventListener('resize', schedule)
reduced.addEventListener('change', schedule)
document.addEventListener('visibilitychange', () => (document.hidden ? pause() : schedule()))
window.addEventListener('pagehide', () => {
  away = true
  pause()
  release()
  dispose()
})
window.addEventListener('pageshow', () => {
  away = false
  restore()
})
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault()
  pause()
  renderer = null
  message('Savienojums ar grafikas ierīci pārtrūka.')
})
canvas.addEventListener('webglcontextrestored', restore)
initialize().catch(failed)
