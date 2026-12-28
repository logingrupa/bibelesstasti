import { place, repeat, tilt } from '../../art/drawing.js'
import { woman } from '../../4/art/robes.js'
import { grip, raised } from '../../6/art/arms.js'
import { robe, shirt } from '../../6/art/clothes.js'
import { portrait } from '../../6/art/portraits.js'
import { crescent, earring, sherd, stylus } from './treasure.js'

const moss = ['#5f7a3f', '#26352f', '#f4c767', '#a9b657']
const brick = ['#a8502f', '#4b2036', '#ffd27c', '#ee8c47']
const sand = ['#c99a58', '#6b3b3c', '#fff0b8', '#f2cc85']
const smoke = ['#5b6479', '#29253f', '#e9c07a', '#98a4b4']
const purple = ['#7b2a66', '#331336', '#ffcf6b', '#bf5c97']
const wine = ['#8d2440', '#3c142f', '#ffd98a', '#d65a55']
const rose = ['#b4506a', '#4c1f41', '#ffd58c', '#ec8f8c']

const royal = (colors, person, mood) =>
  robe(colors) +
  portrait(person, colors, mood) +
  place(earring, 60, 45, 0.3) +
  place(crescent, -28, 214, 0.42)
const riding = (colors, person, mood) =>
  `<path fill="${colors[0]}" d="M-64 62Q-168 92-170 214L-120 316H112L128 206Q126 96 58 58Z"/>
<path fill="${colors[1]}" stroke="none" d="M-150 170Q-60 250 60 170L118 210L104 308H-20Q40 250 20 220Q-80 270-150 170Z"/>
<path fill="none" stroke="${colors[2]}" stroke-width="16" d="M-70 92Q-10 150 64 86"/>` +
  portrait(person, colors, mood) +
  place(earring, 60, 45, 0.3)
export const zebahRiding = riding(purple, 'villager', 'worried')
export const zalmunnaRiding = riding(wine, 'father', 'shock')
export const zebah = (mood) => royal(purple, 'villager', mood)
export const zalmunna = (mood) => royal(wine, 'father', mood)

export const accuser = robe(moss, true) + portrait('villager', moss, 'speaking') + raised(moss, true)
export const appeased = robe(moss) + tilt(portrait('villager', moss, 'closed'), -7, 0, 66)
export const kinsman = (mood) => robe(brick) + portrait('father', brick, mood)
export const official = robe(sand, true) + portrait('father', sand, 'speaking') + raised(sand)
export const elder = (mood) => robe(sand) + portrait('father', sand, mood)
export const townsman = (mood) => robe(smoke) + portrait('villager', smoke, mood)
export const petitioner = robe(brick, true) + portrait('villager', brick, 'speaking') + raised(brick)

const writingArm = `<path fill="${smoke[0]}" d="M-116 104Q-186 116-206 214L-128 262L-92 178"/>
<path fill="${smoke[1]}" stroke="none" d="M-122 140L-150 226L-186 204L-134 252L-98 180Z"/>
<path fill="none" stroke="${smoke[2]}" stroke-width="7" d="M-200 210L-132 252"/>
<path fill="url(#skin)" d="M-192 218Q-190 284-128 288L-20 262L-28 222L-122 238L-142 250Z"/>`
export const scribe =
  robe(smoke, true) +
  tilt(portrait('visitor', smoke, 'closed'), -12, 0, 66) +
  place(sherd, 14, 292, 1.15) +
  writingArm +
  place(stylus, -34, 238) +
  grip(-6, 246, 0.62, -8)

const scabbard = `<path fill="#6b2f36" d="M72 306L118 292L214 566L190 604L166 584Z"/>
<path fill="#c9663a" stroke="none" d="M84 312L104 306L192 566L184 582Z"/>
<path fill="url(#gold)" d="M66 296L122 278L130 304L76 322ZM164 566L212 550L214 574L190 606L168 590Z"/>
<path fill="url(#gold)" d="M50 278L112 256L118 272L56 294Z"/>
<path fill="#4c2233" d="M56 216L80 208L98 262L76 270Z"/>
<circle cx="66" cy="204" r="15" fill="url(#gold)"/>`
const youth = (mood, angle) =>
  tilt(`<g transform="scale(1.04 .95)">${portrait('visitor', null, mood)}</g>`, angle, 0, 66)
export const son = (mood, angle, colors) => place(robe(colors), 0, 16, 0.8) + youth(mood, angle)
export const jether = place(shirt(''), 0, 16, 0.8) + youth('worried', -9) + scabbard
export const brothers = repeat(3, (index) =>
  place(
    son(['', 'speaking', 'closed'][index], index * 5 - 5, [brick, smoke, moss][index]),
    index * 210,
    0,
    0.72,
  ),
)
export const household = [
  [118, 480, 0.72, -1],
  [398, 462, 0.7, 1],
  [676, 484, 0.74, 1],
  [256, 640, 0.94, -1],
  [560, 652, 0.96, 1],
]
  .map(([left, top, scale, flip], index) =>
    place(
      son(['', 'closed', '', 'speaking', ''][index], index * 3 - 6, [sand, smoke, moss, brick, rose][index]),
      left,
      top,
      scale,
      flip,
    ),
  )
  .join('')

const infant = `<path fill="#fff0cb" d="M-150 258Q-176 180-106 164L62 186Q130 206 104 268Q28 332-86 308Q-140 298-150 258Z"/>
<path fill="#c98662" stroke="none" d="M-132 270Q-40 306 92 252Q28 318-84 298ZM-60 196L42 204L-32 224Z"/>
<path fill="none" stroke="#e59d5b" stroke-width="6" d="M-70 174L-34 306M-6 182L30 304"/>
<circle cx="-102" cy="212" r="44" fill="url(#skin)"/>
<path fill="#3a1d2d" d="M-146 206Q-148 162-102 164Q-64 166-60 200Q-88 182-112 188Q-132 190-146 206Z"/>
<path fill="none" stroke-width="3" d="M-126 214Q-119 220-112 214M-98 214Q-91 220-84 214M-114 234Q-106 239-98 234"/>`
const cradling = `<path fill="${rose[0]}" d="M116 116Q214 160 196 282Q128 346-8 322L-22 276Q84 288 112 232Z"/>
<path fill="${rose[1]}" stroke="none" d="M124 156Q176 220 158 280Q100 316 0 300L6 314Q132 330 184 274Q200 196 124 156Z"/>
<path fill="none" stroke="${rose[2]}" stroke-width="7" d="M-14 278L-2 320"/>
${grip(-20, 300, 0.7, 6)}`
export const shechemite = woman(rose, 'villager', { mood: 'solemn', angle: -14 }) + infant + cradling
