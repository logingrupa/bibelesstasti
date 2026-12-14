export function bindPointerDepth(root) {
  let target, point, queued, timer
  function reset() {
    cancelAnimationFrame(queued)
    clearTimeout(timer)
    queued = 0
    if (!target) return
    target.style.removeProperty('--dx')
    target.style.removeProperty('--dy')
    target.classList.remove('looking')
    target = null
  }
  function paint() {
    queued = 0
    if (!target.classList.contains('alive')) return reset()
    const bounds = target.getBoundingClientRect()
    const offset = (ratio) => Math.max(-1, Math.min(1, ratio * 2 - 1))
    target.style.setProperty('--dx', offset((point.clientX - bounds.left) / bounds.width))
    target.style.setProperty('--dy', offset((point.clientY - bounds.top) / bounds.height))
    target.classList.add('looking')
  }
  function trackPointer(event) {
    if (!event.isPrimary) return
    const isTap = event.pointerType !== 'mouse'
    if (isTap !== (event.type === 'pointerup')) return
    const frame = event.target.closest('.frame')
    const picture = frame && !event.target.closest('button') && frame.querySelector('.picture.alive')
    if (picture !== target) reset()
    if (!picture) return
    target = picture
    point = event
    if (!queued) queued = requestAnimationFrame(paint)
    if (isTap) {
      clearTimeout(timer)
      timer = setTimeout(reset, 850)
    }
  }
  root.addEventListener('pointermove', trackPointer)
  root.addEventListener('pointerup', trackPointer)
  root.addEventListener('pointercancel', reset)
  root.addEventListener('pointerout', (event) => {
    if (target && event.pointerType === 'mouse' && !target.parentElement.contains(event.relatedTarget))
      reset()
  })
  return (frame) => {
    if (frame === target) reset()
  }
}
