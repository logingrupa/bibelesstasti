const side = 32
export const cellSize = 0.19
const step = 1 / 60
const speed = 3.4
const courant = ((speed * step) / cellSize) ** 2
export function waveField() {
  const field = new Float32Array(side ** 2)
  const velocity = new Float32Array(field.length)
  const origin = [0, 0, 0, 0]
  let life = 0,
    carry = 0
  function disturb(point, wall, strength) {
    const mode = wall ? 2 : 1,
      axis = wall ? 1 : 0
    if (origin[3] !== mode || Math.hypot(point[axis] - origin[axis], point[2] - origin[2]) > 1.8) {
      field.fill(0)
      velocity.fill(0)
      origin.splice(0, 4, ...point, mode)
    }
    const row = 15.5 + (point[axis] - origin[axis]) / cellSize
    const column = 15.5 + (point[2] - origin[2]) / cellSize
    for (let index = 0; index < field.length; index++) {
      const radius = (Math.floor(index / side) - row) ** 2 + ((index % side) - column) ** 2
      field[index] = Math.max(-0.24, field[index] - strength * Math.exp(-radius * 0.53))
    }
    life = 3.6
  }
  function simulate() {
    for (let index = side + 1; index < field.length - side - 1; index++) {
      const column = index % side
      if (!column || column === side - 1) continue
      const curve =
        field[index - 1] + field[index + 1] + field[index - side] + field[index + side] - 4 * field[index]
      const edge = Math.min(
        column,
        side - 1 - column,
        Math.floor(index / side),
        side - 1 - Math.floor(index / side),
      )
      velocity[index] = (velocity[index] + curve * courant) * (edge < 4 ? 0.73 : 0.981)
    }
    for (let index = 0; index < field.length; index++) field[index] += velocity[index]
  }
  function advance(seconds) {
    if (!life) return
    life = Math.max(0, life - seconds)
    if (!life) {
      origin[3] = 0
      field.fill(0)
      velocity.fill(0)
      carry = 0
      return
    }
    carry += Math.min(6 * step, seconds)
    while (carry >= step) {
      simulate()
      carry -= step
    }
  }
  return {
    field,
    origin,
    disturb,
    advance,
    get active() {
      return life > 0
    },
  }
}
