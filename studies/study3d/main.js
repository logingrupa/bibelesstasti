import { renderLandscape } from '../../reader/engine/landscape.js'
import panels from '../../books/sogu/2/panels.json' with { type: 'json' }
import { stage } from './stage.js'
import { controls } from './controls.js'
import { walker } from './walk.js'

const studyVerse = 18
const studyPanel = { ...panels[studyVerse - 1], verseNumber: studyVerse }
const selectElement = (selector) => document.querySelector(selector)
const glass = selectElement('#scene'),
  canvas = selectElement('#model'),
  air = selectElement('#air'),
  sky = selectElement('#valley')
const orbit = selectElement('#orbit'),
  zoom = selectElement('#zoom'),
  weather = selectElement('#weather')
const judgeFigure = selectElement('#judge svg')
let draw,
  failed = false,
  playing = !matchMedia('(prefers-reduced-motion: reduce)').matches,
  visible = true
let mode = 'toon',
  time = 0,
  last = 0,
  animationFrame = 0,
  paint
try {
  draw = stage(canvas)
} catch (error) {
  console.warn(error)
  failed = true
  selectElement('#fallback').hidden = false
}

const actor = walker()
const stick = selectElement('#stick')
let widening = false,
  steering = false
const redraw = () => {
  if (!playing) drawScene()
}
const active = () => mode === 'toon' && !failed && visible && !document.hidden && playing
const input = controls(canvas, stick, orbit, redraw, active)

function advanceWalker(deltaSeconds, angle) {
  const { offsetX, offsetY } = input.read()
  if (!steering && (offsetX || offsetY)) widening = true
  steering = Boolean(offsetX || offsetY)
  if (widening) {
    zoom.value = Math.max(0, zoom.valueAsNumber - 250 * deltaSeconds)
    widening = zoom.valueAsNumber > 0
  }
  actor.update(deltaSeconds, offsetX, offsetY, angle)
}

function drawScene(deltaSeconds = 0) {
  if (!visible || document.hidden) return
  if (mode === 'toon') {
    const angle = (orbit.valueAsNumber * Math.PI) / 180
    if (deltaSeconds) advanceWalker(deltaSeconds, angle)
    draw?.(time, angle, zoom.valueAsNumber / 100, weather.value, actor)
    return
  }
  if (!paint) {
    for (const layer of [sky, air]) {
      layer.width = 800
      layer.height = 1000
    }
    paint = renderLandscape(
      sky.getContext('2d'),
      air.getContext('2d'),
      { setAttribute() {} },
      studyPanel,
      9,
      'summer',
      'sun',
    )
  }
  paint(mode === 'current' ? Math.floor(time * 12) / 12 : time)
}

function tick(now) {
  const deltaSeconds = last ? Math.min(0.067, (now - last) / 1000) : 0
  time += deltaSeconds
  last = now
  drawScene(deltaSeconds)
  animationFrame = requestAnimationFrame(tick)
}

function syncPlayback() {
  cancelAnimationFrame(animationFrame)
  last = 0
  input.clear()
  steering = false
  stick.hidden = failed
  stick.inert = !active()
  const play = playing && visible && !document.hidden && (!failed || mode !== 'toon')
  selectElement('#pause').textContent = playing ? 'Apturēt' : 'Atskaņot'
  if (play && mode !== 'toon') judgeFigure.unpauseAnimations()
  else judgeFigure.pauseAnimations()
  drawScene()
  if (play) animationFrame = requestAnimationFrame(tick)
}

function selectMode(name) {
  mode = glass.dataset.mode = name
  const toon = name === 'toon'
  selectElement('#judge').hidden = toon
  selectElement('#three').hidden = !toon
  selectElement('#settings').hidden = !toon || failed
  selectElement('#weatherRow').hidden = !toon || failed
  selectElement('#pause').hidden = toon && failed
  selectElement('#rate').hidden = toon
  selectElement('#rate').textContent =
    name === 'current' ? '12 soļi sekundē · putni priekšplānā' : 'Ekrāna ritms · putni aiz soģa'
  for (const button of document.querySelectorAll('nav button'))
    button.setAttribute('aria-pressed', String(name === button.dataset.mode))
  syncPlayback()
}

document
  .querySelectorAll('nav button')
  .forEach((button) => (button.onclick = () => selectMode(button.dataset.mode)))
selectElement('#pause').onclick = () => {
  playing = !playing
  syncPlayback()
  if (active()) canvas.focus({ preventScroll: true })
}
selectElement('#home').onclick = () => {
  input.clear()
  actor.reset()
  widening = steering = false
  zoom.value = zoom.defaultValue
  orbit.value = orbit.defaultValue
  canvas.focus({ preventScroll: true })
  drawScene()
}
zoom.oninput = () => {
  widening = false
  redraw()
}
weather.onchange = redraw
new ResizeObserver(() => drawScene()).observe(glass)
document.addEventListener('visibilitychange', syncPlayback)
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  syncPlayback()
}).observe(glass)
selectMode('toon')
