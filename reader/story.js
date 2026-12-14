import { renderPanel } from './panel.js'
import { chapter, reader, state, selectElement } from './context.js'
import { activeTerm, dismissTerm, linkTerms } from './terms.js'
import { escapeHtml } from '../shared/html.js'
const shareIcon = selectElement('#gear-menu [data-share] svg').outerHTML
const { sections, panels, verses, ending } = chapter
export function updateVerseText() {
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
        .map((panel) => renderPanel(chapter, panel, shareIcon))
        .join('')}</section>`
    })
    .join('')
  reader.innerHTML = html + chapterEnding()
  selectElement('#end').addEventListener('toggle', revealAnswer, true)
  for (const line of reader.querySelectorAll('.beat')) linkTerms(line, line.textContent)
  updateVerseText()
}
