import { chapter, reader, findCard, state, verseReference, selectElement } from './context.js'
import { activeTerm, dismissTerm, linkTerms } from './terms.js'
import { escapeHtml } from '../shared/html.js'
const shareIcon = selectElement('#gear-menu [data-share] svg').outerHTML
const { sections, panels, verses, epigraph, ending } = chapter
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
function titleBlock() {
  const title = escapeHtml(chapter.title)
  const compact = chapter.title.length > 15
  return `<div class="title"><small>${escapeHtml(chapter.name.toLocaleUpperCase('lv') + ' · ' + chapter.number + '. NODAĻA')}</small><h1${compact ? ' class="long-title"' : ''}>${compact ? title : title.replace(' ', '<br>')}</h1></div>`
}
function panelMarkup(panel) {
  const { verseNumber, description, scene, openingLines = 0 } = panel
  const lines = renderBeats(panel)
  const wrap = panel.layout === 'vignette'
  const layout = openingLines ? 'spread' : (panel.layout ?? '')
  const kind = panel.actor ? 'portrait' : 'vista'
  const first = verseNumber === 1
  const frame = `<div class="frame">
 <div role="img" aria-label="${escapeHtml(description)}" class="picture"></div>
 ${first ? titleBlock() : ''}
 ${discoveryButton(panel)}
 ${findCard(verseNumber) ? `<button class="secret" data-card="${verseNumber}"><span>✦</span></button>` : ''}
 </div>`
  const lead =
    verseNumber === 1
      ? `<div class="words opening"><p class="epigraph">${escapeHtml(epigraph)}</p>${lines.shift()}</div>`
      : ''
  const opening = openingLines
    ? '<div class="words opening">' + lines.slice(0, openingLines).join('') + '</div>'
    : ''
  return `<article id="p${verseNumber}" class="${kind} ${scene}${first ? ' title-panel' : ''} ${layout}" data-n="${verseNumber}">
 ${opening}${wrap ? '' : frame}${lead}
 <div class="words closing">
 ${wrap ? frame : ''}${lines.slice(openingLines).join('')}
 <div class="source">
 <details><summary>${escapeHtml(verseReference(verseNumber))}</summary><blockquote></blockquote></details>
 <button data-share="${verseNumber}" aria-label="Dalīties ar ${verseNumber}. pantu">${shareIcon}</button></div>
 </div></article>`
}
export function syncVerses() {
  if (activeTerm?.closest('details')) dismissTerm()
  reader.querySelectorAll('article blockquote').forEach((quote, index) => {
    if (state.language === 'lv') linkTerms(quote, verses.lv[index])
    else quote.textContent = verses[state.language][index]
    quote.lang = state.language === 'lv' ? 'lv' : 'en'
  })
}

function chapterEnding() {
  const { title, steps, questions } = ending
  return `<section id="end" aria-labelledby="ending-title">
   <h2 id="ending-title">${escapeHtml(title)}</h2>
   <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
   ${questions
     .map(
       ({ question, example, lesson }) => `<details>
     <summary>${escapeHtml(question)}</summary>
     <div><p><strong>Piemērs</strong> ${escapeHtml(example)}</p>
     <p><strong>Mācība</strong> ${escapeHtml(lesson)}</p></div>
   </details>`,
     )
     .join('')}
 ${chapter.navigation}</section>`
}
function revealAnswer(event) {
  if (!event.target.open) return
  const answer = event.target.getBoundingClientRect()
  const view = reader.getBoundingClientRect()
  if (answer.bottom > view.bottom)
    reader.scrollTop += Math.min(answer.bottom - view.bottom + 12, Math.max(0, answer.top - view.top))
}

export function renderStory() {
  const html = sections
    .map(({ firstVerse, lastVerse, title }) => {
      return `<section aria-label="${escapeHtml(title)}">${panels
        .slice(firstVerse - 1, lastVerse)
        .map(panelMarkup)
        .join('')}</section>`
    })
    .join('')
  reader.innerHTML = html + chapterEnding()
  selectElement('#end').addEventListener('toggle', revealAnswer, true)
  for (const line of reader.querySelectorAll('.beat')) linkTerms(line, line.textContent)
  syncVerses()
}
