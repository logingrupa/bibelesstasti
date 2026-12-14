import { gear, stages, selectElement } from './context.js'
import { escapeHtml } from '../shared/html.js'
export const sheet = document.createElement('aside')
sheet.className = 'collection-page'
sheet.tabIndex = -1
sheet.setAttribute('aria-labelledby', 'sheet-title')

export function showSheet(title, content) {
  sheet.classList.remove('split')
  sheet.innerHTML = `<h2 id="sheet-title">${escapeHtml(title)}</h2>
 ${content}
 <footer><button data-close-sheet aria-label="Aizvērt">×</button></footer>`
  if (!sheet.isConnected) selectElement('main').append(sheet)
  sheet.focus({ preventScroll: true })
  stages.setCard()
}

export function removeSheet(restore = false) {
  if (!sheet.isConnected) return
  sheet.remove()
  sheet.replaceChildren()
  stages.setCard()
  if (restore) gear.focus({ preventScroll: true })
}
export function showPage(title, html) {
  showSheet(title, '<div class="sheet-body">' + html + '</div>')
}
