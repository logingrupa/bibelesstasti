import { bindCardTurn, cardRim } from './cards/turn.js'
import { addDirection, addRouteNote, dismissRoute, journeyLegs } from './directions.js'
import { chapter, stages, state, verseReference } from './context.js'
import { scopeIllustrationIdentifiers } from './scene/create-stage.js'
import { escapeHtml } from '../shared/html.js'
import { certaintyLabel } from '../shared/place.js'

function renderPin({ key, name, markerLeft, markerTop }) {
  return `<button data-pin="${escapeHtml(key)}" style="left:${markerLeft}%;top:${markerTop}%">
    <span>${escapeHtml(name)}</span></button>`
}

export const placeDetails = `<div class="map-info" aria-live="polite" aria-atomic="true">
      <div class="map-heading"><h3></h3><b></b></div>
      <p></p><div class="map-anchor"></div>
    </div>`

function itinerary(legs) {
  return `<div class="map-itinerary">
    <h3>Stāsta ceļš</h3>
    <p>Izvēlies posmu, lai kartē atrastu galamērķi.</p>
    ${legs
      .map(
        ({ to, label, reference, note }) => `<button data-destination="${escapeHtml(to)}">
      <strong>${escapeHtml(label)}</strong> <b>${escapeHtml(reference)}</b>
      <span>${escapeHtml(note)}</span></button>`,
      )
      .join('')}
  </div>`
}

function renderMap(locations, legs, fallback) {
  return `<div class="map-card">
    <header><h2 id="map-title">Zīmētā karte</h2>
    ${legs.length ? '<button data-flip aria-pressed="false" aria-label="Apgriezt karti"><span aria-hidden="true">⟳</span> Apgriezt</button>' : ''}
    <button data-close-map aria-label="Aizvērt karti" autofocus>×</button></header>
    <div class="map-stage"><div class="rotor"><div class="map-front">
    <div class="map-land">
      ${scopeIllustrationIdentifiers(chapter.mapArt, 'atlas-')}
      ${locations.map(renderPin).join('')}
    </div>
    ${fallback ? '<div role="status" style="padding:8px 14px">OpenStreetMap nav pieejama. Vietas vari apskatīt zīmējumā.</div>' : ''}
    ${placeDetails}
    <footer><button data-previous aria-label="Iepriekšējā vieta">←</button>
    ${fallback ? '' : '<button data-explore aria-haspopup="dialog">Skatīt OpenStreetMap</button>'}
    <button data-next aria-label="Nākamā vieta">→</button></footer></div>
    ${legs.length ? cardRim + itinerary(legs) : ''}
    </div></div>
  </div>`
}

export function updatePlace(dialog, { name, verseNumber, note, certainty, modernName }) {
  const info = dialog.querySelector('.map-info')
  info.querySelector('h3').textContent = name
  info.querySelector('b').textContent = verseReference(verseNumber)
  info.querySelector('p').textContent = note
  const label = certaintyLabel(certainty)
  info.querySelector('.map-anchor').textContent = label + ' · ' + modernName
}

function selectLocation(dialog, location) {
  for (const pin of dialog.querySelectorAll('[data-pin]')) {
    pin.setAttribute('aria-pressed', String(pin.dataset.pin === location.key))
  }
  updatePlace(dialog, location)
}

export function trackMap(dialog) {
  dialog.onkeydown = (event) => {
    if (event.key !== 'Escape') return
    event.preventDefault()
    event.stopPropagation()
    if (!dismissRoute(dialog)) dialog.close()
  }
  stages.update()
  dialog.addEventListener('close', stages.update, { once: true })
}

export function openMap(opener, placeKey, explore) {
  const { locations } = chapter.geography
  const key = placeKey || chapter.panels[state.currentVerse - 1]?.mapKey
  let index = Math.max(
    0,
    locations.findIndex((place) => place.key === key),
  )
  const dialog = document.createElement('dialog')
  dialog.className = 'map-view'
  dialog.setAttribute('aria-labelledby', 'map-title')
  const legs = journeyLegs(chapter)
  dialog.innerHTML = renderMap(locations, legs, !explore)
  const flip = legs.length && bindCardTurn(dialog.querySelector('.map-card'))
  dialog.onclick = ({ target }) => {
    if (target === dialog || target.closest('[data-close-map]')) return dialog.close()
    if (target.closest('[data-explore]')) {
      dialog.close()
      dialog.remove()
      return explore(opener, locations[index].key)
    }
    const destination = target.closest('[data-destination]')?.dataset.destination
    const selected = destination || target.closest('[data-pin]')?.dataset.pin
    if (destination) flip()
    if (selected) index = locations.findIndex((place) => place.key === selected)
    else if (target.closest('[data-next]')) index = (index + 1) % locations.length
    else if (target.closest('[data-previous]')) index = (index + locations.length - 1) % locations.length
    else return
    selectLocation(dialog, locations[index])
  }
  opener.focus({ preventScroll: true })
  dialog.onclose = () => dialog.remove()
  document.querySelector('main').append(dialog)
  selectLocation(dialog, locations[index])
  dialog.showModal()
  if (legs.length) {
    const land = dialog.querySelector('.map-land')
    addRouteNote(land)
    land.querySelectorAll('path[data-leg]').forEach((line, index) => {
      addDirection(land, land, line, legs[index], index)()
    })
    dialog.querySelector('[data-flip]').addEventListener('pointerdown', () => dismissRoute(dialog))
  }
  trackMap(dialog)
}
