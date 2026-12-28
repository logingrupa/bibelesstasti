import { place, repeat, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { burst, hills, trail } from '../../art/land.js'
import { bank, oak } from '../../4/art/valley.js'
import { pilgrim } from '../../5/art/valley.js'
import { messenger, sower } from '../../6/art/people.js'
import { camel, tents } from '../../6/art/valley.js'
import { zalmunnaRiding, zebahRiding } from './people.js'
import { crescent } from './treasure.js'

const thorn = '<path fill="#f3c67d" stroke-width="2.5" d="M-9 0L4-46L11 0Z"/>'
const spikes = repeat(11, (index) =>
  place(
    tilt(thorn, index % 2 ? 158 + index * 3 : -18 + index * 4, 0, 0),
    -190 + index * 39,
    Math.abs(5 - index) * 4 - 10 + (index % 2) * 22,
    0.92,
  ),
)
const leaves = repeat(5, (index) =>
  place(
    '<path fill="#7f8b4c" stroke-width="2.5" d="M0 0Q18-34 44-30Q34 0 0 0Z"/>',
    -150 + index * 78,
    -16 + (index % 2) * 18,
  ),
)
const twig = `<path fill="none" stroke="#4b2333" stroke-width="17" d="M-210 40Q-100-34 0 2T220-52"/>
<path fill="none" stroke="#a8633f" stroke-width="8" d="M-208 36Q-100-38 0-2T218-56"/>${spikes}${leaves}`
export const thorns =
  place(twig, 214, 812, 1.18) + place(tilt(twig, 19, 0, 0), 590, 824, 1.1, -1) + place(twig, 404, 876, 1.32)
export const scatteredThorns =
  `<path fill="#c67a48" d="M-50 764Q190 724 430 744T860 730V1100H-50Z"/>
<path fill="#f0b870" stroke="none" d="M-50 778Q190 738 430 758T860 744L470 772L-50 808Z"/>` +
  place(twig, 180, 792, 0.74) +
  place(tilt(twig, -24, 0, 0), 560, 770, 0.68, -1) +
  place(twig, 420, 850, 0.8)

const grape =
  '<circle r="31" fill="#6d2c62"/><path fill="#c77bb0" stroke="none" d="M-18-8Q-12-24 4-20Q-8-12-18-8Z"/>'
const cluster = [5, 4, 4, 3, 2, 1]
  .map((count, row) => repeat(count, (index) => place(grape, (index - (count - 1) / 2) * 52, -44 + row * 44)))
  .join('')
export const grapes = `<path fill="none" stroke="#6b3a30" stroke-width="13" d="M10-150Q-6-104 0-70"/>
<path fill="#5f8545" d="M4-112Q60-190 142-132Q176-96 132-60Q92-24 48-54Q14-66 4-112Z"/>
<path fill="none" stroke="#c4c96e" stroke-width="5" d="M12-108L118-94M58-104L92-142M62-98L82-58"/>${cluster}`

const flat = `<ellipse rx="104" ry="32" fill="#a4512d"/><ellipse cy="-9" rx="104" ry="30" fill="#f6bd62"/>
<path fill="none" stroke="#9a4d2f" stroke-width="5" d="M-64-14L-42-6M-18-24L4-14M38-18L58-8M-30 4L-8 8"/>`
export const bread =
  `<path fill="#7a3d2e" d="M-186 34H186L142 128H-142Z"/>
<path fill="none" stroke="#dba04f" stroke-width="8" d="M-172 54H172M-160 82H160M-148 108H148"/>` +
  place(flat, -52, 22) +
  place(flat, 62, 14) +
  place(flat, 2, -14) +
  place(flat, 18, -44, 0.92)

export const weary = repeat(6, (index) =>
  place(
    tilt([sower, messenger, pilgrim][index % 3], -12 - (index % 2) * 7, 0, 0),
    70 + index * 134,
    560 + ((index * 43) % 74),
    0.92 + (index % 3) * 0.12,
    -1,
  ),
)
export const desert = `${hills}<path fill="#e3a45e" d="M-50 540Q170 488 420 530T860 512V1100H-50Z"/>
<path fill="#fbd48f" stroke="none" d="M-50 556Q180 506 420 548T860 532L520 584L170 566L-50 610Z"/>
<path fill="#b3683f" stroke="none" opacity=".7" d="M-50 720Q200 640 480 700T860 668V700Q640 716 470 738T-50 772Z"/>`
export const caravanRoad = desert + place(trail, 0, 30)
export const wideCamp =
  desert + place(tents, 0, 58) + place(camel, 118, 652, 0.5) + place(camel, 690, 668, 0.44, -1)
export const lookoutRidge = `<path fill="#5a2c42" d="M-50 850L120 700L330 668L560 736L860 650V1100H-50Z"/>
<path fill="#b7663f" stroke="none" d="M-50 850L120 700L330 668L560 736L860 650L700 722L560 770L330 704L150 728Z"/>`
const mounted = (king) => place(king, -26, -130, 0.29, -1) + camel
export const fugitiveKings =
  place(mounted(zalmunnaRiding), 596, 480, 1.05) + place(mounted(zebahRiding), 356, 610, 1.42)
export const adornedCamel =
  camel + repeat(5, (index) => place(crescent, 60 + index * 15, 20 - index * 27, 0.15 + index * 0.008))

const cloud = `<path fill="#ffe9b4" d="M-10 300Q30 200 142 236Q206 122 336 186Q452 96 560 184Q700 148 742 262Q850 300 790 392Q808 486 676 486Q580 560 462 500Q330 566 226 492Q82 520 48 424Q-54 392-10 300Z"/>`
export const memory = (picture) => cloud + picture
const grove = repeat(10, (index) =>
  place(
    '<circle r="13" fill="#496545" stroke-width="2"/>',
    264 + index * 32,
    452 - Math.sin(((index + 1) / 11) * Math.PI) * 116 + (index % 3) * 13,
  ),
)
export const tabor = `<path fill="#6c5a56" d="M150 470Q250 440 316 320Q396 212 488 316Q560 440 660 466Q420 520 150 470Z"/>
<path fill="#8fa050" stroke="none" d="M170 466Q262 436 322 326Q386 236 440 268Q392 300 372 372Q330 456 170 466Z"/>${grove}`

export const tomb = `<path fill="#6b3a49" d="M-40 760L60 420L240 300L500 268L700 356L850 520V1100H-40Z"/>
<path fill="#d98f56" d="M-40 760L60 420L240 300L500 268L700 356L620 392L470 340L290 366L150 470L60 740Z"/>
<path fill="#281629" d="M282 748V556Q350 470 424 556V748Z"/>
<path fill="none" stroke="#f1b777" stroke-width="13" d="M268 750V548Q350 450 438 548V750"/>
<path fill="url(#wall)" d="M462 756L478 566L556 540L626 588L640 756Z"/>
<path fill="none" stroke="#fbd291" stroke-width="7" d="M484 640L494 578L552 556"/>
<path fill="#a4583c" d="M-40 756Q260 720 860 748V1100H-40Z"/>`
export const mourners = crowd(5, 36, 716, 1.06) + crowd(3, 640, 728, 1.06)
export const idol = `<circle cy="-190" r="270" fill="url(#fire)" stroke="none"/>
<path fill="#5d5268" d="M-74 40L-86-270Q-56-364 6-366Q74-352 84-262L78 40Z"/>
<path fill="#a596a0" stroke="none" d="M-62 32L-74-262Q-50-340 0-350L-22-250L-14 30Z"/>
<path fill="url(#gold)" d="M-64-236Q0-206 64-236L66-206Q0-176-66-206Z"/>
<path fill="#70404a" d="M-160 84L-142 34H146L166 84Z"/>`
export const overgrown = repeat(9, (index) =>
  place(
    '<path fill="#6d8447" d="M0 0L-24-86L-2-40L6-128L20-38L52-92L26 2Z"/><path fill="#d6c05e" stroke="none" d="M2-4L6-108L14-6Z"/>',
    60 + index * 88,
    846 - (index % 3) * 34,
    0.9 + (index % 4) * 0.22,
  ),
)
export const evening = burst(400, 420, '#ff9b3d66') + hills + bank
export const ofra = hills + bank + place(oak, 118, 660, 1.08)
