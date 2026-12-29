import { createCanvas } from '@napi-rs/canvas'
import { drawIllustration } from '../shared/illustration.js'
import { escapeHtml } from '../shared/html.js'
import { storyPath, versionQuery } from '../shared/links.js'

export async function renderThumbnail(chapter) {
  const panel = chapter.panels[0]
  const canvas = createCanvas(800, 1000)
  const context = canvas.getContext('2d')
  await drawIllustration(context, panel, chapter, [0, 0, 800, 1000])
  return canvas.encode('webp', 87)
}
// The reading link covers the whole card.
function renderCard(chapter, index) {
  const { title, number, path, panels, libraryDescription, assetVersion, has3dStory } = chapter
  const story = storyPath(chapter)
  const action = has3dStory ? 'Lasīt 3D' : 'Lasīt kopā'
  return `<article class="card">
 <img src="${path}cover.webp${versionQuery(assetVersion)}" alt="" width="800" height="1000" loading="${index ? 'lazy' : 'eager'}">
 <span class="number">${number}. nodaļa</span>
 <div class="copy">
 <h3>${escapeHtml(title)}</h3>
 <p>${escapeHtml(libraryDescription ?? panels[0].beats[0])}</p>
 <div class="actions">
 <a class="read" href="${story}index.html" data-chapter="${story}" aria-label="${action}: ${number}. nodaļa, ${escapeHtml(title)}"><span class="label">${action} <span aria-hidden="true">→</span></span></a>
 </div>
 </div></article>`
}
export function renderLibrary(template, chapters) {
  const books = Map.groupBy(chapters, (chapter) => chapter.slug)
  const sections = Array.from(
    books.values(),
    (entries) => `<section>
 <h2>${escapeHtml(entries[0].name)}</h2>
 <div class="shelf">${entries.map(renderCard).join('\n')}</div>
 </section>`,
  )
  return template.replace('{{books}}', () => sections.join('\n'))
}
