import { chapter, readerScript, state, stages } from './context.js'
import { openMap, placeDetails, updatePlace } from './map.js'

let assets
function loadAsset(tag, attributes) {
  return new Promise((resolve, reject) => {
    const element = Object.assign(document.createElement(tag), attributes)
    element.onload = resolve
    element.onerror = () => {
      element.remove()
      reject(new Error('Atlas asset unavailable'))
    }
    document.head.append(element)
  })
}

export async function openAtlas(button) {
  if (button.ariaBusy === 'true') return
  const key = chapter.geography.locations.findLast((place) => place.verseNumber <= state.currentVerse)?.key
  const fallback = (selected = key) => openMap(button, selected, true)
  if (!/^https?:$/.test(location.protocol) || !navigator.onLine) return fallback()
  button.focus({ preventScroll: true })
  button.ariaBusy = 'true'
  try {
    assets ??= Promise.all([
      loadAsset('link', { rel: 'stylesheet', href: new URL('atlas.css', readerScript).href }),
      loadAsset('script', { src: new URL('atlas.js', readerScript).href }),
    ])
    await assets
    if (document.querySelector('dialog[open]') || document.activeElement !== button) return
    const dialog = window.ComicAtlas.showAtlas({ chapter, key, placeDetails, updatePlace, fallback })
    stages.update()
    dialog.addEventListener('close', stages.update, { once: true })
  } catch {
    assets = null
    if (document.activeElement === button) fallback()
  } finally {
    button.removeAttribute('aria-busy')
  }
}
