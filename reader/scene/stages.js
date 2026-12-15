import { chapter } from '../context.js'
import { createStage } from './create-stage.js'
import { bindPointerDepth } from './pointer-depth.js'
function measureFrames(root, frames, articles, card, overlay, progress) {
  const box = root.getBoundingClientRect()
  const positions = frames.map((frame, index) => {
    const bounds = frame.getBoundingClientRect()
    const distance = Math.max(bounds.top - box.bottom, box.top - bounds.bottom)
    const article = articles[index].getBoundingClientRect()
    return { frame, index, distance, top: article.top - box.top }
  })
  const mapOpen = Boolean(document.querySelector('.atlas:modal, .map-view:modal'))
  const covered =
    mapOpen ||
    card?.viewport.matches(':modal') ||
    (overlay.isConnected && overlay.offsetWidth >= root.offsetWidth)
  for (const { frame, index, distance } of positions) {
    const obscured = distance < 0 && positions[index + 1]?.top <= 1
    if (frame.parentElement.inert !== obscured) frame.parentElement.inert = obscured
  }
  const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 1
  const focus = atEnd
    ? positions.at(-1)
    : positions.findLast(
        (position, index) =>
          !index ||
          position.top < Math.min(box.height * 0.32, (position.top - positions[index - 1].top) * 0.5),
      )
  progress(focus.index + 1)
  const nearbyFrames = positions
    .filter((position) => position.distance < 155)
    .sort((first, second) => first.distance - second.distance)
    .slice(0, card ? 5 : 6)
  return { nearbyFrames, covered, mapOpen }
}
function releaseDistantFrames(active, nearbyFrames, resetDepth) {
  for (const [frame, view] of active) {
    if (!nearbyFrames.some((position) => position.frame === frame)) {
      resetDepth(frame)
      view.release()
      active.delete(frame)
    }
  }
}
function updateVisibleFrames(nearbyFrames, active, resetDepth, settings, covered, play) {
  releaseDistantFrames(active, nearbyFrames, resetDepth)
  let visible = false
  for (const { frame, index, distance } of nearbyFrames) {
    if (!active.has(frame)) active.set(frame, createStage(frame, chapter.panels[index], settings))
    const view = active.get(frame)
    const inView = !covered && distance < 0 && !frame.parentElement.inert
    if (inView) {
      visible = true
      view.relight()
    }
    if (!play || !inView) resetDepth(frame)
    view.motion(play && inView)
  }
  return visible
}
function updateCard(card, settings, play, mapOpen) {
  let cardVisible = false
  if (card) {
    const pane = card.viewport.getBoundingClientRect()
    const bounds = card.picture.getBoundingClientRect()
    const inView = !mapOpen && bounds.top < pane.bottom && bounds.bottom > pane.top
    cardVisible = inView && !card.table.classList.contains('reverse-side')
    if (inView && !card.view) card.view = createStage(card.picture, card.panel, settings, 'relic-')
    if (cardVisible) card.view.relight()
    card.view?.motion(play && cardVisible)
  }
  return cardVisible
}
export function manageStages(root, settings, overlay, progress) {
  const frames = [...root.querySelectorAll('.picture')]
  const articles = frames.map((frame) => frame.closest('article'))
  const active = new Map()
  const resetDepth = bindPointerDepth(root)
  let card
  let animationRequest = 0,
    layoutRequest = 0,
    previousTime = 0,
    elapsedSeconds = 0
  function animateFrames(now) {
    animationRequest = 0
    if (now - previousTime > 40) {
      elapsedSeconds += Math.min(0.07, (now - previousTime) / 1000)
      previousTime = now
      for (const view of active.values()) view.paint(elapsedSeconds)
      card?.view?.paint(elapsedSeconds)
    }
    if (!settings.paused && !document.hidden) animationRequest = requestAnimationFrame(animateFrames)
  }
  function update() {
    layoutRequest = 0
    const { nearbyFrames, covered, mapOpen } = measureFrames(root, frames, articles, card, overlay, progress)
    const play = !settings.paused && !document.hidden
    const visible = updateVisibleFrames(nearbyFrames, active, resetDepth, settings, covered, play)
    const cardVisible = updateCard(card, settings, play, mapOpen)
    const shouldAnimate = play && (visible || cardVisible)
    if (!animationRequest && shouldAnimate) animationRequest = requestAnimationFrame(animateFrames)
    if (animationRequest && !shouldAnimate) {
      cancelAnimationFrame(animationRequest)
      animationRequest = 0
    }
  }
  function scheduleLayout() {
    if (!layoutRequest) layoutRequest = requestAnimationFrame(update)
  }
  const paneObserver = new ResizeObserver(scheduleLayout)
  function setCard(table, panel, viewport) {
    card?.viewport.removeEventListener('scroll', scheduleLayout)
    paneObserver.disconnect()
    card?.view?.release()
    card = table ? { table, panel, viewport, picture: table.querySelector('.picture') } : null
    if (card) {
      viewport.addEventListener('scroll', scheduleLayout, { passive: true })
      paneObserver.observe(viewport)
    }
    update()
  }
  function rebuildStages() {
    releaseDistantFrames(active, [], resetDepth)
    setCard(card?.table, card?.panel, card?.viewport)
  }
  const observer = new IntersectionObserver(scheduleLayout, { root, rootMargin: '150px' })
  for (const frame of frames) observer.observe(frame)
  root.addEventListener('scroll', scheduleLayout, { passive: true })
  let width = root.clientWidth
  new ResizeObserver(() => {
    if (width !== root.clientWidth) {
      width = root.clientWidth
      rebuildStages()
    } else scheduleLayout()
  }).observe(root)
  document.addEventListener('visibilitychange', scheduleLayout)
  update()
  return { update, setCard }
}
