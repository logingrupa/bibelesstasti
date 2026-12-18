import { mat4, vec3, vec4 } from 'wgpu-matrix'
import { bankWest, landing, olivePosition, stonePosition, riverEffects } from './effects.js'
import {
  crossingStart,
  crossingLength,
  waterLevel,
  heldEdge,
  halfWidth,
  maxDrop,
  wallShift,
  maxRise,
  riseStart,
  riseInner,
  riseOuter,
} from './dimensions.js'
import { crestShift, waveHeight } from './weather.js'
import { stopActions, easeBetween } from './timing.js'

export function pointerRay(snapshot, rect, event) {
  const horizontal = (2 * (event.clientX - rect.left)) / rect.width - 1
  const vertical = 1 - (2 * (event.clientY - rect.top)) / rect.height
  const point = vec3.transformMat4([horizontal, vertical, 0.5], mat4.inverse(snapshot.matrix))
  return {
    eye: snapshot.position,
    elapsed: snapshot.elapsed,
    ray: vec3.normalize(vec3.subtract(point, snapshot.position)),
  }
}
function rayPoint({ eye, ray }, distance) {
  return vec3.addScaled(eye, ray, distance)
}
export function riverRise(south, west) {
  return (
    maxRise *
    easeBetween(south, riseStart, heldEdge) *
    (1 - easeBetween(Math.abs(west), riseInner, riseOuter))
  )
}
function crestEdge(west, elapsed) {
  return heldEdge + (elapsed === undefined ? 0 : crestShift(west, 0, elapsed))
}
function waterDistance([south, level, west], surface, elapsed) {
  const edge = crestEdge(west, elapsed)
  const pull = easeBetween(south, heldEdge - 2, edge)
  const station = Math.min(south - pull * (edge - heldEdge), heldEdge)
  const rise = riverRise(station, west)
  const crest = waterLevel + rise
  let wave = 0
  if (elapsed !== undefined && station > -35) {
    const depth = crest - surface.height(station, west)
    wave =
      waveHeight(station, west, elapsed) * easeBetween(depth, 0, 0.4) * (1 - easeBetween(-station, 14, 35))
  }
  const fraction = Math.max(0, (crest + wave * easeBetween(level, 0, 2) - level) / (rise + maxDrop))
  const shift = elapsed === undefined ? 0 : crestShift(west, maxDrop * fraction, elapsed)
  const wall = south - heldEdge - wallShift * fraction - shift
  const shore = Math.abs(west - surface.centerline(station)) - halfWidth - 0.5
  return Math.max(level - crest - wave, wall, shore, waterLevel - maxDrop - level)
}
function waterEntry(line, surface, start, end) {
  for (let iteration = 0; iteration < 14; iteration++) {
    const middle = (start + end) * 0.5
    if (waterDistance(rayPoint(line, middle), surface, line.elapsed) > 0) start = middle
    else end = middle
  }
  const point = rayPoint(line, end)
  if (point[1] <= surface.height(point[0], point[2])) return
  return { point, wall: point[0] > crestEdge(point[2], line.elapsed) }
}
export function waterHit(line, surface) {
  const point = vec3.create()
  for (let step = 1; step <= 1550; step++) {
    const distance = step * 0.2
    vec3.addScaled(line.eye, line.ray, distance, point)
    if (waterDistance(point, surface, line.elapsed) <= 0)
      return waterEntry(line, surface, distance - 0.2, distance)
    if (point[1] <= surface.height(point[0], point[2])) return
  }
}
function clear(line, distance, height) {
  for (let sample = 1; sample < 64; sample++) {
    const point = rayPoint(line, (distance * sample) / 64)
    if (point[1] < height(point[0], point[2])) return false
  }
  return true
}
function near(snapshot, rect, event, center, radius) {
  const [east, vertical, , weight] = vec4.transformMat4([...center.slice(0, 3), 1], snapshot.matrix)
  const left = rect.left + (rect.width * (1 + east / weight)) / 2
  const top = rect.top + (rect.height * (1 - vertical / weight)) / 2
  return (
    weight > 0 &&
    Math.hypot(event.clientX - left, event.clientY - top) <
      Math.max(20, (radius * snapshot.focal * rect.height) / (2 * weight))
  )
}
export function touchRiver(state, rect, event) {
  const { river, snapshot } = state
  if (!river || !snapshot?.surface) return false
  const line = pointerRay(snapshot, rect, event)
  const surface = snapshot.surface
  let closest = Infinity,
    target
  for (const [south, west, size] of surface.trees) {
    const center = [south, surface.height(south, west) + size * 0.58, west]
    const distance = vec3.distance(center, line.eye)
    if (
      distance >= closest ||
      !near(snapshot, rect, event, center, size * 0.5) ||
      !clear(line, distance, surface.height)
    )
      continue
    closest = distance
    target = [south, west, size]
  }
  const hit = !river.bank && state.opening < 1 ? null : waterHit(line, surface)
  if (hit && vec3.distance(hit.point, line.eye) < closest) {
    river.waves.disturb(hit.point, hit.wall, 0.15)
    river.active = true
  } else if (target) river.shake(...target)
  else return false
  return true
}
export function syncBank(state, container, enabled) {
  for (const button of container.children)
    button.disabled = !enabled || (button.value === 'wall' && state.opening < 1)
  if (!enabled || !state.bankFocus) return
  if (document.activeElement === document.body) state.bankFocus.focus({ preventScroll: true })
  state.bankFocus = null
}
export function bankControls(state, container, sync, schedule, cancelDrag) {
  function toggle() {
    const { river } = state
    if (river.bank) {
      state.progress = river.saved
      state.performing = river.play && !state.reduced
      state.river = riverEffects()
    } else {
      river.saved = state.progress
      river.play = state.performing
      stopActions(state)
      state.progress = (bankWest - crossingStart) / crossingLength
      river.bank = bankWest
      river.revision++
    }
    setView(state.wide, state.wall)
  }
  function setView(wide, wall) {
    state.wide = wide
    state.wall = wall
    state.look = [0, 0]
    state.snapshot = null
    render()
  }
  function light() {
    const river = state.river
    river.lamp = river.lamp ? null : [0.58, 5.25, bankWest - 1.48, 0.82]
    river.revision++
    render()
  }
  function render() {
    const focused = [...container.children].indexOf(document.activeElement)
    state.bankFocus = null
    container.replaceChildren()
    const river = state.river
    if (!river) return
    function add(label, action) {
      const button = document.createElement('button')
      button.textContent = label
      button.onclick = () => {
        cancelDrag()
        action()
        sync()
        schedule()
      }
      if (container.children.length === focused) state.bankFocus = button
      container.append(button)
      return button
    }
    add(river.bank ? 'Atpakaļ pie pārejas' : 'Izpēti krastu', toggle)
    if (!river.bank) {
      if (state.reduced) return
      add(state.wide ? 'Sekot gājējiem' : 'Abi krasti', () => setView(!state.wide, false))
      add(state.wall ? 'Sekot gājējiem' : 'Pie ūdens sienas', () => setView(false, !state.wall)).value =
        'wall'
      return
    }
    bankActions(state, add, light)
  }
  return render
}
function bankActions(state, add, light) {
  const { river } = state
  add('Ūdens viļņi', () => {
    river.waves.disturb(landing, false, 0.16)
    river.active = true
  })
  add('Met akmeni', () => river.throwStone(stonePosition(state.surface.height)))
  add('Pakrati koku', () => river.shake(...olivePosition))
  add(river.lamp ? 'Nodzēs gaismu' : 'Iededz gaismu', light)
  if (river.lamp) {
    add('Gaismu pa kreisi', () => shiftLight(river, 0, 0.38))
    add('Gaismu pa labi', () => shiftLight(river, 0, -0.38))
    add('Gaismu augšup', () => shiftLight(river, 0.38, 0))
    add('Gaismu lejup', () => shiftLight(river, -0.38, 0))
  }
}
function shiftLight(river, vertical, lateral) {
  river.lamp[1] = Math.max(3.75, Math.min(6.6, river.lamp[1] + vertical))
  river.lamp[2] = Math.max(-25, Math.min(-20.9, river.lamp[2] + lateral))
  river.revision++
}
export function dragProps(canvas, state, schedule) {
  let drag
  function cancel(event) {
    if (!drag || (event && event.pointerId !== drag.pointer)) return
    if (canvas.hasPointerCapture?.(drag.pointer)) canvas.releasePointerCapture(drag.pointer)
    drag.river.held = null
    drag.river.revision++
    drag = null
    schedule()
  }
  function start(event) {
    const { river, snapshot } = state
    if (
      state.fade ||
      !event.isPrimary ||
      event.button !== 0 ||
      !river?.bank ||
      !snapshot?.surface ||
      !canvas.hasAttribute('tabindex')
    )
      return
    const rect = canvas.getBoundingClientRect()
    const lamp = river.lamp && near(snapshot, rect, event, river.lamp, 0.24)
    const stone = stonePosition(snapshot.surface.height)
    if (!lamp && !near(snapshot, rect, event, stone, 0.26)) return
    event.stopImmediatePropagation()
    canvas.setPointerCapture(event.pointerId)
    const normal = vec3.normalize(vec3.subtract(snapshot.position, [0, 4.8, bankWest]))
    drag = { pointer: event.pointerId, river, lamp, normal, origin: lamp ? river.lamp.slice(0, 3) : stone }
  }
  function move(event) {
    if (event.pointerId !== drag?.pointer || !state.snapshot) return
    event.stopImmediatePropagation()
    const { ray, eye } = pointerRay(state.snapshot, canvas.getBoundingClientRect(), event)
    const { normal, origin, river, lamp } = drag
    const distance = vec3.dot(vec3.subtract(origin, eye), normal) / vec3.dot(ray, normal)
    if (!(distance > 0 && distance < 20)) return
    const point = rayPoint({ ray, eye }, distance)
    if (lamp) shiftLight(river, point[1] - river.lamp[1], point[2] - river.lamp[2])
    else {
      river.held = point
      river.revision++
    }
    schedule()
  }
  function release(event) {
    if (event.pointerId !== drag?.pointer) return
    event.stopImmediatePropagation()
    const { river, lamp, origin } = drag
    if (!lamp && state.snapshot) {
      const line = pointerRay(state.snapshot, canvas.getBoundingClientRect(), event)
      const hit = waterHit(line, state.snapshot.surface)
      river.throwStone(river.held ?? origin, hit?.point, hit?.wall)
    }
    cancel()
  }
  for (const [name, handler] of Object.entries({
    pointerdown: start,
    pointermove: move,
    pointerup: release,
    pointercancel: cancel,
    lostpointercapture: cancel,
  }))
    canvas.addEventListener(name, handler, true)
  return cancel
}
