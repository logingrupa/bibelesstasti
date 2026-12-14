const keys = {
  KeyW: [0, -1],
  ArrowUp: [0, -1],
  KeyS: [0, 1],
  ArrowDown: [0, 1],
  KeyA: [-1, 0],
  ArrowLeft: [-1, 0],
  KeyD: [1, 0],
  ArrowRight: [1, 0],
}

function pointer(target, start, move, stop) {
  let pointerId
  function cancel() {
    if (pointerId === undefined) return
    if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId)
    pointerId = undefined
    stop()
  }
  target.onpointerdown = (event) => {
    if (event.button !== 0) return
    if (pointerId !== undefined) {
      if (target.tagName === 'CANVAS') cancel()
      return
    }
    pointerId = event.pointerId
    target.setPointerCapture(pointerId)
    start(event)
  }
  target.onpointermove = (event) => {
    if (pointerId === event.pointerId) move(event)
  }
  target.onpointerup =
    target.onpointercancel =
    target.onlostpointercapture =
      (event) => {
        if (pointerId === event.pointerId) cancel()
      }
  return cancel
}

export function controls(canvas, stick, angle, redraw, enabled) {
  const stopOrbit = bindOrbit(canvas, angle, redraw)
  let positionX = 0,
    positionY = 0,
    box
  function steer(event) {
    if (!enabled()) return
    const offsetX = event.clientX - box.x - box.width / 2,
      offsetY = event.clientY - box.y - box.height / 2
    const radius = box.width * 0.31
    const scale = Math.max(radius, Math.hypot(offsetX, offsetY))
    positionX = offsetX / scale
    positionY = offsetY / scale
    if (Math.hypot(positionX, positionY) < 0.1) positionX = positionY = 0
    stick.firstElementChild.style.transform =
      'translate(' + positionX * radius + 'px,' + positionY * radius + 'px)'
  }
  const stopStick = pointer(
    stick,
    (event) => {
      box = stick.getBoundingClientRect()
      steer(event)
    },
    steer,
    () => {
      positionX = positionY = 0
      stick.firstElementChild.style.transform = ''
    },
  )

  const held = new Set()
  window.addEventListener('keydown', (event) => {
    if (
      !enabled() ||
      !Object.hasOwn(keys, event.code) ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.defaultPrevented
    )
      return
    if (event.target.isContentEditable || event.target.closest('input,textarea,select,button,summary')) return
    if (event.code.startsWith('Arrow')) event.preventDefault()
    if (!event.repeat) held.add(event.code)
  })
  window.addEventListener('keyup', (event) => held.delete(event.code))
  function clear() {
    held.clear()
    stopStick()
    stopOrbit()
  }
  window.addEventListener('blur', clear)
  return {
    clear,
    read() {
      let offsetX = positionX,
        offsetY = positionY
      for (const key of held) {
        offsetX += keys[key][0]
        offsetY += keys[key][1]
      }
      return { offsetX, offsetY }
    },
  }
}
function bindOrbit(canvas, angle, redraw) {
  let origin, startAngle
  const stopOrbit = pointer(
    canvas,
    (event) => {
      origin = event.clientX
      startAngle = angle.valueAsNumber
      canvas.focus({ preventScroll: true })
    },
    (event) => {
      if (!canvas.clientWidth) return
      const degrees = startAngle - ((event.clientX - origin) * 230) / canvas.clientWidth
      angle.value = ((((degrees + 180) % 360) + 360) % 360) - 180
      redraw()
    },
    () => {},
  )
  angle.oninput = redraw
  return stopOrbit
}
