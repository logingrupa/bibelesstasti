import { libraryAddress, updateNavigation } from '../shared/navigation.js'
import { shareContent } from '../shared/share.js'
import { legacyChapterPath, hasLegacyQuery } from '../shared/legacy.js'

updateNavigation()
window.addEventListener('hashchange', forwardSelection)
forwardSelection()
const url = libraryAddress()
if (url) {
  const button = document.querySelector('#share')
  const status = document.querySelector('[role="status"]')
  const dialog = document.querySelector('dialog')
  let clearStatus
  button.hidden = false
  button.addEventListener('click', async () => {
    clearTimeout(clearStatus)
    status.textContent = ''
    const fallback = await shareContent({ title: document.title, url }, url)
    if (!fallback) return
    if (fallback.copied) {
      status.textContent = 'Saite nokopēta'
      clearStatus = setTimeout(() => {
        status.textContent = ''
      }, 3000)
      return
    }
    const field = dialog.querySelector('input')
    field.value = url
    dialog.showModal()
    field.select()
  })
}
function forwardSelection() {
  const address = new URL(location.href)
  const selection = address.hash.match(/^#([a-z][a-z0-9-]*)-(\d+)-\d+(?:-[abcd]-(?:lv|web|kjv))?$/)
  const path = selection
    ? `${selection[1]}/${selection[2]}/`
    : hasLegacyQuery(address)
      ? legacyChapterPath
      : null
  if (path) {
    // Links of the old kind name a verse of the drawn comic.
    const chapter = Array.from(document.links).find(
      ({ dataset }) => dataset.chapter?.replace('3d/', '') === path,
    )
    if (chapter) location.replace(chapter.href.replace('/3d/', '/') + address.search + address.hash)
  }
}
