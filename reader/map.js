import { chapter, gear, state, verseReference } from './context.js'
import { scopeIllustrationIdentifiers } from './scene/create-stage.js'
import { escapeHtml } from '../shared/html.js'

function renderPin({ key, name, markerLeft, markerTop }) {
  return `<button data-pin="${escapeHtml(key)}" style="left:${markerLeft}%;top:${markerTop}%">
    <span>${escapeHtml(name)}</span></button>`
}

function renderMap(locations) {
  return `<div class="map-card">
    <header><h2 id="map-title">Stāsta karte</h2>
    <button data-close-map aria-label="Aizvērt karti" autofocus>×</button></header>
    <div class="map-land">
      ${scopeIllustrationIdentifiers(chapter.mapArt, 'atlas-')}
      ${locations.map(renderPin).join('')}
    </div>
    <div class="map-info" aria-live="polite" aria-atomic="true">
      <div class="map-heading"><h3></h3><b></b></div>
      <p></p><div class="map-anchor"></div>
    </div>
    <footer><button data-previous aria-label="Iepriekšējā vieta">←</button>
    <a target="_blank" rel="noopener noreferrer">Atvērt Google Maps <span aria-hidden="true">↗</span></a>
    <button data-next aria-label="Nākamā vieta">→</button></footer>
  </div>`
}

function selectLocation(dialog, location) {
  const { key, name, verseNumber, note, certainty, modernName, latitude, longitude } = location
  for (const pin of dialog.querySelectorAll('[data-pin]')) {
    pin.setAttribute('aria-pressed', String(pin.dataset.pin === key))
  }
  dialog.querySelector('h3').textContent = name
  dialog.querySelector('b').textContent = verseReference(verseNumber)
  dialog.querySelector('p').textContent = note
  const label = certainty === 'nearby' ? 'Orientieris' : 'Iespējamā vieta'
  dialog.querySelector('.map-anchor').textContent = label + ' · ' + modernName
  const coordinates = encodeURIComponent(latitude + ',' + longitude)
  dialog.querySelector('a').href = 'https://www.google.com/maps/search/?api=1&query=' + coordinates
}

export function openMap(button) {
  const { locations } = chapter.geography
  const key = button.dataset.map || chapter.panels[state.currentVerse - 1]?.mapKey
  let index = Math.max(
    0,
    locations.findIndex((place) => place.key === key),
  )
  const dialog = document.createElement('dialog')
  dialog.className = 'map-view'
  dialog.setAttribute('aria-labelledby', 'map-title')
  dialog.innerHTML = renderMap(locations)
  dialog.onclick = ({ target }) => {
    if (target === dialog || target.closest('[data-close-map]')) return dialog.close()
    const pin = target.closest('[data-pin]')
    if (pin) index = locations.findIndex((place) => place.key === pin.dataset.pin)
    else if (target.closest('[data-next]')) index = (index + 1) % locations.length
    else if (target.closest('[data-previous]')) index = (index + locations.length - 1) % locations.length
    else return
    selectLocation(dialog, locations[index])
  }
  const opener = button.dataset.map ? button : gear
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
