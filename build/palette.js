const colors = `100f26 22213c 3c2540 582939 733b34 9b4239 c04334 e56339 ed9150 f7b061 ffd576 ffe9a7 fff7dc
 b16b4b d88457 eca471 f6bf92 fdd7aa 754841 a47a68 c89d7d dcc09f e8d4b8 364152 4f6481 7086a1 93a9b5 122d45
 145262 16767b 26a1a1 7acbba b9e5d7 113b3f 1b5b4b 368158 779652 afb857 d7d580 e7ad33 c97629 8c481e 54232d
 802644 b73b43 26345b 424979 61649b 8479af a591be 477dab 619fbf 9ac6cb 333048 463748 675352 817269 454932 747740
 36202b 78523b 281926 674357 494760 554f6a 292949 191b35 281934 1b2333`
  .split(/\s+/)
  .map((value) => parseInt(value, 16))

function linear(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
}
function component(value) {
  return value > 0.008856 ? Math.cbrt(value) : 7.787 * value + 16 / 116
}
function lab(red, green, blue) {
  const first = component((0.4124564 * red + 0.3575761 * green + 0.1804375 * blue) / 0.95047)
  const second = component(0.2126729 * red + 0.7151522 * green + 0.072175 * blue)
  const third = component((0.0193339 * red + 0.119192 * green + 0.9503041 * blue) / 1.08883)
  return [116 * second - 16, 500 * (first - second), 200 * (second - third)]
}
const swatches = colors.map((color) =>
  lab(...[16, 8, 0].map((shift) => linear(((color >> shift) & 255) / 255))),
)
function nearest([lightness, greenRed, blueYellow]) {
  let distance = Infinity,
    closest = 0
  for (const [index, [light, red, yellow]] of swatches.entries()) {
    const difference = (lightness - light) ** 2 + (greenRed - red) ** 2 + (blueYellow - yellow) ** 2
    if (difference < distance) {
      distance = difference
      closest = index
    }
  }
  return closest
}
export function paletteTable() {
  const steps = 24
  const values = Array.from({ length: steps }, (unused, index) => linear(index / (steps - 1)))
  const lookup = Buffer.alloc(steps ** 3)
  for (let index = 0; index < lookup.length; index++) {
    const sample = [1, steps, steps ** 2].map((stride) => values[Math.floor(index / stride) % steps])
    lookup[index] = nearest(lab(...sample))
  }
  return { steps, colors, indices: lookup.toString('base64') }
}
