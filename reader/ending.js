import { escapeHtml } from '../shared/html.js'

function paragraph(label, text) {
  return `<p><strong>${label}</strong> ${escapeHtml(text)}</p>`
}

function response(item) {
  if (item.kind === 'reflection') return paragraph('Atziņa', item.lesson)
  if (item.kind === 'fact') return paragraph('Atbilde', item.answer)
  if (item.kind === 'life') return paragraph('Piemērs', item.example) + paragraph('Mācība', item.lesson)
  throw Error('Unknown question kind: ' + item.kind)
}

function renderQuestion(item) {
  return `<details>
    <summary>${escapeHtml(item.question)}</summary>
    <div>${response(item)}</div>
  </details>`
}

export function renderEnding({ title, steps, questions }, navigation = '') {
  return `<section id="end" aria-labelledby="ending-title">
    <h2 id="ending-title">${escapeHtml(title)}</h2>
    <ol>${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
    ${questions.map(renderQuestion).join('')}
    ${navigation}</section>`
}
