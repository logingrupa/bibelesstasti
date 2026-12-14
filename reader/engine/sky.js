function drawStars(context, nextRandom, darkness, cloudCover) {
  for (let index = 0; index < 870; index++) {
    let pointX = nextRandom() * 800,
      pointY =
        index < 440 ? nextRandom() * 362 : 290 - pointX * 0.53 + (nextRandom() + nextRandom() - 1) * 120
    context.globalAlpha = darkness * nextRandom() * (1 - 0.86 * cloudCover)
    drawDisk(context, pointX, pointY, nextRandom() ** 4 * 1.6 + 0.4, '#dbedff')
    if (index % 42 === 0)
      drawPolygon(context, '#ffffff', [
        [pointX - 1, pointY],
        [pointX, pointY - 7],
        [pointX + 1, pointY],
        [pointX, pointY + 7],
      ])
  }
}
import { blend, drawPolygon, drawDisk, addColorStops, createRandom } from './drawing.js'
function drawClouds({ landContext, palette, darkness, cloudCover, verseNumber, cameraX, cameraY }) {
  const lit = blend('#fffbed', palette[2], Math.max(darkness, cloudCover))
  const shade = blend('#a1c9de', palette[1], 0.28 + darkness * 0.67)
  const nextRandom = createRandom(726 + verseNumber * 37)
  const cloud = (positionX, positionY, width, height) => {
    landContext.save()
    landContext.translate(positionX - cameraX * 0.034, positionY - cameraY * 0.034)
    landContext.scale(width / 300, height / 130)
    const clumps = []
    for (let index = 0; index < 38; index++) {
      const offsetX = nextRandom() * 280,
        arch = Math.sin((offsetX / 280) * Math.PI),
        radius = (0.15 + arch) * nextRandom() * 50 + 8
      clumps.push([offsetX, -arch * (37 + nextRandom() * 39) + 10, radius])
    }
    for (const [offsetX, offsetY, radius] of clumps) {
      drawDisk(landContext, offsetX, offsetY - 5, radius + 1, lit)
      for (let stepIndex = 0; stepIndex < 4; stepIndex++)
        drawDisk(
          landContext,
          offsetX + (nextRandom() - 0.5) * radius * 1.7,
          offsetY - radius * 0.78,
          nextRandom() * radius * 0.33,
          lit,
        )
    }
    landContext.fillStyle = lit
    landContext.fillRect(22, -40, 250, 42)
    landContext.globalAlpha = 0.62
    for (const [offsetX, offsetY, radius] of clumps) {
      drawDisk(landContext, offsetX - 3, offsetY + 15, radius * 0.83, shade)
      for (let index = 0; index < 6; index++)
        drawDisk(
          landContext,
          offsetX + (nextRandom() - 0.5) * radius * 1.52,
          offsetY - radius * 0.55 + nextRandom() * 12,
          radius * (0.09 + 0.18 * nextRandom()),
          shade,
        )
    }
    landContext.globalAlpha = 0.57
    for (let index = 0; index < 40; index++) {
      const offsetX = nextRandom() * 340 - 20,
        offsetY = nextRandom() * 33 - 6
      drawPolygon(landContext, index % 3 === 0 ? lit : shade, [
        [offsetX - 64, offsetY + 6],
        [offsetX, offsetY - 6],
        [offsetX + 80, offsetY - 4],
        [offsetX + 13, offsetY + 1],
      ])
    }
    landContext.restore()
  }
  cloud(-154, 175, 236, 93)
  cloud(427, 87, 565, 158)
  cloud(217, 222, 386, 87)
  cloud(-75, 268, 168, 41)
  cloud(527, 263, 338, 59)
  if (cloudCover > 0.38) cloud(-115, 125, 530, 184)
}
export function drawSky(view) {
  const { landContext, palette, darkness, cloudCover, lightX, lightY, lowSun, altitude, daylight } = view
  const nextRandom = createRandom(414)
  const context = landContext
  context.fillStyle = addColorStops(context.createLinearGradient(0, 0, 0, 430), palette.slice(1, 4))
  context.fillRect(0, 0, 800, 1000)
  const positionX = lightX,
    positionY = lightY
  if (darkness > 0) {
    drawStars(context, nextRandom, darkness, cloudCover)
  }
  context.globalAlpha = lowSun ? 0 : 1 - cloudCover * 0.96
  const moon = altitude < 0
  const glow = addColorStops(
    context.createRadialGradient(positionX, positionY, 15, positionX, positionY, moon ? 190 : 310),
    moon
      ? ['#a4efffbc', '#578dfb49', '#179cec00']
      : ['#ffffcc', blend('#ffcb5a', '#ffeeb3', daylight) + '99', '#ff904400'],
  )
  context.fillStyle = glow
  context.fillRect(0, 0, 800, 640)
  if (!moon)
    for (let index = 0; index < 30; index++) {
      let edge = nextRandom() * 1400 - 600
      drawPolygon(context, '#fff4b211', [
        [positionX, positionY],
        [edge, -10],
        [edge + nextRandom() * 60, -10],
      ])
    }
  if (moon) {
    drawDisk(context, positionX, positionY, 44, '#e1faff')
    drawDisk(context, positionX + 3, positionY - 2, 40, '#bde6ff')
    const marks = [
      [-13, -11, 11],
      [14, 17, 9],
      [4, 21, 6],
      [-19, 7, 5],
      [9, -19, 8],
      [21, -8, 4],
      [25, 10, 3],
    ]
    for (const [offsetX, offsetY, radius] of marks) {
      drawDisk(context, positionX + offsetX, positionY + offsetY, radius, '#82c4f16e')
      drawDisk(context, positionX + offsetX + 2, positionY + offsetY + 1, radius * 0.79, '#c7e9f98a')
    }
  } else {
    drawDisk(context, positionX, positionY, 56 - daylight * 14, '#fffadc')
    drawDisk(context, positionX, positionY, 49 - daylight * 14, '#ffffed')
  }
  context.globalAlpha = 1
  drawClouds(view)
}
