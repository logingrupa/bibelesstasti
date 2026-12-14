import { chapter, state, verseReference } from './context.js'
import { scopeIllustrationIdentifiers } from './scene/create-stage.js'
import { escapeHtml } from '../shared/html.js'

function renderPin({ key, name, markerLeft, markerTop }) {
  return `<button data-pin="${escapeHtml(key)}" style="left:${markerLeft}%;top:${markerTop}%">
    <span>${escapeHtml(name)}</span></button>`
}

export const placeDetails = `<div class="map-info" aria-live="polite" aria-atomic="true">
      <div class="map-heading"><h3></h3><b></b></div>
      <p></p><div class="map-anchor"></div>
    </div>`

function renderMap(locations, fallback) {
  return `<div class="map-card">
    <header><h2 id="map-title">Zīmētā karte</h2>
    <button data-close-map aria-label="Aizvērt karti" autofocus>×</button></header>
    <div class="map-land">
      ${scopeIllustrationIdentifiers(chapter.mapArt, 'atlas-')}
      ${locations.map(renderPin).join('')}
    </div>
    ${fallback ? '<div role="status" style="padding:8px 14px">OpenStreetMap nav pieejama. Vietas vari apskatīt zīmējumā.</div>' : ''}
    ${placeDetails}
    <footer><button data-previous aria-label="Iepriekšējā vieta">←</button>
    <a target="_blank" rel="noopener noreferrer">Atvērt Google Maps <span aria-hidden="true">↗</span></a>
    <button data-next aria-label="Nākamā vieta">→</button></footer>
  </div>`
}

export function updatePlace(dialog, { name, verseNumber, note, certainty, modernName }) {
  const info = dialog.querySelector('.map-info')
  info.querySelector('h3').textContent = name
  info.querySelector('b').textContent = verseReference(verseNumber)
  info.querySelector('p').textContent = note
  const label = certainty === 'nearby' ? 'Orientieris' : 'Iespējamā vieta'
  info.querySelector('.map-anchor').textContent = label + ' · ' + modernName
}

function selectLocation(dialog, location) {
  const { key, latitude, longitude } = location
  for (const pin of dialog.querySelectorAll('[data-pin]')) {
    pin.setAttribute('aria-pressed', String(pin.dataset.pin === key))
  }
  updatePlace(dialog, location)
  const coordinates = encodeURIComponent(latitude + ',' + longitude)
  dialog.querySelector('a').href = 'https://www.google.com/maps/search/?api=1&query=' + coordinates
}

export function openMap(opener, placeKey, fallback = false) {
  const { locations } = chapter.geography
  const key = placeKey || chapter.panels[state.currentVerse - 1]?.mapKey
  let index = Math.max(
    0,
    locations.findIndex((place) => place.key === key),
  )
  const dialog = document.createElement('dialog')
  dialog.className = 'map-view'
  dialog.setAttribute('aria-labelledby', 'map-title')
  dialog.innerHTML = renderMap(locations, fallback)
  dialog.onclick = ({ target }) => {
    if (target === dialog || target.closest('[data-close-map]')) return dialog.close()
    const pin = target.closest('[data-pin]')
    if (pin) index = locations.findIndex((place) => place.key === pin.dataset.pin)
    else if (target.closest('[data-next]')) index = (index + 1) % locations.length
    else if (target.closest('[data-previous]')) index = (index + locations.length - 1) % locations.length
    else return
    selectLocation(dialog, locations[index])
  }
  opener.focus({ preventScroll: true })
  dialog.onkeydown = (event) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    dialog.close()
  }
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  selectLocation(dialog, locations[index])
  dialog.showModal()
}
