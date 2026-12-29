export const chapterPattern = /^([a-z][a-z0-9-]*\/[1-9]\d*\/)(?:([1-9]\d*)\/)?(?:(web|kjv)\/)?$/

export function versionQuery(version) {
  return version ? '?v=' + version : ''
}

// A chapter with a 3D story opens there. The drawn comic keeps its own address.
export const storyPath = ({ path, has3dStory }) => (has3dStory ? path + '3d/' : path)

export function selectionPath(chapter, verseNumber, language) {
  const verse = verseNumber ? verseNumber + '/' : ''
  const translation = language === 'lv' ? '' : language + '/'
  return chapter.path + verse + translation
}
export function selectionHash(verseNumber, language) {
  const verse = verseNumber || ''
  const translation = language === 'lv' ? '' : (verse ? '-' : '') + language
  return verse || translation ? '#' + verse + translation : ''
}

export function readSelection(address, chapter, route) {
  const prefix = `#${chapter.slug}-${chapter.number}-`
  const legacy = address.hash.startsWith(prefix)
    ? address.hash.slice(prefix.length).match(/^(\d+)(?:-([abcd])-(lv|web|kjv))?$/)
    : null
  const fragment = address.hash.match(/^#(?:(\d+)(?:-(web|kjv))?|(web|kjv))$/)
  const query = address.searchParams
  const verse = legacy?.[1] ?? fragment?.[1] ?? query.get('verse') ?? route?.[2]
  const style = legacy?.[2] ?? query.get('style') ?? 'c'
  const language = legacy?.[3] ?? fragment?.[2] ?? fragment?.[3] ?? query.get('lang') ?? route?.[3] ?? 'lv'
  if (verse !== undefined && (!/^[1-9]\d*$/.test(verse) || Number(verse) > chapter.panels.length)) return null
  if (!/^[abcd]$/.test(style) || !['lv', 'web', 'kjv'].includes(language)) return null
  return { verseNumber: Number(verse ?? 0), language }
}
export function translationLabel(language) {
  return language === 'lv' ? '' : ' · ' + language.toUpperCase()
}
export function shareTitle(chapter, verseNumber, language) {
  const panel = chapter.panels[verseNumber - 1]
  const title = verseNumber ? panel.title + ' · ' + panel.reference : chapter.title + ' · ' + chapter.heading
  return title + translationLabel(language)
}
export function readerTitle(title) {
  return title + ' | Bībeles stāsti'
}
