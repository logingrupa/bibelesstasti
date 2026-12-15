import { point, polyline, DomEvent } from 'leaflet'
import { addDirection, addRouteNote } from './directions.js'

function spreadPin(start, positions) {
  const offset = point(0, 0)
  for (const other of positions) {
    if (start === other) continue
    const distance = start.distanceTo(other)
    if (!distance || distance >= 84) continue
    const direction = start.subtract(other).divideBy(distance)
    offset.x += (direction.x * (84 - distance)) / 3
    offset.y += (direction.y * (84 - distance)) / 3
  }
  return start.add(offset)
}

function positionPins(view, places, pins, leaders) {
  const originPixel = view.getPixelOrigin()
  const anchors = places.map((place) => view.project([place.latitude, place.longitude]).subtract(originPixel))
  view.getContainer().classList.toggle('close-up', view.getZoom() >= 11)
  let positions = anchors
  for (let pass = 0; pass < 10; pass++) positions = positions.map((start) => spreadPin(start, positions))
  const result = new Map()
  positions.forEach((position, index) => {
    const origin = anchors[index]
    const location = view.layerPointToLatLng(position)
    pins[index].setLatLng(location)
    leaders[index].setLatLngs(
      origin.distanceTo(position) > 3 ? [view.layerPointToLatLng(origin), location] : [],
    )
    result.set(places[index].key, position)
  })
  return result
}

function curve(start, end, obstacles) {
  const middle = start.add(end).divideBy(2)
  const normal = point(end.y - start.y, start.x - end.x).divideBy(start.distanceTo(end) || 1)
  const bend = Math.max(19, start.distanceTo(end) * 0.14)
  const candidates = [bend, -bend, bend + 23, -bend - 23, bend + 46, -bend - 46].map((distance) =>
    middle.add(normal.multiplyBy(distance)),
  )
  const score = (candidate) =>
    Math.min(50, ...obstacles.map((other) => candidate.distanceTo(other))) -
    candidate.distanceTo(middle) * 0.18
  const center = candidates.sort((first, second) => score(second) - score(first))[0]
  obstacles.push(center)
  const control = center.multiplyBy(2).subtract(middle)
  return `M${start.x} ${start.y} Q${control.x} ${control.y} ${end.x} ${end.y}`
}

function addPath(land, layer, leg, index) {
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  const halo = line.cloneNode()
  line.setAttribute('class', 'journey-line')
  halo.setAttribute('class', 'journey-halo')
  layer.querySelector('svg').append(halo, line)
  const align = addDirection(land, layer, line, leg, index)
  return (positions, obstacles) => {
    const path = curve(positions.get(leg.from), positions.get(leg.to), obstacles)
    line.setAttribute('d', path)
    halo.setAttribute('d', path)
    align()
  }
}

export function drawJourney(view, dialog, places, pins, legs) {
  const land = dialog.querySelector('.atlas-land')
  const toggle = dialog.querySelector('[data-route]')
  const leaders = places.map(() =>
    polyline([], { color: '#322039', weight: 2, interactive: false }).addTo(view),
  )
  const layer = document.createElement('div')
  layer.className = 'journey'
  layer.innerHTML = '<svg width="1" height="1" aria-hidden="true"></svg>'
  view.getPane('overlayPane').append(layer)
  if (!legs.length) toggle.remove()
  else addRouteNote(land)
  const paths = legs.map((leg, index) => addPath(land, layer, leg, index))
  layer.querySelectorAll('button,.route-hit').forEach((target) => DomEvent.disableClickPropagation(target))
  function layout() {
    const positions = positionPins(view, places, pins, leaders)
    const obstacles = [...positions.values()]
    for (const draw of paths) draw(positions, obstacles)
  }
  toggle.onclick = () => {
    layer.hidden = !layer.hidden
    toggle.setAttribute('aria-pressed', String(!layer.hidden))
    if (!layer.hidden) layout()
  }
  layout()
  view.on('zoomend viewreset', layout)
  view.on('unload', () => view.off('zoomend viewreset', layout))
}
