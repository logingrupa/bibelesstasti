export function selectionHash(chapter, verseNumber, language) {
  return `#${chapter.slug}-${chapter.number}-${verseNumber}-c-${language}`
}
export function readSelection(address, chapter) {
  const prefix = `#${chapter.slug}-${chapter.number}-`
  const fragment = address.hash.startsWith(prefix)
    ? address.hash.slice(prefix.length).match(/^(\d+)(?:-([abcd])-(lv|web|kjv))?$/)
    : null
  const query = address.searchParams
  const verse = fragment?.[1] ?? query.get('verse')
  const style = fragment?.[2] ?? query.get('style') ?? 'c'
  const language = fragment?.[3] ?? query.get('lang') ?? 'lv'
  if (verse !== null && (!/^[1-9]\d*$/.test(verse) || Number(verse) > chapter.panels.length)) return null
  if (!/^[abcd]$/.test(style) || !['lv', 'web', 'kjv'].includes(language)) return null
  return { verseNumber: Number(verse), language }
}
export function selectionQuery(verseNumber, { language }) {
  const params = new URLSearchParams()
  if (verseNumber) params.set('verse', verseNumber)
  params.set('style', 'c')
  params.set('lang', language)
  return '?' + params
}
export function shareTitle(chapter, verseNumber) {
  return verseNumber
    ? chapter.panels[verseNumber - 1].title + ' · ' + chapter.label + ':' + verseNumber
    : chapter.title + ' · ' + chapter.heading
}
