import { drawPolygon, drawDisk, addColorStops, createRandom } from './drawing.js'
function vertex(positionX, positionY, distance) {
  return [(positionX - 400) * distance, (positionY - 370) * distance, distance]
}
function drawTravelers({ landContext, palette, darkness }, nextRandom, ground, road) {
  for (let travelerIndex = 0; travelerIndex < 28; travelerIndex++) {
    let progress = Math.pow(travelerIndex / 28, 1.43),
      [positionX, positionY] = road(progress)
    let [pointX, pointY] = ground(positionX + (nextRandom() - 0.5) * 60 * progress, positionY)
    let height = (10 + 84 * progress) * (0.68 + 0.45 * nextRandom()),
      width = height * 0.21
    const color = palette[8]
    drawPolygon(landContext, palette[8] + '66', [
      [pointX - width, pointY],
      [pointX + width, pointY],
      [pointX - 2 * width, pointY + height * 0.45],
    ])
    drawPolygon(landContext, color, [
      [pointX - width, pointY - height * 0.1],
      [pointX - width * 0.66, pointY - height * 0.71],
      [pointX, pointY - height * 0.9],
      [pointX + width * 0.68, pointY - height * 0.7],
      [pointX + width, pointY - height * 0.1],
    ])
    drawDisk(landContext, pointX, pointY - height * 0.87, height * 0.118, color)
    drawPolygon(landContext, palette[9], [
      [pointX - width, pointY - height * 0.1],
      [pointX - width * 0.66, pointY - height * 0.72],
      [pointX, pointY - height * 0.82],
      [pointX - width * 0.44, pointY - height * 0.65],
    ])
    landContext.fillStyle = color
    for (let side of [-1, 1])
      landContext.fillRect(
        pointX + side * 0.43 * width - 0.11 * width,
        pointY - height * 0.2,
        0.25 * width,
        height * 0.2,
      )
    if (darkness > 0.2 && travelerIndex % 3 === 0) {
      const glow = landContext.createRadialGradient(
        pointX + width,
        pointY - height,
        0,
        pointX + width,
        pointY - height,
        4 + width * 2,
      )
      landContext.fillStyle = addColorStops(glow, ['#ffeb99', '#ff7b2244', '#ff762000'])
      landContext.fillRect(pointX - 40, pointY - height - 47, 99, 94)
      drawDisk(landContext, pointX + width, pointY - height, 1 + width * 0.13, '#fff7b2')
    }
    if (travelerIndex % 6 === 2) {
      landContext.fillRect(pointX + width, pointY - height * 1.23, Math.max(1, width * 0.12), height * 1.23)
      drawPolygon(landContext, palette[6], [
        [pointX + width, pointY - height * 1.23],
        [pointX + width * 3.1, pointY - height * 1.4],
        [pointX + width * 2.7, pointY - height * 1.19],
        [pointX + width * 3, pointY - height * 1.13],
        [pointX + width, pointY - height * 0.99],
      ])
    }
  }
}
export function drawPilgrims(view) {
  const { landContext, palette, cameraX, cameraY, cameraZ } = view
  function project([positionX, positionY, depth]) {
    const fraction = 1 / (depth - cameraZ)
    return [400 + (positionX - cameraX) * fraction, 370 + (positionY - cameraY) * fraction]
  }
  const nextRandom = createRandom(938)
  const ground = (positionX, positionY) =>
    project(vertex(positionX, positionY, 1 / (0.4 + (positionY - 590) * 0.00165)))
  const road = (progress) => [
    211 - 145 * progress + Math.sin(progress * 12 - 0.6) * (37 + 67 * progress),
    582 + 465 * progress,
  ]
  const ridge = []
  for (let index = -12; index <= 90; index++) {
    const positionX = index * 9
    ridge.push(
      ground(
        positionX,
        594 + Math.sin(positionX * 0.024) * 17 + Math.abs(positionX - 175) * 0.32 + nextRandom() * 12,
      ),
    )
  }
  drawPolygon(
    landContext,
    palette[7],
    ridge.concat([
      [920, 1100],
      [-180, 1100],
    ]),
  )
  const near = [],
    far = []
  for (let index = 0; index <= 120; index++) {
    const progress = index / 120,
      [positionX, positionY] = road(progress)
    const width = 4 + 82 * progress * progress + nextRandom() * 3
    near.push(ground(positionX + width, positionY))
    far.unshift(ground(positionX - width, positionY))
  }
  drawPolygon(
    landContext,
    addColorStops(landContext.createLinearGradient(0, 570, 0, 1020), [palette[5], palette[9], palette[6]]),
    [...near, ...far],
  )
  for (let index = 0; index < 460; index++) {
    const progress = nextRandom(),
      [positionX, positionY] = road(progress),
      width = 4 + 82 * progress * progress
    const [pointX, pointY] = ground(
      positionX + (nextRandom() - 0.5) * width * 2,
      positionY + nextRandom() * 3,
    )
    drawPolygon(landContext, palette[7] + '70', [
      [pointX, pointY],
      [pointX + nextRandom() * 25 * progress, pointY],
      [pointX - 3, pointY - 3 * progress],
    ])
  }
  drawTravelers(view, nextRandom, ground, road)
  drawBank(landContext, palette, nextRandom, ground)
}
function drawBank(landContext, palette, nextRandom, ground) {
  const bank = []
  for (let index = 0; index <= 60; index++) {
    const positionX = index * 10 - 90,
      positionY = 843 + 118 * Math.sin(positionX * 0.01) + nextRandom() * 21
    bank.push(ground(positionX, positionY))
  }
  drawPolygon(
    landContext,
    palette[8],
    bank.concat([
      [590, 1300],
      [-250, 1300],
    ]),
  )
  for (const [pointX, pointY] of bank)
    for (let side = 0; side < 4; side++) {
      const height = 10 + nextRandom() * 57
      drawPolygon(landContext, palette[8], [
        [pointX - 3, pointY + 16],
        [pointX + 8, pointY + 16],
        [pointX - 10 + nextRandom() * 42, pointY - height],
      ])
    }
}
