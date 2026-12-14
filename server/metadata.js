import { escapeHtml } from '../shared/html.js'
import { shareTitle, selectionQuery } from '../shared/links.js'

export function publicAddress(value) {
  const base = new URL(value)
  if (
    !['https:', 'http:'].includes(base.protocol) ||
    base.username ||
    base.password ||
    base.search ||
    base.hash
  )
    throw Error('Invalid PUBLIC_URL')
  if (!base.pathname.endsWith('/')) base.pathname += '/'
  return base.href
}

export function socialMetadata(base, chapter, selection) {
  const { verseNumber, language } = selection
  const query = selectionQuery(verseNumber, selection)
  const title = shareTitle(chapter, verseNumber)
  const root = base + chapter.path
  const canonical = root + query
  const description = verseNumber
    ? chapter.verses[language][verseNumber - 1]
    : chapter.panels[0].beats[0].split(/(?<=[.!?])\s/)[0]
  const properties = {
    'og:title': title,
    'og:type': 'article',
    'og:url': canonical,
    'og:site_name': 'Bībeles stāsti',
    'og:description': description,
    'og:image': root + 'og.png' + query,
    'og:image:width': 1200,
    'og:image:height': 630,
    'og:image:type': 'image/png',
    'og:image:alt': title,
    'og:locale': 'lv_LV',
  }
  const tags = Object.entries(properties).map(
    ([name, value]) => `<meta property="${name}" content="${escapeHtml(value)}">`,
  )
  return [
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    ...tags,
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n')
}
