import { chapter, findCard, reader, stages, selectElement } from './context.js'
import { escapeHtml } from '../shared/html.js'
export const terms = new Map()
for (const entry of [...chapter.cards, ...chapter.glossary]) {
  for (const form of [entry.name, ...entry.aliases])
    terms.set(form.toLowerCase(), entry.verseNumber ?? entry.key)
}
function escapePattern(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
const dictionaryPattern = new RegExp(
  '(?<![\\p{L}\\p{M}-])(?:' +
    [...terms.keys()]
      .sort((first, second) => second.length - first.length)
      .map(escapePattern)
      .join('|') +
    ')(?![\\p{L}\\p{M}-])',
  'giu',
)
export function linkTerms(element, text) {
  if (!terms.size) {
    element.textContent = text
    return
  }
  const fragment = document.createDocumentFragment()
  let offset = 0
  for (const match of text.matchAll(dictionaryPattern)) {
    const word = match[0]
    const key = terms.get(word.toLowerCase())
    const button = document.createElement('button')
    button.className = 'term'
    button.dataset.entry = key
    button.textContent = word
    button.setAttribute('aria-expanded', 'false')
    fragment.append(text.slice(offset, match.index))
    offset = match.index + word.length
    const punctuation = text.slice(offset).match(/^[.,!?:;”"]+/)?.[0]
    if (punctuation) {
      const group = document.createElement('span')
      group.className = 'punctuated'
      group.append(button, punctuation)
      fragment.append(group)
      offset += punctuation.length
    } else fragment.append(button)
  }
  fragment.append(text.slice(offset))
  element.replaceChildren(fragment)
}

export function findEntry(key) {
  return chapter.glossary.find((entry) => entry.key === key) || findCard(Number(key))
}
export function renderDefinition(item) {
  return `<div role="status"><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.about)}</p></div>`
}
export let activeTerm
export function dismissTerm(restore = false) {
  if (!activeTerm) return
  const button = activeTerm
  activeTerm = null
  button.setAttribute('aria-expanded', 'false')
  button.removeAttribute('aria-controls')
  selectElement('#explanation').remove()
  if (restore) button.focus({ preventScroll: true })
  stages.update()
}
export function showDefinition(button) {
  const same = activeTerm === button
  const before = button.getBoundingClientRect().top
  dismissTerm()
  if (!same) {
    const item = findEntry(button.dataset.entry)
    const note = document.createElement('aside')
    note.id = 'explanation'
    note.className = 'annotation'
    note.setAttribute('aria-label', item.name)
    note.innerHTML = `<button data-dismiss aria-label="Aizvērt skaidrojumu">×</button>
    ${renderDefinition(item)}
    ${item.verseNumber ? '<button data-preview="' + item.verseNumber + '">Apskatīt kartīti →</button>' : ''}`
    const anchor = button.closest('.quotation') || button.closest('.beat,blockquote')
    anchor.after(note)
    activeTerm = button
    button.setAttribute('aria-expanded', 'true')
    button.setAttribute('aria-controls', note.id)
  }
  const bounds = reader.getBoundingClientRect()
  const change = button.getBoundingClientRect().top - before
  if (reader.scrollTop > 0) reader.scrollTop += change
  if (same) return
  const noteBounds = selectElement('#explanation').getBoundingClientRect()
  if (noteBounds.bottom > bounds.bottom)
    reader.scrollTop += Math.min(noteBounds.bottom - bounds.bottom + 16, noteBounds.top - bounds.top - 8)
  stages.update()
}
reader.addEventListener(
  'toggle',
  (event) => {
    if (!event.target.open && event.target.contains(activeTerm)) dismissTerm()
  },
  true,
)
