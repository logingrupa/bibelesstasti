import { burst, city, dots, glint, hills, jug, trail } from '../../art/land.js'
import { curtains, dusk, stones, table } from './scenery.js'
import { place, plane, repeat, tilt } from '../../art/drawing.js'
import { crowd, walker } from '../../art/figures.js'
import { ehud, figure, greeting, sword } from './people.js'
import { curvedFingers, restingHand } from '../../art/hands.js'
import { crown } from '../../art/faces.js'
import { blow, collapse, discovery } from './upper-room.js'

const floor = `<path fill="#ac5a40" d="M0 575H800V1000H0Z"/><path fill="#5a243b" d="M272 575H566L800 926V1000H0Z"/>
${repeat(6, (index) => `<path d="M0 ${586 + index ** 2 * 14}H800" stroke="#f7ab5e" fill="none"/>`)}`
const windowArch = `<path fill="#402039" d="M-5-5H805V646H-5ZM189 589H615V333Q605 225 401 128Q196 229 189 334Z" fill-rule="evenodd"/>
<path stroke="url(#gold)" stroke-width="20" fill="none" d="M170 610V330Q173 215 402 99Q626 210 634 330V610"/>`
const lamplight = `<circle cx="181" cy="485" r="355" stroke="none" fill="url(#fire)"/>
<path fill="url(#gold)" d="M30 551 305 539Q269 657 108 631Z"/>
<path fill="#ff9b23" d="M135 540Q41 468 166 294Q121 425 198 436Q245 520 135 540Z"/>
<path fill="#ffffcb" d="M148 536Q103 480 156 416L190 506Z"/><ellipse fill="#451b29" cx="170" cy="646" rx="134" ry="15" opacity=".8"/><path fill="none" stroke="#fddc78" stroke-width="9" d="M272 553Q368 528 293 581L264 590"/><path fill="none" stroke="#6c3340" stroke-width="4" d="M59 573 279 568M92 609 237 600M130 624 216 618"/><path fill="none" stroke="#fff299" stroke-width="5" d="M71 578 138 578M120 603H152M134 516Q93 462 146 355"/>`
const doorway = `<path fill="url(#wall)" d="M0 0H800V1000H0Z"/><path fill="url(#bricks)" d="M0 0H800V1000H0Z"/>
<path fill="#301927" d="M116 823V300Q390-32 684 300V823Z"/>`
const boards = `${repeat(8, (index) => `<path fill="${index % 2 ? '#9c4a31' : '#7c3433'}" d="M${128 + 68 * index} 792V312h66V792Z"/><path fill="none" stroke="#531f37" stroke-width="2.4" d="M${139 + 68 * index} 701q16-117 4-185t9-112m21 25q-23 51-6 108t-4 108m14-31q12-69 1-114"/>`)}
${[359, 666].map((top) => `<path fill="#402337" d="M119 ${top}h561v42H119Z"/>${repeat(6, (index) => `<circle fill="url(#gold)" cx="${170 + index * 91}" cy="${top + 21}" r="11"/>`)}`).join('')}
<path fill="#331b31" d="M478 496 536 462 593 492 605 580 539 631 479 596Z"/>
<path fill="none" stroke="#d58340" stroke-width="4" d="M486 501 536 470 588 497 594 577 538 623 487 592Z"/>
<circle fill="url(#gold)" cx="537" cy="544" r="46"/><path d="M516 573L535 521 551 572Z"/>`
const key = `<path fill="url(#gold)" d="M-14 37H14V169H60V193H35V207H58V229H-14Z"/>
<circle r="49" fill="none" stroke="#352234" stroke-width="31"/><circle r="49" fill="none" stroke="url(#gold)" stroke-width="20"/>`
const basket = `<path fill="none" stroke="#9e553c" stroke-width="11" d="M-78-20Q-18-159 75-20"/>
<path fill="#f3ad50" d="M-85-26H85L61 48H-58Z"/>${repeat(4, (index) => `<path fill="none" stroke="#9e553c" stroke-width="7" d="M${-76 + index * 6} ${index * 16 - 15}h${152 - index * 12}"/>`)}`
const bearer = walker('#b94d39', 'M4 20L20 17Q31 54-39 30L-39 16 6 25Z') + place(restingHand, -44, 23, 0.14)
const returning =
  walker('#42736f', 'M4 20L19 20Q27 38 44 29L49 43Q14 61 4 20Z') + place(curvedFingers, 51, 33, 0.19)
const offering = `<path d="M-25 562Q45 524 110 637L158 720 12 770-60 749Z" fill="#185b84"/>
<path fill="#112440" d="M-21 583Q41 604 83 718L-12 699Z"/>
<path fill="#348da5" stroke="none" d="M-20 569Q51 540 105 647Q48 582 19 589L48 603Z"/>
<path d="M49 699Q57 658 119 660L184 642 199 689C172 693 111 754 65 734Q45 725 49 699Z" fill="url(#skin)"/>
<path fill="#ffcc78" stroke="none" d="M62 697Q86 668 151 662L158 672 114 675 126 678Z"/>
${tilt(place(restingHand, 243, 652, 0.79, -1), -13, 243, 652)}
<path fill="#183451" d="M117 649Q153 652 187 628Q188 664 214 695L144 725Q113 689 117 649Z"/>
<path fill="url(#gold)" d="M109 650L127 645Q128 685 153 719L135 728Q107 686 109 650ZM173 635L191 626Q194 668 219 695L201 703Q177 674 173 635Z"/>
<path fill="none" stroke="#f8b759" stroke-width="2.5" d="M137 653Q138 682 157 706M164 645Q168 676 190 698M147 671L153 657 170 667 165 686Z"/>`
const throne = `<path fill="url(#gold)" d="M346 796V236L526 105 719 229V799Z"/>
<path fill="#5c1440" d="M364 751V251L523 138 698 251V751Z"/>
${repeat(5, (index) => place('<path fill="url(#gold)" d="M0-28 15 0 0 27-15 0Z"/>', 396 + index * 65, 276 - Math.sin(index * 0.78) * 80))}`
export const palace = {
  moab: () =>
    hills +
    '<path fill="url(#sea)" d="M0 484H800V1000H0Z"/>' +
    `${repeat(23, (index) => place('<path d="M-37 0Q-16 5 31-2" stroke="#ffedbf" stroke-width="3" fill="none"/>', 246 + ((index * 151) % 546), 520 + ((index * 87) % 274)))}
<path d="M0 399 188 452 341 708 650 932H0Z"/><path fill="#924647" d="M-8 406 172 458 201 524 104 491 183 605 78 568 76 680Z"/><path fill="#e1874d" stroke="none" d="M0 411 149 452 88 448 179 494 67 462Z"/>` +
    plane('near', place(crown, 472, 485, 1.39)) +
    dots,
  palms: () =>
    city +
    plane('near', crowd(7, 161, 685, 1.48)) +
    '<path fill="#d33b2e" d="M364 450V264Q440 309 575 248L536 336 583 368Q461 432 364 381Z"/><path fill="url(#gold)" d="M421 351 456 292 508 346Z"/>',
  years: () =>
    dusk +
    '<path fill="#552939" d="M0 0 800 0V305L0 518ZM800 1000H0V806L800 556Z"/>' +
    dots +
    plane(
      'near',
      tilt(
        '<path fill="url(#wall)" d="M62 329H734V589H62Z"/><path fill="#682e39" d="M74 339H723V574H74Z"/><path fill="url(#etched)" stroke="none" d="M88 350H700L689 403 563 404 79 531Z"/><path fill="none" stroke="#ba6351" d="M96 462H716M74 546 221 544M470 426H718"/>' +
          repeat(
            18,
            (index) =>
              `<path stroke="#31162e" fill="#ffda91" d="M${128 + (index % 9) * 70} ${360 + Math.floor(index / 9) * 110}l7 8-20 78-10 3Z"/>`,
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
      figure('ehud', 97, 440, 1.05, -1) +
        place(basket, 277, 612, 1.28) +
        place(jug, 261, 513, 0.79) +
        place(jug, 328, 505, 0.91) +
        offering,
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
    plane('near', figure('king', 616, 405, 1.26)),
  shadow: blow,
  fallen: () => windowArch + floor + collapse(),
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
    plane('near', figure('attendant', 105, 527, 1.31, -1)) +
    plane(
      'middle',
      tilt(figure('servant', 692, 405, 1.13), 9) +
        '<path fill="#ffdc83" d="M586 380Q524 329 573 289Q617 323 586 380Z"/>',
    ),
  key: () =>
    doorway +
    '<path fill="#ffdb8d" d="M128 823V312H672V823L800 1000H0Z"/><path fill="url(#wall)" d="M127 551H673V824L800 957V1000H0V957L127 824Z"/><path fill="#8f4242" d="M310 553H487L603 1000H187Z"/>' +
    `<g transform="translate(104 0) scale(.16 1)">${boards}</g>` +
    discovery(key),
}
