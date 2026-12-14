import { chapter, stages } from '../context.js'
import { sheet, showSheet } from '../sheet.js'
import { escapeHtml } from '../../shared/html.js'
import { terms, findEntry, renderDefinition } from '../terms.js'
import { mountCard, collectedCards, renderCardThumbnail } from './cards.js'
const { glossary, cards } = chapter
function revealEntry(button) {
  const list = sheet.querySelector('.registry')
  const bounds = list.getBoundingClientRect()
  const buttonBounds = button.getBoundingClientRect()
  if (buttonBounds.top < bounds.top + 5) list.scrollTop += buttonBounds.top - bounds.top - 5
  else if (buttonBounds.bottom > bounds.bottom - 5) list.scrollTop += buttonBounds.bottom - bounds.bottom + 5
}
export function selectEntry(button) {
  const item = findEntry(button.dataset.entry)
  const pane = sheet.querySelector('.card-page')
  sheet.querySelector('[data-entry][aria-pressed=true]')?.setAttribute('aria-pressed', 'false')
  button.setAttribute('aria-pressed', 'true')
  sheet.classList.add('split')
  pane.setAttribute('aria-label', item.name)
  pane.replaceChildren()
  pane.scrollTop = 0
  if (item.verseNumber) mountCard(pane, item)
  else {
    pane.innerHTML = `<div class="annotation">${renderDefinition(item)}</div>`
    stages.setCard()
    pane.focus({ preventScroll: true })
  }
  revealEntry(button)
}
function filterEntries() {
  const search = sheet.querySelector('input')
  const buttons = [...sheet.querySelectorAll('[data-entry]')]
  const normalizeSearchText = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const forms = Object.create(null)
  for (const [term, key] of terms) (forms[key] ??= []).push(term)
  const keys = buttons.map((button) =>
    normalizeSearchText([button.textContent, ...(forms[button.dataset.entry] ?? [])].join(' ')),
  )
  search.oninput = () => {
    const query = normalizeSearchText(search.value.trim())
    buttons.forEach((button, index) => (button.hidden = !keys[index].includes(query)))
    sheet.querySelector('#no-match').hidden = buttons.some((button) => !button.hidden)
    sheet.querySelector('.registry').scrollTop = 0
  }
}
export function showAlbum() {
  const words = [...glossary].sort((first, second) => first.name.localeCompare(second.name, 'lv'))
  showSheet(
    `Vārdnīca un kolekcija · ${collectedCards.size} / ${cards.length}`,
    `<div class="sheet-panes">
 <div class="card-page" role="region" tabindex="-1"></div>
 <div class="registry">
 <div class="marks" aria-hidden="true">${cards.map((card) => `<i class="${collectedCards.has(card.verseNumber) ? 'lit' : ''}"></i>`).join('')}</div>
 ${cards.length ? '<p class="collect-hint">Pieskaries ✦ komiksā, lai iegūtu kartīti.</p>' : ''}
 <input type="search" aria-label="Meklēt vārdnīcā" placeholder="Meklēt vārdu vai kartīti">
 <div class="album">${cards.map(renderCardThumbnail).join('')}</div>
 <div class="terms">
 <h3>Vārdnīca</h3>
 ${words.map((entry) => `<button aria-pressed="false" data-entry="${entry.key}">${escapeHtml(entry.name)}</button>`).join('')}
 </div>
 <p hidden id="no-match" role="status">Nekas nav atrasts.</p></div></div>
 `,
  )
  for (const illustration of sheet.querySelectorAll('.crop svg')) illustration.pauseAnimations()
  filterEntries()
}
