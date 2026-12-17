import {
  chapter,
  connectStages,
  reader,
  gear,
  menu,
  state,
  verseReference,
  selectElement,
  stages,
} from './context.js'
import { renderStory, updateVerseText } from './story.js'
import { scheduleClock, resumeWeather, updateLocalTime } from './conditions.js'
import { share } from './share.js'
import { showOptions } from './settings.js'
import { showContents } from './contents.js'
import { sheet, removeSheet } from './sheet.js'
import { manageStages } from './scene/stages.js'
import { updateCardBadges, openCard, closeCard, cardView } from './cards/cards.js'
import { openAtlas, openDrawing } from './open-atlas.js'
import { showAlbum, selectEntry } from './cards/album.js'
import { showDefinition, dismissTerm, activeTerm } from './terms.js'
import { currentSelection, readerAddress, updateNavigation } from '../shared/navigation.js'
import { readerTitle, selectionHash, shareTitle } from '../shared/links.js'
const sceneLinks = document.querySelectorAll('#world, #messenger')
const { panels } = chapter
function savePosition(verseNumber, chapterRoot = false) {
  state.currentVerse = verseNumber
  selectElement('#position').textContent = verseReference(verseNumber)
  const selection = chapterRoot ? 0 : verseNumber
  for (const link of sceneLinks) link.hash = selectionHash(selection, state.language)
  if (embedded) return
  try {
    const path = readerAddress(chapter, selection, state.language)
    if (path !== location.href) history.replaceState(null, '', path)
    document.title = readerTitle(shareTitle(chapter, selection, state.language))
  } catch {
    return
  }
}
function scrollToPanel(verseNumber, chapterRoot = false) {
  const article = selectElement('#p' + verseNumber)
  reader.scrollTop += article.getBoundingClientRect().top - reader.getBoundingClientRect().top
  savePosition(verseNumber, chapterRoot)
}
function goToVerse(verseNumber, keepSheet = false) {
  if (!panels[verseNumber - 1]) return
  if (!keepSheet) removeSheet(true)
  scrollToPanel(verseNumber)
  stages.update()
}
function updatePauseButton() {
  selectElement('main').classList.toggle('paused', state.paused)
  const button = selectElement('#pause')
  button.textContent = state.paused ? '▶' : 'Ⅱ'
  button.setAttribute('aria-label', state.paused ? 'Atsākt kustību' : 'Apturēt kustību')
}
const embedded =
  window.self !== window.top ||
  getComputedStyle(document.documentElement).getPropertyValue('--background') !== ''
function fitViewport() {
  const height = embedded ? 735 : innerHeight - reader.getBoundingClientRect().top
  reader.style.setProperty('--view', height + 'px')
  reader.style.height = 'var(--view)'
}
const start = currentSelection(chapter)
if (start) state.language = start.language
renderStory()
updateNavigation()
updateCardBadges()
fitViewport()
let width = innerWidth
window.addEventListener('resize', () => {
  fitViewport()
  if (width !== innerWidth) goToVerse(state.currentVerse, true)
  width = innerWidth
})

updatePauseButton()
const initial = start?.verseNumber || 1
scrollToPanel(initial, !start?.verseNumber)
connectStages(
  manageStages(reader, state, sheet, (verseNumber) => {
    if (verseNumber !== state.currentVerse) savePosition(verseNumber)
  }),
)
scheduleClock()
resumeWeather()
document.addEventListener('visibilitychange', updateLocalTime)
window.addEventListener('pageshow', updateLocalTime)
function showMenu(open, restore = false) {
  menu.hidden = !open
  gear.setAttribute('aria-expanded', String(open))
  if (restore) gear.focus({ preventScroll: true })
}
function dismissOutside({ target }) {
  if (!menu.hidden && !target.closest('#tools')) showMenu(false)
  if (sheet.isConnected && !sheet.contains(target)) removeSheet()
}
document.addEventListener('focusin', dismissOutside)
document.addEventListener('click', (event) => {
  dismissOutside(event)
  const button = event.target.closest('button')
  if (!button) return
  if (button === gear) return showMenu(menu.hidden)
  if (button.id === 'atlas') {
    showMenu(false)
    return openAtlas(button)
  }
  if (menu.contains(button)) showMenu(false, true)
  if (button.id === 'contents') showContents()
  if (button.id === 'settings') showOptions()
  const actions = button.dataset
  if (actions.map !== undefined) return actions.map ? openAtlas(button, actions.map) : openDrawing(gear)
  if (button.id === 'pause') {
    state.paused = !state.paused
    updatePauseButton()
    stages.update()
  }
  if (actions.go) {
    if (cardView.open) closeCard()
    goToVerse(Number(actions.go))
  }
  if (button.id === 'album') showAlbum()
  if (actions.closeSheet !== undefined) removeSheet(true)
  if (actions.reveal) {
    const active = button.getAttribute('aria-pressed') !== 'true'
    button.setAttribute('aria-pressed', String(active))
    document.getElementById(actions.reveal).hidden = !active
    button.closest('article').classList.toggle('revealed', active)
  }
  if (actions.card || actions.preview) openCard(button)
  if (actions.entry) {
    if (sheet.contains(button)) selectEntry(button)
    else showDefinition(button)
  }
  if (actions.dismiss !== undefined) dismissTerm(true)
  if (actions.share !== undefined) share(Number(actions.share))
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return
  if (!menu.hidden) showMenu(false, true)
  else if (sheet.isConnected) removeSheet(true)
  else if (activeTerm) dismissTerm(true)
})
document.addEventListener('change', (event) => {
  if (!event.target.matches('.lang')) return
  const anchor = selectElement('#p' + state.currentVerse)
  const top = anchor.getBoundingClientRect().top
  state.language = event.target.value
  updateVerseText()
  reader.scrollTop += anchor.getBoundingClientRect().top - top
  savePosition(state.currentVerse)
  stages.update()
})
window.addEventListener('hashchange', () => {
  const selection = currentSelection(chapter)
  if (!selection) return
  state.language = selection.language
  updateVerseText()
  goToVerse(selection.verseNumber || 1)
})
