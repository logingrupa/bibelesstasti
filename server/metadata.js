import { escapeHtml } from '../shared/html.js'
import { readerTitle, shareTitle, selectionPath, versionQuery } from '../shared/links.js'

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

function pageDetails(chapter, selection) {
  if (!chapter)
    return {
      title: 'Bībeles stāsti komiksos',
      description:
        'Lasiet Bībeles stāstus kopā ar bērniem. Pieskarieties panta numuram, lai lasītu Bībeles tekstu. Kartē varat izsekot stāsta varoņu gaitām.',
      path: '',
      alt: 'Bībeles stāsti komiksos',
    }
  const { verseNumber, language } = selection
  const panel = chapter.panels[(verseNumber || 1) - 1]
  const title = shareTitle(chapter, verseNumber, language)
  const description = verseNumber
    ? chapter.verses[language][verseNumber - 1]
    : panel.beats[0].split(/(?<=[.!?])\s/)[0]
  return {
    title,
    description:
      description.length <= 180 ? description : description.slice(0, 180).replace(/\s+\S*$/, '') + '…',
    path: selectionPath(chapter, verseNumber, language),
    alt: title + '. ' + panel.description,
  }
}

function metaTags(attribute, values) {
  return Object.entries(values).map(
    ([name, value]) => `<meta ${attribute}="${name}" content="${escapeHtml(value)}">`,
  )
}

export function socialMetadata(base, chapter, selection, imageVersion = chapter?.assetVersion) {
  const { title, description, path, alt } = pageDetails(chapter, selection)
  const canonical = base + path
  const image = canonical + 'og.jpg' + versionQuery(imageVersion)
  const pageTitle = chapter ? readerTitle(title) : title + ' latviešu valodā'
  return [
    `<title>${escapeHtml(pageTitle)}</title>`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    ...metaTags('name', { description, robots: 'max-image-preview:large' }),
    ...metaTags('property', {
      'og:title': title,
      'og:type': chapter ? 'article' : 'website',
      'og:url': canonical,
      'og:site_name': 'Bībeles stāsti',
      'og:description': description,
      'og:image': image,
      'og:image:width': 1200,
      'og:image:height': 630,
      'og:image:type': 'image/jpeg',
      'og:image:alt': alt,
      'og:locale': 'lv_LV',
    }),
    ...metaTags('name', {
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': alt,
    }),
  ].join('\n')
}
