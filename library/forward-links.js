import { updateNavigation } from '../shared/navigation.js'
import { legacyChapterPath, hasLegacyQuery } from '../shared/legacy.js'

updateNavigation()
window.addEventListener('hashchange', forwardSelection)
forwardSelection()
function forwardSelection() {
  const address = new URL(location.href)
  const selection = address.hash.match(/^#([a-z][a-z0-9-]*)-(\d+)-\d+(?:-[abcd]-(?:lv|web|kjv))?$/)
  const path = selection
    ? `${selection[1]}/${selection[2]}/`
    : hasLegacyQuery(address)
      ? legacyChapterPath
      : null
  if (path) {
    const chapter = Array.from(document.links).find((link) => link.dataset.chapter === path)
    if (chapter) location.replace(chapter.href + address.search + address.hash)
  }
}
