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
  const covered =
    card?.viewport.matches(':modal') || (overlay.isConnected && overlay.offsetWidth >= root.offsetWidth)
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
  const near = positions
    .filter((position) => position.distance < 155)
    .sort((first, second) => first.distance - second.distance)
    .slice(0, card ? 5 : 6)
  return { near, covered }
}
function releaseDistantFrames(active, near, resetDepth) {
  for (const [frame, view] of active) {
    if (!near.some((position) => position.frame === frame)) {
      resetDepth(frame)
      view.release()
      active.delete(frame)
    }
  }
}
function updateVisibleFrames(near, active, resetDepth, settings, covered, play) {
  releaseDistantFrames(active, near, resetDepth)
  let visible = false
  for (const { frame, index, distance } of near) {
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
function updateCard(card, settings, play) {
  let cardVisible = false
  if (card) {
    const pane = card.viewport.getBoundingClientRect()
    const bounds = card.picture.getBoundingClientRect()
    const inView = bounds.top < pane.bottom && bounds.bottom > pane.top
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
  let ticking = 0,
    painted = 0,
    last = 0,
    elapsed = 0
  function tick(now) {
    ticking = 0
    if (now - last > 40) {
      elapsed += Math.min(0.07, (now - last) / 1000)
      last = now
      for (const view of active.values()) view.paint(elapsed)
      card?.view?.paint(elapsed)
    }
    if (!settings.paused && !document.hidden) ticking = requestAnimationFrame(tick)
  }
  function update() {
    painted = 0
    const { near, covered } = measureFrames(root, frames, articles, card, overlay, progress)
    const play = !settings.paused && !document.hidden
    const visible = updateVisibleFrames(near, active, resetDepth, settings, covered, play)
    const cardVisible = updateCard(card, settings, play)
    const shouldAnimate = play && (visible || cardVisible)
    if (!ticking && shouldAnimate) ticking = requestAnimationFrame(tick)
    if (ticking && !shouldAnimate) {
      cancelAnimationFrame(ticking)
      ticking = 0
    }
  }
  function schedule() {
    if (!painted) painted = requestAnimationFrame(update)
  }
  const paneObserver = new ResizeObserver(schedule)
  function setCard(table, panel, viewport) {
    card?.viewport.removeEventListener('scroll', schedule)
    paneObserver.disconnect()
    card?.view?.release()
    card = table ? { table, panel, viewport, picture: table.querySelector('.picture') } : null
    if (card) {
      viewport.addEventListener('scroll', schedule, { passive: true })
      paneObserver.observe(viewport)
    }
    update()
  }
  function refresh() {
    releaseDistantFrames(active, [], resetDepth)
    setCard(card?.table, card?.panel, card?.viewport)
  }
  const observer = new IntersectionObserver(schedule, { root, rootMargin: '150px' })
  for (const frame of frames) observer.observe(frame)
  root.addEventListener('scroll', schedule, { passive: true })
  let width = root.clientWidth
  new ResizeObserver(() => {
    if (width !== root.clientWidth) {
      width = root.clientWidth
      refresh()
    } else schedule()
  }).observe(root)
  document.addEventListener('visibilitychange', schedule)
  update()
  return { update, setCard }
}
