import { bankControls, syncBank, dragProps, touchRiver } from './interaction.js'
import { riverEffects } from './effects.js'
import { channel, peopleLoader } from './people.js'
import { vec3 } from 'wgpu-matrix'
import { pickTarget } from './camera.js'
import { tribeOverview } from './overview.js'
import { advanceScene, arrivalSeconds } from './parting.js'
import { advanceHour, stopActions, startReplay, canActivate } from './timing.js'
import { readSelection, selectionHash } from '../../shared/links.js'
import { certaintyLabel } from '../../shared/place.js'
import { openWorld } from './engine.js'
import { windowView } from './view.js'

const element = (name) => document.getElementById(name)
const page = new AbortController()
let cached = false
let canvas = document.querySelector('figure canvas')
const verse = element('verse'),
  hour = element('hour'),
  clock = element('clock')
const statusText = element('status')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = element('motion')
motion.checked = reduced.matches
const state = { onFrame, reduced: motion.checked, submitted: 0, progress: 0, elapsed: 0, look: [0, 0] }
const crossing = element('crossing')
const renderBank = bankControls(state, crossing, syncActions, schedule, () => cancelProp?.())
const tribes = element('tribes')
let overview
let cancelProp
let engine,
  loader,
  clearDrag,
  fatal = false,
  animation,
  previous,
  adjusting = false

function setHour(value) {
  state.hour = value
  const minutes = Math.floor(value * 60) % 1440
  const time = String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0')
  if (clock.textContent === time) return
  clock.textContent = time
  hour.value = value
  hour.setAttribute('aria-valuetext', time)
}
function tick(time) {
  animation = undefined
  if (!ready() || document.hidden) return suspend()
  const delta = previous === undefined ? 0 : Math.max(0, time - previous)
  previous = time
  const seconds = Math.min(0.1, delta / 1000)
  if (!motion.checked) {
    state.elapsed += seconds
    if (!adjusting) setHour(advanceHour(state.hour, delta))
  }
  const { fade, performing, opening, arrival } = state
  advanceScene(state, seconds)
  if (state.river && fade === 'out' && state.fade === 'hold') resetView()
  state.river?.step(seconds)
  if (fade) canvas.style.opacity = state.fade ? String(state.opacity) : ''
  if (fade !== state.fade || performing !== state.performing || (opening < 1 && state.opening === 1))
    syncActions()
  engine.draw()
  const moving = state.fade || state.performing || state.glance || state.river?.active || !motion.checked
  if (state.river) overview?.update(!moving || (arrival < arrivalSeconds && state.arrival >= arrivalSeconds))
  if (moving) schedule()
  else previous = undefined
}
function needsPeople() {
  return !state[channel(state.panel)] && (state.panel.cast.length > 0 || Boolean(state.panel.illustration))
}
function ready() {
  return !page.signal.aborted && !cached && engine?.available() && !needsPeople()
}
function schedule() {
  if (!ready() || document.hidden) return suspend()
  if (!animation) animation = requestAnimationFrame(tick)
}
function suspend() {
  cancelAnimationFrame(animation)
  animation = previous = undefined
}
function stop() {
  stopActions(state)
  canvas.style.opacity = ''
  previous = undefined
}
function resetView() {
  state.arrival = 0
  state.river = state.panel.prop === 'crossing' ? riverEffects() : null
  state.wall = state.wide = false
  state.opening = state.river && !state.reduced ? 0 : 1
  state.look = [0, 0]
  renderBank()
  overview?.update(true)
}
function perform() {
  if (!ready() || state.fade) return
  cancelProp?.()
  startReplay(state, motion.checked)
  if (state.river && state.reduced) resetView()
  syncActions()
  schedule()
}
const labels = {
  angel: 'Eņģelis',
  woman: 'Sieviete',
  elder: 'Sirmgalvis',
  child: 'Bērns',
  judge: 'Soģis',
  joshua: 'Jozua',
  traveler: 'Ceļinieks',
}
const actions = element('actions')
const projected = vec3.create()
let visibleCast = 0
function onFrame(snapshot) {
  if (!ready() || snapshot.panel !== state.panel) return
  canvas.style.visibility = ''
  const first = !state.snapshot
  state.snapshot = snapshot
  let visible = 0
  for (const target of snapshot.targets) {
    if (target.flat) continue
    const [east, height, depth] = vec3.transformMat4(target.center, snapshot.matrix, projected)
    if (depth >= 0 && depth <= 1 && Math.abs(east) <= 1 && Math.abs(height) <= 1) visible |= 1 << target.index
  }
  if (!first && visible === visibleCast) return
  visibleCast = visible
  syncActions()
}
function actionEnabled(index) {
  return ready() && canActivate(state) && (index === -1 || (visibleCast & (1 << index)) !== 0)
}
function syncActions() {
  syncBank(state, crossing, ready() && canActivate(state) && state.snapshot)
  overview?.update(true)
  if (state.river)
    element('cue').textContent = state.river.bank
      ? 'Pieskaries ūdenim vai kokam. Velc akmeni līdz upei un atlaid. Iededz gaismu un pārvieto to ar pirkstu.'
      : state.panel.cue
  for (const button of actions.children) button.disabled = !actionEnabled(Number(button.value))
  const snare = state.panel.prop === 'snare'
  element('replay').disabled = !ready() || (snare && canActivate(state))
}
function activate(index, offset = 0) {
  if (!actionEnabled(index)) return
  if (state.panel.prop === 'snare') state.performing = true
  else {
    const person = state.panel.cast[index]
    const direction = Math.sign(offset) || -Math.sign(Math.sin(person.yaw)) || 1
    state.glance = { index, time: 0, direction, angle: 0 }
  }
  syncActions()
  schedule()
}
function tap(event) {
  if (!ready() || state.snapshot?.panel !== state.panel || !canActivate(state)) return
  const target = pickTarget(state.snapshot, canvas.getBoundingClientRect(), event.clientX, event.clientY)
  if (target) activate(target.index, target.offset)
  else if (touchRiver(state, canvas.getBoundingClientRect(), event)) schedule()
}
function renderActions(panel) {
  actions.replaceChildren()
  function add(label, index) {
    const button = document.createElement('button')
    button.value = index
    button.textContent = label
    button.onclick = () => activate(index)
    actions.append(button)
  }
  if (panel.prop === 'snare') add('Pieskarties lapām', -1)
  panel.cast.forEach(({ role, action }, index) => {
    if (action !== 'rest') add(labels[role], index)
  })
  const discovery = element('discovery')
  discovery.open = false
  discovery.hidden = !panel.discovery
  element('question').textContent = panel.discovery?.question ?? ''
  element('answer').textContent = panel.discovery?.answer ?? ''
  syncActions()
}
function closeOverview() {
  overview?.cancel()
  tribes.open = false
  tribes.hidden = true
}
function selectPanel(chapter, number, language, override) {
  const panel = chapter.panels[number - 1]
  visibleCast = 0
  closeOverview()
  loader?.cancel()
  clearDrag?.()
  cancelProp?.()
  state.panel = panel
  state.snapshot = null
  resetView()
  state.progress = state.elapsed = 0
  tribes.hidden = !overview || fatal || !state.river
  stop()
  adjusting = false
  state.performing = !motion.checked && panel.prop !== 'snare'
  verse.value = number
  setHour(override ?? panel.hour)
  element('cue').textContent = panel.cue
  renderActions(panel)
  element('text').textContent = chapter.verses[language][number - 1]
  element('prev').disabled = number === 1
  element('next').disabled = number === chapter.panels.length
  if (canvas.hasAttribute('role')) canvas.setAttribute('aria-label', panel.cue)
  const place = chapter.locations.find((location) => location.key === panel.place)
  element('place').textContent = 'Reljefs · ' + place.modernName + ' · ' + certaintyLabel(place.certainty)
  element('note').textContent =
    place.note +
    (panel.prop === 'crossing'
      ? ' Ielejas reljefu rāda mūsdienu augstuma dati. Tālumā kalnu aprises ir paaugstinātas, lai tās varētu saskatīt. Upes platumu (46 m) un dziļumu (3,35 m) izvēlējāmies pēc 1848. gada mērījuma citā Jordānas posmā. Cik dziļa upe bija senajā pārejas vietā, nezinām.'
      : '')
  element('back').hash = selectionHash(number, language)
  syncAddress(override)
  syncAvailability()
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
function replaceCanvas() {
  const replacement = canvas.cloneNode(false)
  canvas.replaceWith(replacement)
  canvas = replacement
  return canvas
}
function status(message) {
  if (statusText.textContent !== message) statusText.textContent = message
}
function disable() {
  suspend()
  adjusting = false
  visibleCast = 0
  state.snapshot = null
  clearDrag?.()
  cancelProp?.()
  hour.disabled = motion.disabled = true
  canvas.style.visibility = 'hidden'
  canvas.removeAttribute('tabindex')
  syncActions()
}
function syncAvailability() {
  if (page.signal.aborted || cached) return
  if (!ready()) {
    disable()
    if (!engine) return
    if (!engine.available()) return status('Pārlūks atjauno ainu…')
    if (loader.failed) return status('Neizdevās ielādēt tēlus. Pārlādē lapu.')
    status('Ielādē ainu…')
    loader.request(canvas.clientWidth)
    return
  }
  hour.disabled = motion.disabled = false
  canvas.tabIndex = 0
  status('')
  syncActions()
  schedule()
}
function fail(error) {
  if (page.signal.aborted || error?.kind === 'pageClosed') return
  fatal = true
  closeOverview()
  loader?.cancel()
  const unsupported = error?.kind === 'unsupported'
  if (!unsupported) console.error(error)
  element('notice').textContent = ''
  stop()
  engine?.close()
  engine = undefined
  disable()
  canvas.removeAttribute('role')
  canvas.removeAttribute('aria-label')
  canvas.removeAttribute('aria-describedby')
  delete canvas.dataset.renderer
  statusText.textContent = unsupported
    ? 'Lai redzētu ainu, vajadzīgs WebGPU vai WebGL 2. Vari lasīt pantu vai atgriezties komiksā.'
    : 'Neizdevās parādīt ainu ar WebGPU vai WebGL 2. Pārlādē lapu vai atver komiksu.'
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
  if (page.signal.aborted) return
  navigation(chapter)
  try {
    const opened = await openWorld(canvas, chapter, state, {
      fail,
      availability: syncAvailability,
      canDraw: ready,
      replaceCanvas,
      signal: page.signal,
    })
    if (page.signal.aborted || fatal) return opened.close()
    engine = opened
    loader = peopleLoader(chapter, state, syncAvailability)
    canvas.dataset.renderer = engine.renderer
    element('notice').textContent =
      engine.adapter?.class === 'fallback' ? 'Pārlūks attēlo ainu bez grafikas paātrinājuma.' : ''
    wireControls()
    syncAvailability()
  } catch (error) {
    fail(error)
  }
}
function wireControls() {
  overview = tribeOverview(tribes, state, page.signal)
  tribes.hidden = !state.river
  element('replay').onclick = perform
  cancelProp = dragProps(canvas, state, schedule)
  clearDrag = windowView(canvas, state, schedule, tap)
  hour.oninput = () => {
    previous = undefined
    adjusting = true
    setHour(Number(hour.value))
    schedule()
  }
  hour.onchange = () => {
    previous = undefined
    adjusting = false
    syncAddress(state.hour)
  }
  hour.onblur = () => {
    previous = undefined
    adjusting = false
  }
  motion.onchange = () => {
    state.reduced = motion.checked
    stop()
    state.opening = 1
    if (state.river) {
      state.river.play = false
      state.wall = state.wide = false
      renderBank()
    }
    syncActions()
    schedule()
  }
  reduced.onchange = () => {
    motion.checked = reduced.matches
    motion.onchange()
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? suspend() : syncAvailability()))
  const observer = new ResizeObserver(syncAvailability)
  observer.observe(canvas)
  page.signal.addEventListener('abort', () => observer.disconnect())
}
window.addEventListener('pagehide', (event) => {
  loader?.cancel()
  cancelProp?.()
  clearDrag?.()
  suspend()
  cached = event.persisted
  if (cached) return
  page.abort({ kind: 'pageClosed' })
  engine?.close()
  engine = undefined
})
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return
  cached = false
  if (!state.panel) return
  if (engine?.available()) engine.configure?.()
  syncAvailability()
})
document.addEventListener('world-ready', start, { once: true })
