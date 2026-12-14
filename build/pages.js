import { escapeHtml } from '../shared/html.js'
import { mapButton } from '../reader/map-button.js'

export function navigationLinks(chapters, index) {
  const links = ['<a data-chapter="" href="../../index.html">Visi stāsti</a>']
  for (const [chapter, direction] of [
    [chapters[index - 1], 'Iepriekšējā'],
    [chapters[index + 1], 'Nākamā'],
  ]) {
    if (!chapter) continue
    links.push(
      `<a data-chapter="${chapter.path}" href="../../${chapter.path}index.html">${direction} nodaļa · ${escapeHtml(chapter.label)}</a>`,
    )
  }
  return links.join('\n')
}
export function renderChapterPage(template, chapter, links) {
  const values = {
    title: escapeHtml(chapter.title + ' | ' + chapter.label),
    heading: escapeHtml(chapter.heading),
    links,
    chapterPath: chapter.path,
    mapButton: chapter.geography ? mapButton('', 'Stāsta karte') : '',
    albumVisibility: chapter.cards.length || chapter.glossary.length ? '' : 'hidden',
  }
  return template.replace(/{{(\w+)}}/g, (placeholder, key) => values[key] ?? placeholder)
}
