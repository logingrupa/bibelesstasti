export function place(positionX, positionY, scaleFactor, body, flip = 1) {
  return `<g transform="translate(${positionX} ${positionY}) scale(${scaleFactor * flip} ${scaleFactor})">${body}</g>`
}
export const repeat = (count, paint) =>
  Array.from({ length: count }, (unusedValue, index) => paint(index)).join('')
