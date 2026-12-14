import { chapterPattern, readSelection, selectionHash, selectionPath } from './links.js'

const marker = document.querySelector('meta[name="library-root"]')
const libraryRoot = /^https?:$/.test(location.protocol) ? marker?.content : null

export function updateNavigation() {
  if (!libraryRoot) return
  for (const link of document.querySelectorAll('a[data-chapter]')) {
    link.href = libraryRoot + link.dataset.chapter
  }
}

export function currentSelection(chapter) {
  const address = new URL(location.href)
  const route = libraryRoot ? chapterPattern.exec(address.pathname.slice(libraryRoot.length)) : null
  return readSelection(address, chapter, route)
}

export function readerAddress(chapter, verseNumber, language, sharing = false) {
  if (libraryRoot) {
    const root = sharing && marker.dataset.public ? marker.dataset.public : libraryRoot
    return new URL(root + selectionPath(chapter, verseNumber, language), location.origin).href
  }
  const address = new URL(location.href)
  address.search = ''
  address.hash = selectionHash(verseNumber, language)
  return address.href
}
