export function windowView(canvas, state, schedule, tap) {
  let drag
  function look(horizontal, vertical) {
    if (!canvas.hasAttribute('tabindex')) return
    state.look = [Math.max(-0.37, Math.min(0.37, horizontal)), Math.max(-0.13, Math.min(0.18, vertical))]
    schedule()
  }
  canvas.onpointerdown = (event) => {
    if (!canvas.hasAttribute('tabindex') || !event.isPrimary || event.button !== 0) return
    canvas.setPointerCapture(event.pointerId)
    drag = { pointer: event.pointerId, left: event.clientX, top: event.clientY, origin: state.look }
  }
  canvas.onpointermove = (event) => {
    if (event.pointerId !== drag?.pointer || !canvas.clientWidth || !canvas.clientHeight) return
    const horizontal = event.clientX - drag.left
    const vertical = event.clientY - drag.top
    if (!drag.moved && Math.hypot(horizontal, vertical) < 5) return
    drag.moved = true
    look(
      drag.origin[0] - horizontal / canvas.clientWidth,
      drag.origin[1] + (vertical * 0.56) / canvas.clientHeight,
    )
  }
  canvas.onpointerup = (event) => {
    if (event.pointerId !== drag?.pointer) return
    if (!drag.moved && Math.hypot(event.clientX - drag.left, event.clientY - drag.top) < 5) tap(event)
    drag = undefined
  }
  canvas.onlostpointercapture = () => {
    drag = undefined
  }
  canvas.onkeydown = (event) => {
    if (!canvas.hasAttribute('tabindex')) return
    const [horizontal, vertical] = state.look
    const actions = {
      ArrowLeft: () => look(horizontal - 0.07, vertical),
      ArrowRight: () => look(horizontal + 0.07, vertical),
      ArrowUp: () => look(horizontal, vertical + 0.04),
      ArrowDown: () => look(horizontal, vertical - 0.04),
      Home: () => look(0, 0),
    }
    if (!Object.hasOwn(actions, event.key)) return
    event.preventDefault()
    actions[event.key]()
  }
  return function clearDrag() {
    if (drag && canvas.hasPointerCapture?.(drag.pointer)) canvas.releasePointerCapture(drag.pointer)
    drag = undefined
  }
}
