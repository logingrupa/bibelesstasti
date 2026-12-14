export function createRandom(initialSeed) {
  let seed = initialSeed
  return function nextRandom() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}
export function drawPolygon(context, color, points) {
  context.fillStyle = color
  context.beginPath()
  for (const point of points) context.lineTo(...point)
  context.closePath()
  context.fill()
}
export function addColorStops(gradient, colors) {
  colors.forEach((channel, index) => gradient.addColorStop(index / (colors.length - 1), channel))
  return gradient
}
export function drawDisk(context, positionX, positionY, radius, color) {
  context.fillStyle = color
  context.beginPath()
  context.arc(positionX, positionY, radius, 0, 2 * Math.PI)
  context.fill()
}
export const clamp = (value) => Math.min(1, Math.max(0, value))
export function blend(startColor, endColor, amount) {
  const parseChannels = (color) => [1, 3, 5].map((index) => parseInt(color.slice(index, index + 2), 16))
  const end = parseChannels(endColor)
  return (
    '#' +
    parseChannels(startColor)
      .map((channel, index) =>
        Math.round(channel + (end[index] - channel) * clamp(amount))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
