import { escapeHtml } from '../shared/html.js'

export function mapButton(key, label = 'Karte') {
  if (key === undefined) return ''
  return `<button data-map="${escapeHtml(key)}" aria-haspopup="dialog">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17"/></svg>
    ${escapeHtml(label)}</button>`
}
