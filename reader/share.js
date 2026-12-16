import { chapter, state, menu } from './context.js'
import { sheet, showPage } from './sheet.js'
import { shareContent } from '../shared/share.js'
import { readerAddress } from '../shared/navigation.js'
import { shareTitle } from '../shared/links.js'
export async function share(verseNumber) {
  const { panels, verses } = chapter
  const { language, currentVerse } = state
  const title = shareTitle(chapter, verseNumber, language)
  const text = verseNumber ? verses[language][verseNumber - 1] : panels[0].beats[0]
  const url = readerAddress(chapter, verseNumber, language, true)
  const page = sheet.firstElementChild
  const changed = () =>
    page !== sheet.firstElementChild ||
    currentVerse !== state.currentVerse ||
    language !== state.language ||
    !menu.hidden
  const payload = { title, text }
  if (url) payload.url = url
  const full = [title, text, url].filter(Boolean).join('\n')
  const fallback = await shareContent(payload, full, changed)
  if (!fallback) return
  showPage(
    fallback.copied ? 'Nokopēts' : 'Dalīties',
    `<p>${url ? 'Komiksa saite' : 'Šai kopijai nav publiskas adreses. Vari nosūtīt tekstu.'}</p><textarea aria-label="Kopīgojamais teksts" readonly></textarea>`,
  )
  const area = sheet.querySelector('textarea')
  area.value = full
  area.focus({ preventScroll: true })
  area.select()
}
