import { chapterPattern, readSelection, selectionHash, selectionPath } from './links.js'

const marker = document.querySelector('meta[name="library-root"]')
const online = /^https?:$/.test(location.protocol)
const libraryRoot = online ? marker?.content : null

export function libraryAddress() {
  if (!online) return null
  if (marker?.dataset.public) return marker.dataset.public
  const address = new URL(libraryRoot || location.href, location.origin)
  address.search = ''
  address.hash = ''
  return address.href
}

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
  if (sharing && !online) return null
  if (libraryRoot) {
    const root = sharing ? libraryAddress() : libraryRoot
    return new URL(root + selectionPath(chapter, verseNumber, language), location.origin).href
  }
  const address = new URL(location.href)
  address.search = ''
  address.hash = selectionHash(verseNumber, language)
  return address.href
}
