export function bindPointerDepth(root) {
  let target, point, animationRequest, resetTimer
  function resetDepth() {
    cancelAnimationFrame(animationRequest)
    clearTimeout(resetTimer)
    animationRequest = 0
    if (!target) return
    target.style.removeProperty('--dx')
    target.style.removeProperty('--dy')
    target.classList.remove('looking')
    target = null
  }
  function applyPointerOffset() {
    animationRequest = 0
    if (!target.classList.contains('alive')) return resetDepth()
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
    if (picture !== target) resetDepth()
    if (!picture) return
    target = picture
    point = event
    if (!animationRequest) animationRequest = requestAnimationFrame(applyPointerOffset)
    if (isTap) {
      clearTimeout(resetTimer)
      resetTimer = setTimeout(resetDepth, 850)
    }
  }
  root.addEventListener('pointermove', trackPointer)
  root.addEventListener('pointerup', trackPointer)
  root.addEventListener('pointercancel', resetDepth)
  root.addEventListener('pointerout', (event) => {
    if (target && event.pointerType === 'mouse' && !target.parentElement.contains(event.relatedTarget))
      resetDepth()
  })
  return (frame) => {
    if (frame === target) resetDepth()
  }
}
