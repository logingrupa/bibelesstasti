import { blend, drawPolygon, drawDisk, clamp, addColorStops, createRandom } from './drawing.js'
function drawForeground({ airContext, palette, darkness, cloudCover, season, cameraX }, seconds) {
  const lit = blend(palette[9], palette[6], darkness * 0.74 + cloudCover * 0.18)
  const blades = [palette[8], blend(palette[7], palette[8], 0.6), palette[7], blend(palette[7], lit, 0.46)]
  const flower = season === 'spring',
    bare = season === 'winter'
  const nextRandom = createRandom(247)
  for (let index = 0; index < 130; index++) {
    const fraction = nextRandom(),
      positionX = fraction * 350 - 74 - cameraX * 0.5,
      positionY = 980 + nextRandom() * 74 - 64 * Math.cos(fraction * 4)
    const length = 24 + nextRandom() ** 2 * 115
    const offsetX = (0.6 - 0.4 * fraction + Math.sin(seconds * 1.6 - fraction * 4) * 0.23) * length
    const pointX = positionX + offsetX,
      pointY = positionY - length
    airContext.fillStyle = blades[index % 4]
    airContext.beginPath()
    airContext.moveTo(positionX - 3, positionY)
    airContext.quadraticCurveTo(positionX, positionY - length * 0.68, pointX, pointY)
    airContext.quadraticCurveTo(positionX + 10, positionY - length * 0.53, positionX + 4, positionY)
    airContext.fill()
    if (bare || index % 7 !== 0) continue
    const color = flower ? '#ffc9ce' : index % 3 ? '#fff6dd' : '#ffd36a'
    for (let petalIndex = 0; petalIndex < 5; petalIndex++)
      drawDisk(
        airContext,
        pointX + Math.cos(petalIndex * 1.26) * 7,
        pointY + Math.sin(petalIndex * 1.26) * 6,
        4.7,
        color,
      )
    drawDisk(airContext, pointX, pointY, 3.8, '#df8a30')
  }
}
function drawLightning(airContext, seconds) {
  const flash = clamp(1 - ((seconds + 0.03) % 5.7) * 1.5)
  if (flash > 0) {
    airContext.globalAlpha = flash * 0.13
    airContext.fillStyle = '#caeeff'
    airContext.fillRect(0, 0, 800, 1000)
    airContext.globalAlpha = flash
    airContext.save()
    airContext.shadowBlur = 17
    airContext.shadowColor = '#9bcbff'
    drawPolygon(airContext, '#efffff', [
      [245, 0],
      [175, 100],
      [194, 94],
      [103, 219],
      [133, 210],
      [62, 358],
      [119, 226],
      [83, 238],
      [181, 103],
      [164, 107],
      [233, 0],
    ])
    drawPolygon(airContext, '#bde6ff', [
      [128, 175],
      [67, 189],
      [70, 206],
      [0, 252],
      [65, 203],
      [62, 186],
    ])
    airContext.restore()
  }
}
function drawPollen(
  airContext,
  positionX,
  positionY,
  index,
  seconds,
  speed,
  flower,
  leaves,
  distance,
  darkness,
) {
  if (index % 2 === 0) {
    airContext.save()
    airContext.translate(positionX, positionY)
    airContext.rotate(index + seconds * 2)
    airContext.scale(speed, 0.58 + 0.36 * Math.sin(index + seconds * 3))
    drawPolygon(airContext, flower ? '#ffe9ee' : leaves ? '#ffc253' : '#d6ec8a', [
      [-7, 0],
      [-2, -4],
      [7, -2],
      [4, 2],
      [-1, 4],
    ])
    airContext.restore()
  } else {
    airContext.globalAlpha = 0.45 + 0.4 * Math.sin(index + seconds * 2)
    drawDisk(
      airContext,
      positionX,
      positionY,
      distance * distance * 3 + 0.4,
      darkness > 0.5 ? '#c3fcff' : '#ffe79d',
    )
  }
}
function drawParticles({ airContext, season, weather: kind, cameraX, darkness }, nextRandom, seconds) {
  const storm = kind === 'storm'
  const snow = kind === 'snow',
    rain = kind === 'rain' || storm
  const flower = season === 'spring',
    leaves = season === 'fall'
  const count = storm ? 425 : rain ? 255 : snow ? 174 : 67
  for (let index = 0; index < count; index++) {
    const distance = nextRandom(),
      speed = 0.38 + distance
    const originX = nextRandom() * 1000,
      originY = nextRandom() * 1150
    airContext.globalAlpha = 0.18 + 0.59 * distance
    if (rain) {
      const positionX = ((originX + seconds * speed * (storm ? 430 : 129)) % 1000) - 100,
        positionY = ((originY + seconds * speed * 1000) % 1150) - 90
      const height = 12 + 36 * distance
      drawPolygon(airContext, '#c7e4ffb4', [
        [positionX, positionY],
        [positionX + 1 + distance, positionY],
        [positionX + height * (storm ? 0.43 : 0.129), positionY + height],
      ])
    } else if (snow) {
      const positionX = ((originX + speed * 37 * seconds) % 1000) - 100 + Math.sin(seconds + index) * 23,
        positionY = ((originY + seconds * speed * 74) % 1150) - 80
      airContext.globalAlpha = 0.42 + 0.52 * distance
      drawDisk(airContext, positionX, positionY, 1 + 4 * distance * distance, '#f3fcff')
    } else {
      const positionX = ((originX + seconds * speed * 45 - cameraX * distance + 1000) % 1000) - 100
      const positionY =
        ((originY + seconds * speed * (flower || leaves ? 35 : 5)) % 1150) -
        80 +
        Math.sin(seconds + index) * 20
      drawPollen(airContext, positionX, positionY, index, seconds, speed, flower, leaves, distance, darkness)
    }
  }
  airContext.globalAlpha = 1
}

export function animateAir(view, seconds) {
  if (view.panel.indoor) return
  const { airContext, palette, verseNumber, darkness, cloudCover, weather, panel } = view
  airContext.clearRect(0, 0, 800, 1000)
  if (panel.foreground) drawForeground(view, seconds)
  const nextRandom = createRandom(785 + verseNumber)
  const kind = weather
  if (darkness < 0.48 && cloudCover < 0.66)
    for (let index = 0; index < 8; index++) {
      let positionX = 370 - ((50 * seconds + nextRandom() * 200 + 160) % 450),
        positionY = 228 - nextRandom() * 86 - 24 * Math.sin(0.5 * seconds + index * 0.55)
      let width = 4 + nextRandom() * 10,
        height = width * Math.sin(seconds * 5 + index)
      drawPolygon(airContext, palette[8], [
        [positionX - width, positionY - height * 0.65],
        [positionX - 3, positionY - 2],
        [positionX, positionY],
        [positionX + 5, positionY - 3],
        [positionX + width, positionY - height * 0.8],
        [positionX, positionY + 3],
      ])
    }
  if (kind === 'mist') {
    for (let index = 0; index < 11; index++) {
      let positionX = ((seconds * 27 + nextRandom() * 1660) % 1660) - 430,
        positionY = 290 + nextRandom() * 660
      airContext.save()
      airContext.translate(positionX, positionY)
      airContext.scale(1, 0.23)
      const glow = airContext.createRadialGradient(0, 0, 0, 0, 0, 440)
      drawDisk(airContext, 0, 0, 440, addColorStops(glow, ['#e7f2ff54', '#edf2ff00']))
      airContext.restore()
    }
  }
  if (kind === 'storm') drawLightning(airContext, seconds)
  drawParticles(view, nextRandom, seconds)
}
