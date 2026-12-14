import { chapter } from '../context.js'
import { renderLandscape } from '../engine/landscape.js'
export function scopeIllustrationIdentifiers(illustration, scope) {
  return illustration
    .replace(/\bid="([^"]+)"/g, 'id="' + scope + '$1"')
    .replace(/url\(#([^)]+)\)/g, 'url(#' + scope + '$1)')
    .replace(/(href="#)([^"]+)"/g, '$1' + scope + '$2"')
}
export function createStage(frame, panel, settings, scope = '') {
  const { scene, verseNumber } = panel
  const figure = chapter.portraits[panel.actor] || ''
  const color = scope + 'light' + verseNumber
  const art =
    scopeIllustrationIdentifiers(chapter.renderScene(scene), scope + 's' + verseNumber + '-') +
    scopeIllustrationIdentifiers(figure, scope + 'a' + verseNumber + '-')
  frame.innerHTML = `<canvas></canvas><svg width="0" height="0"><defs><filter id="${color}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></defs></svg>
 <div class="art" style="filter:url(#${color})">${art}</div><canvas></canvas>`
  const layers = [...frame.querySelectorAll('canvas')]
  const width = Math.min(1152, Math.ceil(frame.clientWidth * Math.min(devicePixelRatio, 2)))
  const contexts = layers.map((canvas) => {
    canvas.width = width
    canvas.height = Math.round(width * 1.25)
    const context = canvas.getContext('2d')
    context.setTransform(canvas.width / 800, 0, 0, canvas.height / 1000, 0, 0)
    return context
  })
  const lighting = frame.querySelector('feColorMatrix')
  let hour,
    season,
    weather,
    animate,
    time = 0.9
  function relight() {
    const nextHour = settings.hour ?? panel.hour
    const nextWeather = settings.weather === 'story' ? panel.weather : settings.weather
    if (hour === nextHour && season === settings.season && weather === nextWeather) return
    hour = nextHour
    season = settings.season
    weather = nextWeather
    animate = renderLandscape(...contexts, lighting, panel, hour, season, weather)
    animate(time)
  }
  const illustrations = [...frame.querySelectorAll('.art svg')]
  let running
  const motion = (play) => {
    if (play === running) return
    running = play
    for (const illustration of illustrations)
      play ? illustration.unpauseAnimations() : illustration.pauseAnimations()
    frame.classList.toggle('alive', play)
  }
  motion(false)
  relight()
  return {
    motion,
    relight,
    paint(seconds) {
      if (!running) return
      time = Math.floor(seconds * 12) / 12
      animate(time)
    },
    release() {
      motion(false)
      for (const canvas of layers) canvas.width = canvas.height = 0
      frame.replaceChildren()
    },
  }
}
