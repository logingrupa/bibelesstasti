import { chapter, menu, readerScript, state } from './context.js'
import { openMap, placeDetails, trackMap, updatePlace } from './map.js'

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

function available() {
  return /^https?:$/.test(location.protocol) && navigator.onLine
}

export function openDrawing(button) {
  openMap(button, undefined, available() ? openAtlas : undefined)
}

function canOpen(button) {
  return (
    menu.hidden &&
    document.activeElement === button &&
    document.querySelector('dialog[open]') === button.closest('dialog[open]')
  )
}

export async function openAtlas(button, placeKey) {
  if (button.ariaBusy === 'true') return
  const key =
    placeKey || chapter.geography.locations.findLast((place) => place.verseNumber <= state.currentVerse)?.key
  const fallback = (selected = key) => openMap(button, selected)
  if (!available()) return fallback()
  button.focus({ preventScroll: true })
  button.ariaBusy = 'true'
  try {
    assets ??= Promise.all([
      loadAsset('link', { rel: 'stylesheet', href: new URL('atlas.css', readerScript).href }),
      loadAsset('script', { src: new URL('atlas.js?v=osm', readerScript).href }),
    ])
    await assets
    if (!canOpen(button)) return
    trackMap(
      window.ComicAtlas.showAtlas({
        chapter,
        key,
        zoom: Boolean(placeKey),
        placeDetails,
        updatePlace,
        fallback,
      }),
    )
  } catch {
    assets = null
    if (canOpen(button)) fallback()
  } finally {
    button.removeAttribute('aria-busy')
  }
}
