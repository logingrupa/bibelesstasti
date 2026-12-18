import { mat4, vec3, vec4 } from 'wgpu-matrix'
import { bankWest, landing, olivePosition, stonePosition, riverEffects } from './effects.js'
import { crossingStart, crossingLength, waterLevel, heldEdge, halfWidth } from './dimensions.js'
import { stopActions } from './timing.js'

export function pointerRay(snapshot, rect, event) {
  const horizontal = (2 * (event.clientX - rect.left)) / rect.width - 1
  const vertical = 1 - (2 * (event.clientY - rect.top)) / rect.height
  const point = vec3.transformMat4([horizontal, vertical, 0.5], mat4.inverse(snapshot.matrix))
  return { eye: snapshot.position, ray: vec3.normalize(vec3.subtract(point, snapshot.position)) }
}
function rayPoint({ eye, ray }, distance) {
  return vec3.addScaled(eye, ray, distance)
}
export function waterHit(line, surface) {
  const { eye, ray } = line
  const top = (waterLevel - eye[1]) / ray[1]
  const wallDistance =
    ((heldEdge - eye[0]) * (waterLevel + 0.4) + 0.85 * (waterLevel - eye[1])) /
    ((waterLevel + 0.4) * ray[0] + 0.85 * ray[1])
  for (const distance of [top, wallDistance].sort((first, second) => first - second)) {
    if (!(distance > 0 && distance < 310)) continue
    const point = rayPoint(line, distance)
    if (point[0] > heldEdge + 0.9 || point[1] > waterLevel + 0.01 || point[1] < 0) continue
    if (distance === top && point[0] > heldEdge + 0.25) continue
    if (Math.abs(point[2] - surface.centerline(point[0])) > halfWidth + 0.5) continue
    if (surface.height(point[0], point[2]) >= point[1]) continue
    if (!clear(line, distance, surface.height)) continue
    return { point, wall: distance === wallDistance }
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
      container.append(button)
    }
    add(river.bank ? 'Atpakaļ pie pārejas' : 'Izpēti krastu', toggle)
    if (!river.bank) {
      if (state.reduced) return
      add(state.wide ? 'Sekot gājējiem' : 'Abi krasti', () => {
        state.wide = !state.wide
        state.look = [0, 0]
        state.snapshot = null
        render()
      })
      return
    }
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
  return render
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
