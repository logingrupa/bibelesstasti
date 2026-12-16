import { blend, clamp } from './drawing.js'
const seasons = {
  spring: ['#dae79b', '#9eb262', '#428577', '#214b59'],
  summer: ['#ffe495', '#e7a44d', '#b66442', '#643251'],
  fall: ['#ffd46a', '#e47c27', '#9b3829', '#57203b'],
  winter: ['#e8fdff', '#9dc6d9', '#6588b2', '#393e67'],
}
const night = [
  '#090e31',
  '#23246d',
  '#8b65a1',
  '#5053a0',
  '#363883',
  '#27285d',
  '#181646',
  '#090a25',
  '#a1eaff',
]
const clouds = [
  '#192841',
  '#53627b',
  '#b0c6d1',
  '#859baf',
  '#5d7087',
  '#3e4d68',
  '#242a45',
  '#10132c',
  '#a5d3db',
]
export function skyColors(hour, season, weather) {
  const phase = (Math.PI * (hour - 6)) / 12
  const altitude = Math.sin(phase)
  const darkness = clamp((0.02 - altitude) * 3.2)
  const daylight = clamp((altitude - 0.13) * 2.1)
  const cloudCover = { sun: 0, cloud: 0.54, mist: 0.36, rain: 0.72, storm: 1, snow: 0.52 }[weather]
  const lightX = 181 - 67 * Math.cos(phase) * Math.sin(phase)
  const lightY = 336 - Math.abs(altitude) * 241
  const noon = ['#094183', '#3aace2', '#fff8dd', ...seasons[season], '#18182a', '#fff3bf']
  const dusk = [
    '#2986c5',
    '#91d8eb',
    '#ffedaf',
    '#94baca',
    '#729b9d',
    '#5f9469',
    '#457152',
    '#293c44',
    '#ffedaf',
  ]
  if (hour > 12) {
    dusk[0] = blend(dusk[0], '#270c57', 0.53)
    dusk[1] = blend(dusk[1], '#ff492e', 0.59)
    dusk[2] = '#ff9939'
  }
  const amount = { winter: 0.81, spring: 0.59, fall: 0.62, summer: 0 }[season]
  const palette = [
    null,
    ...dusk.map((color, index) => {
      let base = blend(color, noon[index], index >= 3 && index <= 6 ? Math.max(daylight, amount) : daylight)
      base = blend(base, clouds[index], cloudCover * (index < 3 ? 1 : 0.76))
      return blend(base, night[index], darkness * (index >= 3 && index <= 6 ? 0.93 : 1))
    }),
  ]
  return { palette, darkness, daylight, cloudCover, altitude, lightX, lightY }
}
export function calculateLighting(lighting, hour, season, weather) {
  const colors = skyColors(hour, season, weather)
  const { darkness, cloudCover, daylight } = colors
  const red = 1 - 0.49 * darkness - 0.28 * cloudCover + 0.18 * darkness * cloudCover + 0.04 * daylight,
    green = 1 - 0.4 * darkness - 0.16 * cloudCover + 0.11 * darkness * cloudCover,
    blue = 1 - 0.1 * darkness - 0.07 * cloudCover
  const cool = darkness * 0.18 + cloudCover * 0.08
  lighting.setAttribute(
    'values',
    [
      red,
      0,
      0,
      0,
      0.03 * darkness,
      0,
      green,
      0,
      0,
      0.04 * darkness,
      cool * 0.5,
      cool * 0.55,
      blue,
      0,
      0.09 * darkness,
      0,
      0,
      0,
      1,
      0,
    ].join(' '),
  )
  return colors
}
