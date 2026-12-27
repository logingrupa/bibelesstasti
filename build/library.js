import { createCanvas } from '@napi-rs/canvas'
import { drawIllustration } from '../shared/illustration.js'
import { escapeHtml } from '../shared/html.js'
import { versionQuery } from '../shared/links.js'

export async function renderThumbnail(chapter) {
  const panel = chapter.panels[0]
  const canvas = createCanvas(800, 1000)
  const context = canvas.getContext('2d')
  await drawIllustration(context, panel, chapter, [0, 0, 800, 1000])
  return canvas.encode('webp', 87)
}
function renderStoryLink({ path, title, has3dStory }) {
  if (!has3dStory) return ''
  return `<a class="story-3d" href="${path}3d/index.html" data-chapter="${path}3d/" aria-label="3D stāsts: ${escapeHtml(title)}">3D</a>`
}
// The reading link covers the whole card. The 3D link lies above it.
function renderCard(chapter, index) {
  const { title, number, path, panels, libraryDescription, assetVersion } = chapter
  return `<article class="card">
 <img src="${path}cover.webp${versionQuery(assetVersion)}" alt="" width="800" height="1000" loading="${index ? 'lazy' : 'eager'}">
 <span class="number">${number}. nodaļa</span>
 <div class="copy">
 <h3>${escapeHtml(title)}</h3>
 <p>${escapeHtml(libraryDescription ?? panels[0].beats[0])}</p>
 <div class="actions">
 <a class="read" href="${path}index.html" data-chapter="${path}" aria-label="Lasīt kopā: ${number}. nodaļa, ${escapeHtml(title)}"><span class="label">Lasīt kopā <span aria-hidden="true">→</span></span></a>
 ${renderStoryLink(chapter)}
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
