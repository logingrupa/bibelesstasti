import { population, tribes, columns, total } from './census.js'
import { arrivalPose } from './parting.js'
import { arrivalDistance, crossingLength, halfWidth } from './dimensions.js'
import { resizeCanvas } from './scene.js'

const format = new Intl.NumberFormat('lv-LV')
const gap = 9
const rows = columns + gap * (tribes.length - 1)
function createTable(details) {
  const body = details.querySelector('tbody')
  const cells = tribes.map(({ name, color, count }) => {
    const row = body.insertRow()
    const label = document.createElement('th')
    label.scope = 'row'
    label.textContent = name
    label.style.borderLeftColor = '#' + color.toString(16).padStart(6, '0')
    row.append(label)
    const current = row.insertCell()
    row.insertCell().textContent = format.format(count)
    return current
  })
  const result = details.querySelector('tfoot td')
  return (counts) => {
    let sum = 0
    cells.forEach((cell, index) => {
      const number = format.format(counts[index])
      if (cell.textContent !== number) cell.textContent = number
      sum += counts[index]
    })
    result.textContent = format.format(sum)
  }
}
function raster(crowd, width) {
  const plot = document.createElement('canvas')
  plot.width = width
  plot.height = rows
  const context = plot.getContext('2d')
  if (!context) return
  const pixels = context.createImageData(width, rows)
  const scale = (width - 1) / crowd.distance(1)
  function lane({ first, length, lane, tribe }) {
    const tint = tribes[tribe].color
    const row = (lane + gap * tribe) * width
    for (let index = first; index < first + length; index++) {
      const offset = 4 * (row + Math.round(width - 1 + crowd.depths[index] * scale))
      pixels.data[offset] = tint >> 16
      pixels.data[offset + 1] = (tint >> 8) & 255
      pixels.data[offset + 2] = tint & 255
      pixels.data[offset + 3] = 255
    }
  }
  return {
    lane,
    finish() {
      context.putImageData(pixels, 0, 0)
      return plot
    },
  }
}
function* build(crowd, canvas) {
  while (crowd.advance()) yield
  const image = raster(crowd, canvas.clientWidth <= 640 ? 512 : 1024)
  if (!image) return
  image.lane({ first: 0, length: crowd.files[0].first, lane: 0, tribe: 0 })
  for (const file of crowd.files) {
    image.lane(file)
    yield
  }
  return image.finish()
}
function drawPlot(canvas, plot, span, fraction) {
  if (!plot || !resizeCanvas(canvas, 2048, 720, 1440)) return
  const context = canvas.getContext('2d')
  if (!context) {
    canvas.hidden = true
    return
  }
  const { width, height } = canvas
  const middle = width / 2
  const bank = (middle * halfWidth) / span
  context.fillStyle = '#f3dfb9'
  context.fillRect(0, 0, width, height)
  context.fillStyle = '#4699aa'
  context.fillRect(middle - bank, 0, 2 * bank, height)
  context.drawImage(plot, fraction * middle, 0, middle, height)
  context.fillStyle = '#184559'
  context.fillRect(middle + bank, 0, 1, height)
}
function fractionAt(state) {
  const { river, progress, arrival } = state
  const current = river?.bank ? river.saved : progress
  return (
    (arrivalPose({ progress: current, arrival }).progress * crossingLength) /
    (crossingLength + arrivalDistance)
  )
}
export function tribeOverview(details, state, signal) {
  const canvas = details.querySelector('canvas')
  let crowd,
    step,
    table,
    plot,
    frame,
    previous,
    lastDraw = 0
  const visible = () => details.open && !details.hidden && !document.hidden
  function cancel() {
    cancelAnimationFrame(frame)
    frame = undefined
  }
  function update(force = false) {
    if (!visible() || !table) return
    const fraction = fractionAt(state)
    const now = performance.now()
    if (!force && (fraction === previous || now - lastDraw < 200)) return
    lastDraw = now
    previous = fraction
    table(crowd.arrivals(fraction))
    drawPlot(canvas, plot, crowd.distance(1), fraction)
  }
  function slice() {
    frame = undefined
    if (!visible()) return
    const deadline = performance.now() + 3
    for (let count = 0; count < 64 && performance.now() < deadline; count++) {
      const output = step.next()
      if (!output.done) continue
      plot = output.value
      if (!plot) canvas.hidden = true
      step = null
      table = createTable(details)
      details.querySelector('tfoot td:last-child').textContent = format.format(total)
      update(true)
      return
    }
    frame = requestAnimationFrame(slice)
  }
  function resume() {
    cancel()
    if (!visible()) return
    if (table) return update(true)
    if (!crowd) {
      crowd = population()
      step = build(crowd, canvas)
    }
    frame = requestAnimationFrame(slice)
  }
  const resize = () => update(true)
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  signal.addEventListener('abort', () => {
    cancel()
    observer.disconnect()
  })
  window.addEventListener('resize', resize, { signal })
  details.addEventListener('toggle', resume, { signal })
  document.addEventListener('visibilitychange', resume, { signal })
  window.addEventListener('pagehide', cancel, { signal })
  window.addEventListener('pageshow', resume, { signal })
  return { cancel, update }
}
