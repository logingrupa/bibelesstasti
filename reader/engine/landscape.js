import { blend, drawDisk, addColorStops } from './drawing.js'
import { drawSky } from './sky.js'
import { calculateLighting } from './lighting.js'
import { drawGrove } from './grove.js'
import { drawValley } from './valley.js'
import { drawPilgrims } from './pilgrims.js'
import { animateAir } from './air.js'
export function renderLandscape(landContext, airContext, lighting, panel, hour, season, weather) {
  const verseNumber = panel.verseNumber
  const colors = calculateLighting(lighting, hour, season, weather)
  const { palette, darkness, cloudCover, altitude } = colors
  const lowSun = panel.lowSunX !== undefined && altitude >= 0 && altitude < 0.25
  const viewpoint = verseNumber * 2.39
  const cameraX = Math.sin(verseNumber * 3) * 52,
    cameraY = Math.cos(verseNumber) * 14,
    cameraZ = -0.03 * (verseNumber % 4)
  const view = {
    ...colors,
    landContext,
    airContext,
    panel,
    verseNumber,
    season,
    weather,
    viewpoint,
    cameraX,
    cameraY,
    cameraZ,
    lowSun,
  }
  drawSky(view)
  landContext.save()
  if (panel.mirror) {
    landContext.translate(800, 0)
    landContext.scale(-1, 1)
  }
  drawValley(view)
  landContext.restore()
  if (lowSun) {
    const positionX = panel.lowSunX
    landContext.globalAlpha = 1 - cloudCover
    drawDisk(landContext, positionX, 396, 76, palette[9])
    landContext.globalAlpha = 1
  }
  landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 120, 0, 660), [
    palette[3] + '00',
    palette[3] + '1c',
    palette[3] + '4f',
    palette[3] + '08',
    palette[3] + '00',
  ])
  landContext.fillRect(0, 120, 800, 560)
  if (weather === 'mist' || weather === 'snow') {
    const mist = blend('#edf9ff', '#a2b9ec', darkness)
    landContext.globalAlpha = weather === 'mist' ? 0.81 : 0.33
    landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 180, 0, 770), [
      mist + '00',
      mist + 'ff',
      mist + 'ef',
      mist + '00',
    ])
    landContext.fillRect(0, 100, 800, 760)
    landContext.globalAlpha = 1
  }
  landContext.fillStyle = addColorStops(landContext.createLinearGradient(0, 604, 0, 1000), [
    palette[7] + '00',
    palette[7],
    palette[8],
  ])
  landContext.fillRect(0, 604, 800, 396)
  if (panel.pilgrims) drawPilgrims(view)
  if (panel.grove) drawGrove(view)
  return (seconds) => animateAir(view, seconds)
}
