function drawLeaves(landContext, pointX, pointY, colors, spring, nextRandom) {
  for (let index = 0; index < 17; index++) {
    const leafAngle = nextRandom() * 6.28,
      offsetX = nextRandom() * 28,
      offsetY = nextRandom() * 21
    const leafX = pointX + Math.cos(leafAngle) * offsetX,
      leafY = pointY + Math.sin(leafAngle) * offsetY
    const color = colors[index < 8 ? 0 : index < 14 ? 1 : 2]
    if (spring) drawDisk(landContext, leafX, leafY, 2 + nextRandom() * 5, color)
    else
      drawPolygon(landContext, color, [
        [leafX, leafY],
        [leafX + 6, leafY - 7],
        [leafX + 13, leafY - 8],
        [leafX + 8, leafY - 2],
      ])
  }
}
import { blend, drawPolygon, drawDisk, createRandom } from './drawing.js'
export function drawGrove({ landContext, palette, cameraX, cameraY, cloudCover, darkness, season, weather }) {
  const nextRandom = createRandom(931)
  const spring = season === 'spring',
    fall = season === 'fall',
    winter = season === 'winter'
  const leaves = spring
    ? ['#c63457', '#ffd5c1', '#fff1e0']
    : fall
      ? ['#9c242a', '#ff6d17', '#ffd83c']
      : ['#234442', '#697b49', '#ffcf69']
  const colors = leaves.map((color) => blend(color, palette[7], darkness * 0.65 + cloudCover * 0.27))
  landContext.save()
  landContext.translate(-cameraX * 0.33, -cameraY * 0.32)
  function branch(positionX, positionY, angle, size, depth) {
    const pointX = positionX + Math.cos(angle) * size,
      pointY = positionY + Math.sin(angle) * size,
      width = size * 0.07
    drawPolygon(landContext, palette[8], [
      [positionX - width, positionY],
      [positionX + width, positionY + 2],
      [pointX + width * 0.6, pointY],
      [pointX - width * 0.7, pointY],
    ])
    if (winter || weather === 'snow')
      drawPolygon(landContext, palette[9] + 'bd', [
        [positionX - width, positionY],
        [pointX - width * 0.7, pointY],
        [positionX - width * 0.68, positionY + 3],
      ])
    if (depth > 0) {
      branch(
        pointX,
        pointY,
        angle - 0.18 - nextRandom() * 0.52,
        size * (0.58 + nextRandom() * 0.21),
        depth - 1,
      )
      branch(
        pointX,
        pointY,
        angle + 0.19 + nextRandom() * 0.6,
        size * (0.63 + nextRandom() * 0.17),
        depth - 1,
      )
    } else if (!winter) {
      drawLeaves(landContext, pointX, pointY, colors, spring, nextRandom)
    }
  }
  branch(-53, 705, -1.12, 97, 5)
  branch(-30, 663, -0.73, 82, 4)
  landContext.restore()
}
