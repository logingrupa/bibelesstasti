import { readSelection, selectionHash } from '../../shared/links.js'
import { certaintyLabel } from '../../shared/place.js'
import { openWorld } from './engine.js'
import { windowView } from './view.js'

const element = (name) => document.getElementById(name)
const canvas = document.querySelector('canvas')
const verse = element('verse'),
  hour = element('hour'),
  clock = element('clock')
const statusText = element('status')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = element('motion')
motion.checked = reduced.matches
const state = { progress: 0, elapsed: 0, look: [0, 0] }
let engine,
  animation,
  previous,
  performing = false,
  adjusting = false

function setHour(value) {
  state.hour = value
  const minutes = Math.floor(value * 60)
  const time = String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0')
  if (clock.textContent === time) return
  clock.textContent = time
  hour.value = value
  hour.setAttribute('aria-valuetext', time)
}
function tick(time) {
  animation = undefined
  if (!engine || document.hidden) return
  const seconds = previous === undefined ? 0 : Math.min(0.1, Math.max(0, time - previous) / 1000)
  previous = time
  state.elapsed += seconds
  if (!motion.checked && !adjusting) setHour((state.hour + (seconds * 24) / 180) % 24)
  if (performing) {
    state.progress = Math.min(1, state.progress + seconds / 4.4)
    performing = state.progress < 1
  }
  engine.draw()
  if (performing || !motion.checked) schedule()
}
function schedule() {
  if (engine && !animation && !document.hidden) animation = requestAnimationFrame(tick)
}
function suspend() {
  cancelAnimationFrame(animation)
  animation = previous = undefined
}
function perform() {
  state.progress = 0
  performing = true
  schedule()
}
function selectPanel(chapter, number, language, override) {
  const panel = chapter.panels[number - 1]
  state.panel = panel
  state.look = [0, 0]
  state.progress = state.elapsed = 0
  performing = !motion.checked
  previous = undefined
  verse.value = number
  setHour(override ?? panel.hour)
  element('cue').textContent = panel.cue
  element('text').textContent = chapter.verses[language][number - 1]
  element('prev').disabled = number === 1
  element('next').disabled = number === chapter.panels.length
  canvas.setAttribute('aria-label', panel.cue)
  const place = chapter.locations.find((location) => location.key === panel.place)
  element('place').textContent = 'Reljefs · ' + place.modernName + ' · ' + certaintyLabel(place.certainty)
  element('note').textContent =
    place.note +
    (panel.prop === 'crossing'
      ? ' Krastu forma veidota pēc Jordānas ielejas augstuma datiem. Gultnes dziļums un ūdens līmenis ir iztēloti.'
      : '')
  element('back').hash = selectionHash(number, language)
  syncAddress(override)
  schedule()
}
function syncAddress(override) {
  const address = new URL(location.href)
  address.hash = element('back').hash
  if (override === undefined) address.searchParams.delete('hour')
  else address.searchParams.set('hour', String(override))
  try {
    history.replaceState(null, '', address)
  } catch {
    location.hash = address.hash
  }
}
function fail(error) {
  if (error.message !== 'WebGPU') console.error(error)
  hour.disabled = true
  motion.disabled = true
  element('notice').textContent = ''
  element('replay').disabled = true
  suspend()
  engine?.close()
  engine = undefined
  canvas.removeAttribute('tabindex')
  canvas.removeAttribute('role')
  statusText.textContent = '3D ainai vajag WebGPU. Pantu vari lasīt tepat vai atgriezties komiksā.'
}
function navigation(chapter) {
  for (const panel of chapter.panels)
    verse.add(new Option(panel.verseNumber + '. ' + panel.title, panel.verseNumber))
  let language
  function readAddress() {
    const address = new URL(location.href)
    const selection = readSelection(address, chapter)
    language = selection?.language ?? 'lv'
    const requested = Number(address.searchParams.get('hour'))
    const initialHour =
      address.searchParams.has('hour') && requested >= 0 && requested < 24 ? requested : undefined
    selectPanel(chapter, selection?.verseNumber || 1, language, initialHour)
  }
  readAddress()
  window.addEventListener('hashchange', readAddress)
  verse.onchange = () => selectPanel(chapter, Number(verse.value), language)
  element('prev').onclick = () => selectPanel(chapter, Number(verse.value) - 1, language)
  element('next').onclick = () => selectPanel(chapter, Number(verse.value) + 1, language)
}
async function start({ detail: chapter }) {
  navigation(chapter)
  try {
    engine = await openWorld(canvas, chapter, state, fail)
    statusText.textContent = ''
    element('notice').textContent =
      engine.adapter.class === 'fallback' ? 'Pārlūks attēlo ainu bez grafikas paātrinājuma.' : ''
    hour.disabled = false
    canvas.tabIndex = 0
    element('replay').disabled = false
    element('replay').onclick = perform
    windowView(canvas, state, schedule, perform)
    hour.oninput = () => {
      adjusting = true
      setHour(Number(hour.value))
      schedule()
    }
    hour.onchange = () => {
      adjusting = false
      syncAddress(state.hour)
    }
    hour.onblur = () => {
      adjusting = false
    }
    motion.disabled = false
    motion.onchange = () => {
      performing = false
      previous = undefined
      schedule()
    }
    reduced.onchange = () => {
      motion.checked = reduced.matches
      motion.onchange()
    }
    document.addEventListener('visibilitychange', () => (document.hidden ? suspend() : schedule()))
    window.addEventListener('pagehide', suspend)
    window.addEventListener('pageshow', schedule)
    new ResizeObserver(schedule).observe(canvas)
    schedule()
  } catch (error) {
    fail(error)
  }
}
document.addEventListener('world-ready', start, { once: true })
