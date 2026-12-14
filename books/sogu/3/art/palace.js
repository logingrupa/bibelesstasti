import {
  burst,
  city,
  curtains,
  dots,
  dusk,
  glint,
  hills,
  jug,
  place,
  plane,
  repeat,
  stones,
  table,
  tilt,
  trail,
} from './scenery.js'
import { crowd, ehud, figure, fist, greeting, leftArm, sword, walker } from './people.js'

const floor = `<path fill="#ac5a40" d="M0 575H800V1000H0Z"/><path fill="#5a243b" d="M272 575H566L800 926V1000H0Z"/>
${repeat(6, (index) => `<path d="M0 ${586 + index ** 2 * 14}H800" stroke="#f7ab5e" fill="none"/>`)}`
const windowArch = `<path fill="#402039" d="M-5-5H805V646H-5ZM189 589H615V333Q605 225 401 128Q196 229 189 334Z" fill-rule="evenodd"/>
<path stroke="url(#gold)" stroke-width="20" fill="none" d="M170 610V330Q173 215 402 99Q626 210 634 330V610"/>`
const crown = `<path fill="url(#gold)" d="M-123-56-65-5-33-87 0-22 49-93 72-15 119-52 96 65Q-2 99-99 54Z"/>
<path fill="#ad2041" d="M-27 21 5-10 34 19 3 55Z"/><path fill="none" stroke="#fff9cd" d="M-85 29Q-42 45-31 42M44 37Q65 39 85 29"/>`
const lamplight = `<circle cx="181" cy="485" r="355" stroke="none" fill="url(#fire)"/>
<path fill="url(#gold)" d="M30 551 305 539Q269 657 108 631Z"/>
<path fill="#ff9b23" d="M135 540Q41 468 166 294Q121 425 198 436Q245 520 135 540Z"/>
<path fill="#ffffcb" d="M148 536Q103 480 156 416L190 506Z"/>`
const doorway = `<path fill="url(#wall)" d="M0 0H800V1000H0Z"/><path fill="url(#bricks)" d="M0 0H800V1000H0Z"/>
<path fill="#301927" d="M116 823V300Q390-32 684 300V823Z"/>`
const boards = `${repeat(8, (index) => `<path fill="${index % 2 ? '#9c4a31' : '#7c3433'}" d="M${128 + 68 * index} 792V312h66V792Z"/>`)}
${[359, 666].map((top) => `<path fill="#402337" d="M119 ${top}h561v42H119Z"/>${repeat(6, (index) => `<circle fill="url(#gold)" cx="${170 + index * 91}" cy="${top + 21}" r="11"/>`)}`).join('')}
<circle fill="url(#gold)" cx="537" cy="544" r="46"/><path d="M516 573L535 521 551 572Z"/>`
const key = `<path fill="url(#gold)" d="M-14 37H14V169H60V193H35V207H58V229H-14Z"/>
<circle r="49" fill="none" stroke="#352234" stroke-width="31"/><circle r="49" fill="none" stroke="url(#gold)" stroke-width="20"/>`
const basket = `<path fill="none" stroke="#9e553c" stroke-width="11" d="M-78-20Q-18-159 75-20"/>
<path fill="#f3ad50" d="M-85-26H85L61 48H-58Z"/>${repeat(4, (index) => `<path fill="none" stroke="#9e553c" stroke-width="7" d="M${-76 + index * 6} ${index * 16 - 15}h${152 - index * 12}"/>`)}`
const bearer = walker('#b94d39', 'M4 20 20 17 20 41-49 28-56 17-44 16 6 25Z')
const returning = walker('#42736f', 'M4 20 19 20 28 34 47 28 53 36 42 46 22 49 9 44Z')
const throne = `<path fill="url(#gold)" d="M346 796V236L526 105 719 229V799Z"/>
<path fill="#5c1440" d="M364 751V251L523 138 698 251V751Z"/>
${repeat(5, (index) => place('<path fill="url(#gold)" d="M0-28 15 0 0 27-15 0Z"/>', 396 + index * 65, 276 - Math.sin(index * 0.78) * 80))}`
const slashes = repeat(
  17,
  (index) =>
    `<path fill="#fff1bc" stroke="none" d="M-50 ${298 + index * 48}l${100 + index * 18}-88-260 122Z"/>`,
)
export const palace = {
  moab: () =>
    hills +
    '<path fill="url(#sea)" d="M0 484H800V1000H0Z"/>' +
    '<path d="M0 399 188 452 341 708 650 932H0Z"/>' +
    plane('near', place(crown, 528, 388, 1.52)) +
    dots,
  palms: () =>
    city +
    plane('near', crowd(7, 161, 685, 1.48)) +
    '<path fill="#d33b2e" d="M394 421V196Q475 236 634 182L582 262 640 314Q498 360 395 310Z"/><path fill="url(#gold)" d="M462 280 497 221 549 275Z"/>',
  years: () =>
    dusk +
    '<path fill="#552939" d="M0 0 800 0V305L0 518ZM800 1000H0V806L800 556Z"/>' +
    dots +
    plane(
      'near',
      tilt(
        '<path fill="#70333a" d="M62 329H734V589H62Z"/>' +
          repeat(
            18,
            (index) =>
              `<path stroke="#ffedac" stroke-width="14" d="M${128 + (index % 9) * 70} ${368 + Math.floor(index / 9) * 110}l-19 76"/>`,
          ),
        -6,
      ),
    ),
  ehud: () => burst(399, 462, '#ffb847') + dots + plane('near', place(ehud(greeting), 332, 419, 1.38)),
  lamp: () =>
    '<path fill="#24172f" d="M0 0H800V1000H0Z"/>' +
    table +
    dots +
    plane('middle', lamplight) +
    plane('near', tilt(place(sword, 307, 692, 1.34), 46, 307, 692) + place(glint, 544, 439, 1.3)),
  king: () =>
    dusk +
    curtains +
    floor +
    plane('middle', throne + figure('king', 535, 394, 0.99)) +
    plane(
      'near',
      place(bearer, 134, 514, 2.4, -1) +
        place(basket, 277, 587, 1.28) +
        place(jug, 261, 513, 0.79) +
        place(jug, 328, 505, 0.91),
    ),
  return: () =>
    place(city, 160, 50, 0.59) +
    trail +
    plane('middle', place(bearer, 235, 505, 1.54)) +
    plane('near', place(returning, 422, 519, 2.15) + place(basket, 534, 680, 0.91)) +
    plane('middle', place(returning, 671, 438, 0.86)),
  stones: () =>
    hills +
    trail +
    plane('front', place(stones, 91, 731, 1.96)) +
    plane('middle', place(stones, 604, 579, 1.41) + place(stones, 733, 628, 1.86)) +
    plane('near', tilt(figure('ehud', 301, 482, 1.26, -1), -13)),
  roof: () =>
    windowArch +
    floor +
    curtains +
    plane('middle', figure('ehud', 104, 441, 1.14, -1)) +
    plane('near', figure('king', 616, 405, 1.26)) +
    '<path fill="#311d39" opacity=".8" d="M38 999 180 762 258 756 268 1000ZM503 780 748 765 802 989 397 1000Z"/>',
  shadow: () =>
    '<path fill="#cb3923" d="M0 0H800V1000H0Z"/>' +
    burst(571, 516, '#ffbf35', 49) +
    dots +
    plane('front', slashes) +
    plane(
      'near',
      tilt(place(ehud(leftArm(tilt(sword, -22, 0, 0) + fist)), 294, 527, 1.47), -10) +
        place(glint, 463, 367, 0.85),
    ),
  fallen: () =>
    windowArch +
    floor +
    plane(
      'near',
      tilt(place(crown, 407, 637, 1.62), 28, 407, 637) +
        '<path fill="none" stroke="#ffd368" stroke-width="8" d="M134 538 86 483M113 605 27 591M623 515 663 477"/>' +
        place(glint, 582, 630, 0.66),
    ),
  locked: () =>
    tilt(place(boards, -731, -738, 2.36), -10) +
    plane('middle', place(glint, 550, 483, 1.2)) +
    plane(
      'near',
      '<path fill="none" stroke="#ffef9a" stroke-width="17" d="M400 487 307 449M409 572 280 603M485 387 441 302"/>',
    ),
  waiting: () =>
    doorway +
    boards +
    plane('near', figure('servant', 105, 527, 1.31, -1)) +
    plane(
      'middle',
      tilt(figure('servant', 692, 405, 1.13), 9) +
        '<path fill="#ffdc83" d="M586 380Q524 329 573 289Q617 323 586 380Z"/>',
    ),
  key: () =>
    doorway +
    '<path fill="#ffe1a0" d="M128 823V312H672V823L800 1000H0Z"/>' +
    plane('middle', place(crown, 537, 727, 0.68)) +
    `<g transform="translate(52 0) scale(.5 1)">${boards}</g>` +
    plane('front', tilt(place(key, 343, 419, 1.63), -46, 343, 419) + place(glint, 378, 350, 0.76)),
}
