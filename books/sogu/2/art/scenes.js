import { place, repeat } from './shapes.js'
import { caravan, crossing, brambles, hillsideCamp } from './journey.js'
import {
  stoneFloor,
  brokenCord,
  graveMound,
  burialGround,
  finalRest,
  mourning,
  refuge,
  lastDawn,
} from './memories.js'
const ink = '#59352c',
  sun = '#ffdc7f',
  shade = '#915236',
  night = '#2b4654',
  land = '#657251'
const stroke = 3
const shapes = `<defs>
 <linearGradient id="stone" x2=".8" y2="1"><stop stop-color="#ffce87"/><stop offset=".34" stop-color="#ad725c"/><stop offset="1" stop-color="${night}"/></linearGradient>
 <linearGradient id="metal" x2="1" y2=".38"><stop stop-color="#fff5aa"/><stop offset=".19" stop-color="${sun}"/><stop offset=".47" stop-color="${shade}"/><stop offset=".75" stop-color="${sun}"/><stop offset="1" stop-color="#5a271e"/></linearGradient>
 <linearGradient id="river" x2=".4" y2="1"><stop stop-color="#c1ffff"/><stop offset=".28" stop-color="#48cdd6"/><stop offset="1" stop-color="#19508a"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#fffbc5" stop-opacity=".85"/><stop offset="1" stop-color="#fc9634" stop-opacity="0"/></radialGradient>
 </defs>`
const palette = { ink, sun, shade, night, land }
const floor = () => stoneFloor(palette, 637)
const rock = `<path fill="url(#stone)" d="M-89 2 -76 -60 -33 -86 64 -74 83 -50 87 -3 13 8Z"/>
 <path fill="${night}" opacity=".56" d="M-89 1 -13 -14 0 -41 70 -50 65 -73 85 -49 86 -4 17 7Z"/>
 <path fill="#f3ce9c" d="M-74 -59 -33 -85 61 -73 17 -70 -54 -62 -75 -35Z"/>`
const altar = () =>
  repeat(3, (rowIndex) =>
    repeat(3, (index) =>
      place(237 + index * 169 + (rowIndex % 2) * 12, 765 - rowIndex * 69, 1, rock, index % 2 ? 1 : -1),
    ),
  ) + '<path d="M124 545V487L666 482 700 510V542Z" fill="url(#stone)"/>'
const blaze = () => `<ellipse cx="410" cy="375" rx="301" ry="322" fill="url(#aura)"/>
 <g stroke="none">${repeat(
   10,
   (
     index,
   ) => `<g transform="translate(${257 + index * 32},490)"><path fill="${index % 2 ? '#ff861a' : '#ffe04c'}" d="M-30 2C-77 -65 41 -107 -32 -200Q63 -147 16 -92L39 -121Q63 -49 30 3Z">
 <animateTransform attributeName="transform" type="scale" values="1 .4;1 ${0.66 + (index % 4) * 0.23};1 .4" dur="${0.6 + index * 0.08}s" repeatCount="indefinite"/></path></g>`,
 )}</g>
 ${repeat(5, (index) => `<path d="M${312 + index * 33} 391q-86 -90 34 -168t-15 -190" fill="none" stroke="#fff1d2" stroke-width="26" opacity=".22" stroke-linecap="round" stroke-dasharray="126 400"><animate attributeName="stroke-dashoffset" from="0" to="-526" dur="${3 + index * 0.51}s" repeatCount="indefinite"/></path>`)}`
const idol = `<g stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="round"><path fill="url(#metal)" d="M-89 0 -68 -209 -114 -263 -82 -324 -54 -332 -80 -418Q-157 -404 -162 -530Q-119 -459 -68 -472Q-18 -509 54 -477Q104 -445 157 -541Q155 -421 78 -412L55 -332 99 -315 125 -260 66 -205 90 0Z"/>
 <path d="M0 -484 67 -462 48 -381 10 -345 30 -234 6 -55 -8 -233 -32 -325Z" fill="${shade}"/>
 <path fill="${night}" d="M-66 -445 -8 -429 -22 -412 -54 -416ZM67 -445 13 -428 26 -409 49 -416Z"/>
 <path fill="none" stroke="${sun}" stroke-width="14" d="M-72 -308L0 -259 70 -308M-59 -284L0 -243 61 -284M-83 -36H77"/>
 <path fill="#ffe991" stroke="none" d="M-63 -463 -24 -474 -44 -392 -39 -338 -62 -376Z"/>
 <circle cy="-171" r="34" fill="${shade}"/><circle cy="-171" r="22" fill="${sun}"/></g>`
const star = `<g fill="url(#metal)" stroke="${ink}" stroke-width="4">
 <path d="M-91 0 -45 -221 -91 -307 -47 -351 -49 -401 -98 -479 0 -511 89 -476 46 -400 43 -347 95 -304 45 -214 100 0Z"/>
 <path fill="${shade}" d="M0 -510 21 -464 69 -478 29 -441 59 -398 0 -420 -56 -396 -27 -445 -71 -478 -19 -465Z"/>
 <path fill="${ink}" d="M-36 -402 -2 -395 -22 -387ZM35 -402 5 -395 21 -387Z"/>
 <path d="M-58 -306 5 -251 60 -308M-55 -191H63M-75 -51H80" fill="none" stroke="${sun}" stroke-width="13"/></g>`
const child = `<g stroke="${ink}" stroke-width="${stroke}" stroke-linejoin="round">
 <path fill="#d27c39" d="M-160 10Q-142 -229 -116 -292L-42 -354 42 -369 139 -310Q186 -260 178 13Z"/>
 <path fill="#ffbf52" d="M-160 -59L-129 -259 -86 -309 -133 -148Z"/>
 <path fill="${shade}" d="M-55 -324L-32 -370 60 -385 101 -319 128 -113 78 -220 62 2 24 -222Z"/>
 <path fill="#bf7046" d="M-68 -378L-80 -436Q-127 -441 -104 -484L0 -575 97 -449 60 -369Z"/>
 <path fill="${night}" d="M-98 -468Q-154 -483 -122 -545L-143 -546Q-107 -600 -63 -591Q-70 -619 -105 -614Q-57 -644 -14 -610Q73 -646 110 -558L132 -570Q150 -528 129 -482L152 -487Q143 -442 93 -421L104 -397 -36 -392 -69 -444Z"/>
 <path fill="${shade}" stroke="none" d="M-126 -541Q-83 -586 -24 -583L24 -590Q-31 -550 -71 -558L-62 -541Z"/>
 <path fill="#d83725" d="M-78 -359L-92 -400 28 -373 100 -397 140 -349 76 -309 -35 -320Z"/>
 <path fill="#bc2523" d="M110 -374Q193 -411 274 -369T486 -426L519 -361Q395 -289 291 -312T118 -336Z"><animateTransform attributeName="transform" type="rotate" values="0 110 -360;7 110 -360;-4 110 -360;0 110 -360" dur="3s" repeatCount="indefinite"/></path>
 </g>`
const fork = () => `<path fill="${land}" d="M-70 385Q90 352 374 473Q634 355 870 382V1090H-70Z"/>
 <path fill="${night}" opacity=".45" d="M-30 441Q115 430 366 525Q584 436 838 441L864 575Q629 521 530 626L800 592V1010H0Z"/>
 <path fill="${sun}" d="M195 1012C143 795 382 752 348 661S59 608 187 539Q222 518 80 466Q252 519 223 537C123 602 352 541 401 630C455 551 695 584 602 527Q564 501 755 448Q605 499 636 525C759 610 448 580 468 695S733 814 730 1010Z"/>
 <path fill="${shade}" opacity=".42" d="M160 568Q209 582 269 585Q355 586 394 650C312 570 213 618 160 568M650 555Q648 570 575 589C387 644 498 728 511 730Q425 632 588 594Q674 577 650 555"/>
 ${repeat(48, (index) => place((index % 2 ? 800 : 0) + (index % 2 ? -1 : 1) * ((index * 53) % 315), 571 + ((index * 29) % 256), 0.07 + (index % 6) * 0.037, rock))}
 ${repeat(38, (index) => place((index % 2 ? 800 : 0) + (index % 2 ? -1 : 1) * ((index * 43) % 296), 559 + ((index * 53) % 208), 0.34 + (index % 7) * 0.14, `<path d="M0 0L-34 -40 -6 -21 -7 -76 7 -24 27 -47 13 0Z" fill="${index % 2 ? land : night}"/>`))}`
const grain = () => `<g stroke="${ink}" stroke-width="${stroke}" transform="rotate(-62 433 485)">
 <path d="M341 337C188 263 174 423 296 472M533 337C684 263 698 423 578 472" stroke="${shade}" stroke-width="35" fill="none"/>
 <path fill="url(#stone)" d="M327 252Q361 342 291 376C198 422 237 603 345 717L500 732Q631 597 623 471L551 506 568 442 505 418 579 371Q523 342 552 254Z"/>
 <path fill="${night}" opacity=".54" d="M298 384Q245 467 320 578L400 611 358 614 431 726 345 717Q173 496 298 384"/>
 <path d="M329 336Q434 378 543 337M298 373Q400 425 555 376M243 491Q376 550 528 507" fill="none" stroke="${sun}" stroke-width="13"/>
 <path d="M320 358Q410 408 554 356M245 476Q386 534 550 485M270 578L325 573 353 624 406 588" fill="none" stroke="${night}" stroke-width="8"/>
 <ellipse cx="437" cy="251" rx="131" ry="38" fill="${shade}"/><ellipse cx="437" cy="246" rx="110" ry="24" fill="${night}" stroke="${sun}" stroke-width="8"/>
 <path d="M662 386L604 407 641 461 710 445Z" fill="url(#stone)"/></g>
 ${repeat(88, (index) => `<ellipse cx="${77 + ((index * 29) % 377)}" cy="${634 - index * 1.25 + Math.sin(index) * 43}" rx="9" ry="4" fill="${sun}" transform="rotate(${(index % 5) * 7} 240 598)"/>`)}`
const tent = `<path fill="${night}" d="M-145 0L-78 -108 79 -116 142 -10 88 16Z"/>
 <path fill="${sun}" d="M-78 -109L78 -116 129 -33 -30 -21 -48 -59Z"/>
 <path fill="${shade}" d="M-42 -86L96 -97 105 -83 -33 -72ZM-107 -8L-81 -82 -59 -7Z"/>
 <circle cy="-10" cx="-78" r="52" fill="url(#aura)"/><circle cy="-10" cx="-78" r="6" fill="#ffffbf"/>`
const pillar = `<path fill="url(#stone)" stroke="${ink}" stroke-width="${stroke}" d="M-94 0L-82 -230 -37 -274 39 -256 78 -193 93 0Z"/><path fill="${night}" opacity=".53" d="M-24 -258 36 -256 80 -192 93 0H-3L26 -106Z"/><path fill="none" stroke="#fcce88" stroke-width="6" d="M-84 -101L-74 -226 -36 -263 33 -249"/>`
const stoneRing = () =>
  repeat(12, (index) =>
    place(
      202 + 124 * Math.cos(index * 0.524),
      710 + 43 * Math.sin(index * 0.524),
      0.14 + (index % 3) * 0.035,
      pillar,
    ),
  )
const shrine = () => floor() + place(0, 42, 0.94, altar())
const render = {
  angel: stoneRing,
  altar: () => shrine() + place(386, 501, 0.48, idol),
  thorns: () => brambles(palette),
  fire: () => shrine() + place(0, 42, 0.94, blaze()),
  river: () => crossing(palette),
  farewell: () => finalRest(palette, true),
  grave: () => stoneFloor(palette, 584) + place(392, 596, 1.31, graveMound(palette, rock)),
  child: () => burialGround(palette, rock, child),
  baal: () => floor() + place(394, 699, 0.87, idol) + place(390, 757, 0.88, rock),
  idols: () =>
    floor() +
    place(285, 676, 0.78, idol) +
    place(544, 686, 0.72, star) +
    place(9, 574, 0.21, blaze()) +
    place(589, 574, 0.21, blaze()),
  turn: () =>
    stoneFloor(palette, 496) +
    place(426, 514, 0.42, idol) +
    place(420, 554, 0.58, rock) +
    caravan([
      [242, 622, 1.13],
      [316, 673, 1.38],
      [608, 616, 1.2],
      [499, 712, 1.5],
      [143, 740, 1.76],
    ]),
  grain: () => stoneFloor(palette, 495) + place(71, 125, 0.78, grain()),
  grief: () => mourning(palette),
  stray: () =>
    `<path fill="${land}" d="M0 408Q202 351 800 575V1000H0Z"/>
   <path fill="#cf9856" d="M246 472C741 517 149 581 288 690L644 1000H800C362 603 306 678 499 566Q648 476 246 472Z"/>` +
    place(226, 468, 0.41, idol) +
    place(230, 488, 0.41, rock) +
    caravan([
      [390, 507, 0.46],
      [488, 541, 0.6],
      [405, 604, 0.78],
      [359, 670, 1.1],
    ]),
  mercy: () => refuge(palette),
  mantle: () => finalRest(palette, false),
  broken: () => brokenCord(palette),
  camp: () => hillsideCamp(palette, tent),
  fork,
  horizon: () => lastDawn(palette),
}
export function renderScene(scene) {
  if (!Object.hasOwn(render, scene)) return ''
  const art = render[scene]()
  return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${shapes}${art}</svg>`
}
