import { chapter, state, menu } from './context.js'
import { sheet, showPage } from './sheet.js'
import { cardView } from './cards/cards.js'
import { selectionQuery, shareTitle } from '../shared/links.js'
function comicLink(verseNumber) {
  if (!/^https?:$/.test(location.protocol)) return null
  const base = document.querySelector('link[rel="canonical"]')?.href ?? location.href
  return new URL(selectionQuery(verseNumber, state), base).href
}
export async function share(verseNumber) {
  const { panels, verses } = chapter
  const title = shareTitle(chapter, verseNumber)
  const text = verseNumber ? verses[state.language][verseNumber - 1] : panels[0].beats[0]
  const url = comicLink(verseNumber)
  const page = sheet.firstElementChild,
    verse = state.currentVerse
  const changed = () =>
    page !== sheet.firstElementChild || verse !== state.currentVerse || cardView.open || !menu.hidden
  const payload = { title, text }
  if (url) payload.url = url
  try {
    if (navigator.share) {
      await navigator.share(payload)
      return
    }
  } catch (error) {
    if (error.name === 'AbortError') return
  }
  if (changed()) return
  const full = [title, text, url].filter(Boolean).join('\n')
  let copied = false
  try {
    await navigator.clipboard.writeText(full)
    copied = true
  } catch {
    copied = false
  }
  if (changed()) return
  showPage(
    copied ? 'Nokopēts' : 'Dalīties',
    `<p>${url ? 'Komiksa saite' : 'Šai kopijai nav publiskas adreses. Vari nosūtīt tekstu.'}</p><textarea aria-label="Kopīgojamais teksts" readonly></textarea>`,
  )
  const area = sheet.querySelector('textarea')
  area.value = full
  area.focus({ preventScroll: true })
  area.select()
}
