import { stages } from '../context.js'
export const cardRim = `<div class="card-rim" aria-hidden="true">
 <i></i><i></i>
 ${Array.from({ length: 4 }, (unusedValue, index) => `<span style="transform:rotate(${index * 90}deg)">${'<i></i>'.repeat(3)}</span>`).join('')}
</div>`

export function bindCardTurn(table) {
  const flipButton = table.querySelector('[data-flip]')
  const rotor = table.querySelector('.rotor')
  const front = rotor.firstElementChild,
    back = rotor.lastElementChild
  back.inert = true
  back.setAttribute('aria-hidden', 'true')
  let angle = 0,
    drag
  function rotateCard(yawAngle, pitch = 0) {
    const turn = Math.sin((yawAngle * Math.PI) / 180)
    const scale = 1 - 0.14 * Math.abs(turn)
    rotor.style.transform = 'rotateX(' + pitch + 'deg) rotateY(' + yawAngle + 'deg) scale(' + scale + ')'
    rotor.style.setProperty('--shine', 50 + turn * 48 + '%')
  }
  function finishTurn(nextAngle) {
    angle = nextAngle
    const reverse = angle % 360 !== 0
    table.classList.remove('dragging')
    table.classList.toggle('reverse-side', reverse)
    front.inert = reverse
    back.inert = !reverse
    front.setAttribute('aria-hidden', String(reverse))
    back.setAttribute('aria-hidden', String(!reverse))
    flipButton.setAttribute('aria-pressed', String(reverse))
    rotateCard(angle)
    stages.update()
  }
  flipButton.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0) return
    flipButton.setPointerCapture(event.pointerId)
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, width: table.clientWidth, yaw: angle }
  }
  flipButton.onpointermove = (event) => {
    if (event.pointerId !== drag?.id) return
    const horizontalOffset = event.clientX - drag.x
    if (!drag.moved && Math.abs(horizontalOffset) < 6) return
    drag.moved = true
    table.classList.add('dragging')
    drag.yaw = angle + (horizontalOffset * 270) / drag.width
    if (table.closest('.paused') || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    rotateCard(drag.yaw, Math.max(-15, Math.min(15, (drag.y - event.clientY) * 0.18)))
  }
  flipButton.onpointerup =
    flipButton.onpointercancel =
    flipButton.onlostpointercapture =
      (event) => {
        if (event.pointerId !== drag?.id) return
        const nextAngle = drag.moved ? Math.round(drag.yaw / 180) * 180 : angle + 180
        drag = null
        finishTurn(event.type === 'pointerup' ? nextAngle : angle)
      }
  flipButton.onclick = (event) => {
    if (event.detail === 0) finishTurn(angle + 180)
  }
  flipButton.onkeydown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      finishTurn(angle + (event.key === 'ArrowRight' ? 180 : -180))
    }
  }
  return () => {
    flipButton.focus({ preventScroll: true })
    finishTurn(angle + 180)
  }
}
