import { escapeHtml } from '../shared/html.js'
import { mapButton } from './map-button.js'
function renderBeats({ beats, speaker }) {
  return beats.map((text, index) => {
    if (/^["“][^"“”]+["”]$/.test(text)) {
      const label = speaker ? '<small>' + escapeHtml(speaker) + '</small>' : ''
      return `<div class="quotation">${label}<p class="beat">${escapeHtml(text)}</p></div>`
    }
    const kind = index === 0 && text.length <= 75 ? 'accent' : ''
    return `<p class="beat ${kind}">${escapeHtml(text)}</p>`
  })
}
function discoveryButton({ verseNumber, discovery }) {
  if (!discovery) return ''
  const { question, answer } = discovery
  return `<button data-reveal="hint${verseNumber}" aria-pressed="false" aria-controls="hint${verseNumber}">${escapeHtml(question)}</button>
 <p class="hint" role="status" id="hint${verseNumber}" hidden>${escapeHtml(answer)}</p>`
}
function titleBlock(chapter) {
  const title = escapeHtml(chapter.title)
  const compact = chapter.title.length > 15
  return `<div class="title"><small>${escapeHtml(chapter.name.toLocaleUpperCase('lv') + ' · ' + chapter.number + '. NODAĻA')}</small><h1${compact ? ' class="long-title"' : ''}>${compact ? title : title.replace(' ', '<br>')}</h1></div>`
}
export function renderPanel(chapter, panel, shareIcon) {
  const { verseNumber, description, scene, openingLines = 0 } = panel
  const lines = renderBeats(panel)
  const wrap = panel.layout === 'vignette'
  const layout = openingLines ? 'spread' : (panel.layout ?? '')
  const kind = panel.actor ? 'portrait' : 'vista'
  const first = verseNumber === 1
  const frame = `<div class="frame">
 <div role="img" aria-label="${escapeHtml(description)}" class="picture"></div>
 ${first ? titleBlock(chapter) : ''}
 ${discoveryButton(panel)}
 ${panel.hasCard ? `<button class="secret" data-card="${verseNumber}"><span>✦</span></button>` : ''}
 </div>`
  const lead =
    verseNumber === 1
      ? `<div class="words opening"><p class="epigraph">${escapeHtml(chapter.epigraph)}</p>${lines.shift()}</div>`
      : ''
  const opening = openingLines
    ? '<div class="words opening">' + lines.slice(0, openingLines).join('') + '</div>'
    : ''
  return `<article id="p${verseNumber}" class="${kind} ${scene}${first ? ' title-panel' : ''} ${layout}" data-n="${verseNumber}">
 ${opening}${wrap ? '' : frame}${lead}
 <div class="words closing">
 ${wrap ? frame : ''}${lines.slice(openingLines).join('')}
 <div class="source">
 <details><summary>${escapeHtml(panel.reference)}</summary><blockquote></blockquote></details>
 ${mapButton(panel.mapKey)}
 <button data-share="${verseNumber}" aria-label="Dalīties ar ${verseNumber}. pantu">${shareIcon}</button></div>
 </div></article>`
}
