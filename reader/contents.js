import { chapter, state } from './context.js'
import { showPage } from './sheet.js'
import { escapeHtml } from '../shared/html.js'
export function showContents() {
  const sections = chapter.sections.map(({ firstVerse, lastVerse, title, introduction }) => {
    const buttons = chapter.panels
      .slice(firstVerse - 1, lastVerse)
      .map(
        ({ verseNumber }) =>
          `<button data-go="${verseNumber}" aria-current="${state.currentVerse === verseNumber}">${verseNumber}</button>`,
      )
    return `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(introduction)}</p><div class="jump">${buttons.join('')}</div>`
  })
  showPage(chapter.title, sections.join(''))
}
