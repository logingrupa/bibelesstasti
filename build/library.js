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
function renderLink({ title, number, path, panels, libraryDescription, assetVersion }, index) {
  return `<a href="${path}index.html" data-chapter="${path}">
 <img src="${path}cover.webp${versionQuery(assetVersion)}" alt="" width="800" height="1000" loading="${index ? 'lazy' : 'eager'}">
 <span class="number">${number}. nodaļa</span>
 <div class="copy">
 <h3>${escapeHtml(title)}</h3>
 <p>${escapeHtml(libraryDescription ?? panels[0].beats[0])}</p>
 <span class="read">Lasīt kopā <span aria-hidden="true">→</span></span>
 </div></a>`
}
export function renderLibrary(template, chapters) {
  const books = Map.groupBy(chapters, (chapter) => chapter.slug)
  const sections = Array.from(
    books.values(),
    (entries) => `<section>
 <h2>${escapeHtml(entries[0].name)}</h2>
 <div class="shelf">${entries.map(renderLink).join('\n')}</div>
 </section>`,
  )
  return template.replace('{{books}}', () => sections.join('\n'))
}
