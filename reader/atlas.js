import { map, tileLayer, divIcon, marker, polyline, layerGroup, control } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './styles/atlas.css'
import { journeyPlaces } from './route.js'

const point = (place) => [place.latitude, place.longitude]

function createDialog(label, placeDetails) {
  const dialog = document.createElement('dialog')
  dialog.className = 'atlas'
  dialog.setAttribute('aria-labelledby', 'atlas-title')
  dialog.innerHTML = `<header>
    <h2 id="atlas-title"></h2>
    <button data-close-atlas aria-label="Aizvērt karti" autofocus>×</button>
    </header>
    <div class="atlas-land">
      <div class="atlas-map" role="region" aria-label="Interaktīva vietu karte"></div>
      <div class="atlas-tools">
        <button data-route aria-pressed="true">Aptuvenais ceļš</button>
        <button data-fit>Visa karte</button>
      </div>
    </div>
    <section>
      <div class="atlas-picker">
        <button data-back aria-label="Iepriekšējā vieta">←</button>
        <select aria-label="Izvēlies vietu"></select>
        <button data-forward aria-label="Nākamā vieta">→</button>
      </div>
      ${placeDetails}
      <button data-go>Lasīt pantu →</button>
    </section>`
  dialog.querySelector('h2').textContent = label + ' · Stāsta vietas'
  dialog.querySelector('[data-close-atlas]').onclick = () => dialog.close()
  dialog.onclick = ({ target }) => {
    if (target === dialog || target.closest('[data-go]')) dialog.close()
  }
  document.body.append(dialog)
  dialog.showModal()
  return dialog
}

function routeArc([startLatitude, startLongitude], [endLatitude, endLongitude]) {
  const north = endLatitude - startLatitude
  const east = endLongitude - startLongitude
  return Array.from({ length: 25 }, (unused, index) => {
    const fraction = index / 24
    const bend = 0.55 * fraction * (1 - fraction)
    return [startLatitude + north * fraction + east * bend, startLongitude + east * fraction - north * bend]
  })
}

function drawPath(view, dialog, routes, places) {
  const toggle = dialog.querySelector('[data-route]')
  if (!routes.length) return toggle.remove()
  const positions = new Map(places.map((place) => [place.key, point(place)]))
  const segments = routes.map(({ from, to }) => routeArc(positions.get(from), positions.get(to)))
  const path = layerGroup([
    polyline(segments, { color: '#fff8cb', weight: 8, interactive: false }),
    polyline(segments, { color: '#992f27', weight: 4, dashArray: '8 8', interactive: false }),
  ]).addTo(view)
  toggle.onclick = () => {
    if (view.hasLayer(path)) path.remove()
    else path.addTo(view)
    toggle.setAttribute('aria-pressed', String(view.hasLayer(path)))
  }
}

function addMarker(view, place, select) {
  const label = (place.number ? place.number + '. ' : '') + place.name
  const icon = divIcon({
    className: 'atlas-pin',
    iconSize: [40, 40],
    html: '<span>' + (place.number ?? '✦') + '</span>',
  })
  const pin = marker(point(place), { icon, title: label, riseOnHover: true }).addTo(view)
  const element = pin.getElement()
  element.dataset.name = place.name
  element.setAttribute('aria-label', label)
  element.addEventListener('keydown', (event) => {
    if (!['Enter', ' '].includes(event.key)) return
    event.preventDefault()
    select()
  })
  pin.on('click', select)
  return pin
}

function bindPlaces(dialog, view, places, initial, updatePlace) {
  const picker = dialog.querySelector('select')
  const pins = places.map((place, index) => {
    const number = place.number ? place.number + '. ' : '✦ '
    picker.add(new Option(number + place.name, place.key))
    return addMarker(view, place, () => select(index))
  })
  function select(index, zoom = true) {
    const place = places[index]
    picker.selectedIndex = index
    updatePlace(dialog, place)
    const jump = dialog.querySelector('[data-go]')
    jump.dataset.go = place.verseNumber
    jump.textContent = 'Lasīt ' + place.verseNumber + '. pantu →'
    pins.forEach((pin, position) => {
      const active = position === index
      pin.getElement().setAttribute('aria-pressed', String(active))
      pin.setZIndexOffset(active ? 1000 : 0)
    })
    if (zoom) view.setView(point(place), Math.max(12, view.getZoom()), { animate: false })
  }
  picker.onchange = () => select(picker.selectedIndex)
  dialog.querySelector('[data-back]').onclick = () =>
    select((picker.selectedIndex + places.length - 1) % places.length)
  dialog.querySelector('[data-forward]').onclick = () => select((picker.selectedIndex + 1) % places.length)
  select(initial, false)
  return picker
}

function loadTiles(view, unavailable) {
  const tiles = tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
  })
  view.attributionControl.setPrefix(false)
  const timeout = setTimeout(unavailable, 12000)
  tiles.once('tileload', () => clearTimeout(timeout))
  tiles.on('load', () => {
    if (!tiles.getContainer().querySelector('.leaflet-tile-loaded')) unavailable()
  })
  tiles.addTo(view)
  view.on('unload', () => clearTimeout(timeout))
}

export function showAtlas({ chapter, key, zoom, placeDetails, updatePlace, fallback }) {
  const { geography } = chapter
  const places = journeyPlaces(geography)
  const initial = Math.max(
    0,
    places.findIndex((place) => place.key === key),
  )
  const dialog = createDialog(chapter.label, placeDetails)
  try {
    mountMap(dialog, { places, initial, zoom, routes: geography.routes, updatePlace, fallback })
    return dialog
  } catch (error) {
    dialog.close()
    dialog.remove()
    throw error
  }
}

function mountMap(dialog, { places, initial, zoom, routes, updatePlace, fallback }) {
  const node = dialog.querySelector('.atlas-map')
  const view = map(node, {
    zoomControl: false,
    zoomAnimation: false,
    fadeAnimation: false,
    minZoom: 2,
    zoomSnap: 0.25,
  })
  control.zoom({ position: 'bottomleft', zoomInTitle: 'Pietuvināt', zoomOutTitle: 'Attālināt' }).addTo(view)
  const fit = (items) =>
    view.fitBounds(items.map(point), {
      paddingTopLeft: [54, 118],
      paddingBottomRight: [54, 50],
      maxZoom: 13,
      animate: false,
    })
  const stops = places.filter((place) => place.number)
  if (zoom) view.setView(point(places[initial]), 12)
  else fit(places[initial].number ? stops : places)
  dialog.querySelector('[data-fit]').onclick = () => fit(places)
  drawPath(view, dialog, routes ?? [], places)
  const picker = bindPlaces(dialog, view, places, initial, updatePlace)
  const observer = new ResizeObserver(() => view.invalidateSize())
  observer.observe(node)
  dialog.onclose = () => {
    observer.disconnect()
    view.remove()
    dialog.remove()
  }
  loadTiles(view, () => {
    if (!dialog.open) return
    dialog.close()
    fallback(picker.value)
  })
}
