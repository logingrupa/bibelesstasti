export function triangleHeight(heights, columns, row, column) {
  const rows = heights.length / columns
  const vertical = Math.max(0, Math.min(rows - 1, row))
  const horizontal = Math.max(0, Math.min(columns - 1, column))
  const top = Math.min(rows - 2, Math.floor(vertical))
  const left = Math.min(columns - 2, Math.floor(horizontal))
  const index = top * columns + left
  const across = horizontal - left,
    down = vertical - top
  const corner = down > across ? heights[index + columns] : heights[index + 1]
  return (
    heights[index] * (1 - Math.max(across, down)) +
    heights[index + columns + 1] * Math.min(across, down) +
    corner * Math.abs(down - across)
  )
}
