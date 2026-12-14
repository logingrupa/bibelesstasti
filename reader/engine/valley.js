function drawTrees(landContext, line, layer, nextRandom, tint, gold, hillside) {
  for (let index = 0; index < 480; index++) {
    const [pointX, pointY] = line[Math.floor(nextRandom() * 139)]
    const positionX = pointX + nextRandom() * 7,
      positionY = pointY + nextRandom() ** 2 * 42,
      height = (nextRandom() + 0.17) * (6 + layer * 4)
    if (index % 11 === 0) {
      landContext.fillStyle = tint
      landContext.beginPath()
      landContext.ellipse(positionX, positionY - height, height * 0.28, height * 1.5, 0, 0, 2 * Math.PI)
      landContext.fill()
    } else {
      drawDisk(landContext, positionX, positionY, height * 0.44, tint)
      drawDisk(landContext, positionX + 2, positionY - height * 0.33, height * 0.32, hillside)
      landContext.fillStyle = gold + '88'
      landContext.fillRect(positionX + 2, positionY - height * 0.58, 2, 1.3)
    }
  }
}
import { blend, drawPolygon, drawDisk, addColorStops, createRandom } from './drawing.js'
function drawRidge(
  { landContext, palette, viewpoint, cameraX, cameraY, icy, gold, nextRandom },
  layer,
  edges,
) {
  const tone = palette[4 + Math.min(3, layer)]
  const surface = addColorStops(landContext.createLinearGradient(0, 245 + layer * 67, 0, 500 + layer * 70), [
    tone,
    blend(tone, palette[3], 0.6),
  ])
  const line = []
  for (let index = 1; index < edges.length; index++) {
    const [previousX, previousY] = edges[index - 1],
      [pointX, pointY] = edges[index]
    for (let sampleX = previousX; sampleX < pointX; sampleX += 3) {
      const fraction = (sampleX - previousX) / (pointX - previousX)
      const height =
        previousY +
        (pointY - previousY) * fraction +
        46 * Math.sin(sampleX * 0.009 + viewpoint + layer) +
        Math.sin(fraction * Math.PI) * (10 * Math.sin(sampleX * 0.074) + 4 * Math.cos(sampleX * 0.16)) +
        nextRandom() * 5
      line.push([sampleX - cameraX * (layer + 1) * 0.059, height - cameraY * (layer + 1) * 0.039])
    }
  }
  landContext.save()
  drawPolygon(landContext, surface, [...line, [955, 820], [-115, 820]])
  landContext.clip()
  const highlight = blend(tone, gold, icy ? 0.7 : 0.33),
    shadow = blend(tone, palette[8], 0.23)
  for (let index = 0; index < line.length - 10; index += 2) {
    const [pointX, pointY] = line[index],
      [positionX, positionY] = line[index + 8]
    const length = 12 + nextRandom() * 65
    const offsetX = (pointX < 200 ? -1 : 1) * length * (0.23 + nextRandom() * 0.78)
    const sunSide = (positionY - pointY) * (200 - pointX) > 0
    landContext.globalAlpha = 0.23 + nextRandom() * 0.37
    drawPolygon(landContext, sunSide ? highlight : shadow, [
      [pointX, pointY - 1],
      [positionX, positionY - 2],
      [positionX + offsetX, positionY + length * 0.59],
      [pointX + offsetX * 0.5, pointY + length],
    ])
    if (icy && pointY < 396)
      drawPolygon(landContext, '#fcffff', [
        [pointX, pointY - 4],
        [positionX, positionY - 4],
        [positionX - 8, positionY + 12 + nextRandom() * 24],
        [pointX + 3, pointY + 8],
      ])
  }
  for (let index = 0; index < 630; index++) {
    const [pointX, pointY] = line[Math.floor(nextRandom() * line.length)],
      depth = nextRandom() * 120
    landContext.globalAlpha = nextRandom() * 0.43
    drawDisk(landContext, pointX, pointY + depth, nextRandom() * 6 + 0.6, index % 2 ? tone : highlight)
  }
  landContext.restore()
}
function drawRiver({ landContext, cameraX, cameraY, gold, palette, nextRandom, darkness }) {
  const riverColor = blend('#51accc', palette[5], 0.15 + darkness * 0.8)
  const bank = (progress) => [
    184 + Math.sin(18 * progress - 1.6) * (12 + 137 * progress) + progress * 18 - cameraX * progress * 0.32,
    393 + 300 * progress - cameraY * progress * 0.31,
  ]
  const right = [],
    left = []
  for (let index = 0; index <= 200; index++) {
    const progress = index / 200,
      [positionX, positionY] = bank(progress),
      width = 3 + Math.pow(progress, 1.3) * 38 + nextRandom() * 3
    right.push([positionX + width, positionY])
    left.unshift([positionX - width, positionY])
  }
  drawPolygon(
    landContext,
    addColorStops(landContext.createLinearGradient(0, 400, 0, 620), [palette[9], riverColor, palette[9]]),
    right.concat(left),
  )
  for (let index = 0; index < 155; index++) {
    const progress = nextRandom(),
      [positionX, positionY] = bank(progress)
    landContext.fillStyle = index % 3 === 0 ? gold : palette[9]
    landContext.fillRect(
      positionX + (nextRandom() - 0.5) * progress * 54,
      positionY,
      1 + nextRandom() * 16 * progress,
      1 + nextRandom(),
    )
  }
}
function drawHills({ landContext, tint, nextRandom, gold, palette, viewpoint }) {
  for (let layer = 0; layer < 3; layer++) {
    const line = []
    for (let positionX = -90; positionX <= 900; positionX += 4)
      line.push([
        positionX,
        505 + 41 * layer + 43 * Math.sin(positionX * 0.016 + viewpoint + layer * 0.51) + nextRandom() * 8,
      ])
    const hillside = blend(palette[6], palette[7], 0.28 * layer)
    drawPolygon(
      landContext,
      hillside,
      line.concat([
        [900, 810],
        [-90, 810],
      ]),
    )
    drawTrees(landContext, line, layer, nextRandom, tint, gold, hillside)
  }
}
export function drawValley(view) {
  const { landContext, verseNumber, palette, season, weather, lightX, lightY } = view
  const nextRandom = createRandom(491 + verseNumber * 29)
  const icy = season === 'winter' || weather === 'snow'
  const gold = blend(palette[9], palette[3], 0.24)
  const tint = blend(palette[5], palette[8], 0.28)
  const terrain = { ...view, nextRandom, icy, gold, tint }
  drawRidge(terrain, 0, [
    [-70, 235],
    [28, 275],
    [76, 296],
    [122, 342],
    [203, 367],
    [265, 328],
    [363, 266],
    [439, 303],
    [560, 224],
    [900, 308],
  ])
  drawRidge(terrain, 1, [
    [-70, 302],
    [11, 312],
    [64, 361],
    [110, 365],
    [188, 397],
    [287, 364],
    [374, 339],
    [465, 317],
    [700, 310],
    [900, 245],
  ])
  drawRiver(terrain)
  drawRidge(terrain, 2, [
    [-75, 346],
    [-6, 374],
    [40, 411],
    [71, 440],
    [113, 472],
    [171, 494],
    [220, 517],
    [297, 465],
    [395, 422],
    [664, 356],
    [904, 339],
  ])
  for (let index = 0; index < 145; index++) {
    const positionX = nextRandom() * 123 - 18,
      positionY = 413 + positionX * 0.6 + nextRandom() * 49
    const width = 4 + nextRandom() * 9,
      height = 4 + nextRandom() * 8
    landContext.fillStyle = tint
    landContext.fillRect(positionX, positionY, width, height)
    landContext.fillStyle = blend(gold, palette[6], 0.15)
    landContext.fillRect(positionX + width * 0.58, positionY, width * 0.55, height)
    landContext.fillStyle = palette[9]
    landContext.fillRect(positionX - 1, positionY - 2, width * 1.25, 2)
    landContext.fillStyle = palette[8]
    landContext.fillRect(positionX + width * 0.7, positionY + height * 0.45, width * 0.17, height * 0.55)
  }
  drawHills(terrain)
  const glow = addColorStops(landContext.createRadialGradient(lightX, lightY, 20, lightX, lightY, 335), [
    gold + '9a',
    gold + '00',
  ])
  landContext.fillStyle = glow
  landContext.fillRect(0, 204, 630, 550)
}
