import { escapeHtml } from '../shared/html.js'
import { storyPath, versionQuery } from '../shared/links.js'
import { mapButton } from '../reader/map-button.js'

export function navigationLinks(chapters, index) {
  const links = ['<a data-chapter="" href="../../index.html">Visi stāsti</a>']
  for (const [chapter, direction] of [
    [chapters[index - 1], 'Iepriekšējā'],
    [chapters[index + 1], 'Nākamā'],
  ]) {
    if (!chapter) continue
    links.push(
      `<a data-chapter="${storyPath(chapter)}" href="../../${storyPath(chapter)}index.html">${direction} nodaļa · ${escapeHtml(chapter.label)}</a>`,
    )
  }
  return links.join('\n')
}
export function renderChapterPage(template, chapter, links, readerVersion) {
  const values = {
    title: escapeHtml(chapter.title + ' | ' + chapter.label),
    heading: escapeHtml(chapter.heading),
    links,
    chapterPath: chapter.path,
    versionQuery: versionQuery(chapter.assetVersion),
    readerVersion: versionQuery(readerVersion),
    atlasButton: chapter.geography
      ? `<button id="atlas" aria-haspopup="dialog" aria-label="Atvērt interaktīvo karti" title="Interaktīvā karte">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m17 5-3 9-9 4 4-9Z"/><path fill="currentColor" d="m17 5-3 9-5-5Z"/></svg>Karte</button>`
      : '',
    mapButton: chapter.geography ? mapButton('', 'Zīmētā karte') : '',
    messengerLink: chapter.hasMessenger
      ? `<a id="messenger" href="../../${chapter.path}messenger.html">Eņģelis Bohimā · 3D īsfilma</a>`
      : '',
    worldLink: chapter.hasWorld
      ? `<a id="world" href="../../${chapter.path}world.html">Skatīt ainu 3D</a>`
      : '',
    storyLink: chapter.has3dStory
      ? `<a data-chapter="${chapter.path}3d/" href="../../${chapter.path}3d/index.html">Lasīt 3D</a>`
      : '',
    albumVisibility: chapter.cards.length || chapter.glossary.length ? '' : 'hidden',
  }
  return template.replace(/{{(\w+)}}/g, (placeholder, key) => values[key] ?? placeholder)
}
