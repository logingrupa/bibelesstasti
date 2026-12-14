import { place, repeat } from './shapes.js'
export function traveler(color, cloak, staff = false) {
  return `<ellipse rx="34" ry="6" cx="12" fill="#281931" opacity=".38"/>
 <path fill="#392133" d="M-12 -29L-8 -3 -20 0H-5L2 -22 11 -3 6 0H23L14 -6 10 -30Z"/>
 <path fill="${color}" d="M-10 -81Q-19 -73 -19 -44L-26 -16Q-6 -10 19 -16L12 -49 13 -70 6 -81Z"/>
 <path fill="#24172e" opacity=".4" d="M6 -77L0 -43 -3 -20 4 -39 7 -15 20 -16 13 -54Z"/>
 <path fill="${cloak}" d="M-11 -81Q-19 -97 -6 -104Q12 -112 16 -91L12 -84 19 -57 27 -33 7 -44 1 -68 -8 -71 -17 -53Z"/>
 <path d="M-13 -94Q-9 -109 7 -103L-3 -97 -7 -76 -14 -72Z" fill="#fff1bc"/>
 <path fill="#f3bf80" d="M-13 -92Q-15 -85 -18 -82L-15 -81Q-14 -74 -7 -76L-5 -90Z"/>
 <path fill="#472532" d="M-12 -86L-7 -87 -10 -85Z"/>
 <path fill="#ffdf91" opacity=".66" d="M-17 -33L-10 -52 -13 -25 6 -21 -16 -22Z"/>
 <path stroke="#ffe0a2" stroke-width="1.5" fill="none" d="M-19 -18Q-1 -13 18 -18M-9 -74Q4 -76 7 -57L21 -39"/>
 <path d="${staff ? 'M-12 -65L-20 -50 -33 -59' : 'M-12 -65L-15 -49 -10 -38'}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round"/>
 <circle cx="${staff ? -34 : -10}" cy="${staff ? -59 : -36}" r="3.6" fill="#e1a468"/>
 ${staff ? '<path fill="none" stroke="#472638" stroke-width="3.5" d="M-36 0L-32 -95Q-32 -106 -41 -101"/>' : ''}`
}
export function caravan(points) {
  const colors = ['#aa4932', '#3b6b7b', '#f2bd6d', '#68466b', '#25877f']
  return points
    .map(([positionX, positionY, scaleFactor], index) =>
      place(
        positionX,
        positionY,
        scaleFactor,
        traveler(colors[index % 5], index % 3 ? '#44304a' : '#d28449', index % 3 === 0),
        index % 4 === 2 ? -1 : 1,
      ),
    )
    .join('')
}
export function crossing({ ink, sun }) {
  const bank = (flip) =>
    place(
      flip ? 800 : 0,
      0,
      1,
      `<path fill="url(#river)" d="M-5 318Q70 279 150 315T304 347Q300 399 277 445C255 512 206 536 191 587S150 759 57 860L-5 889Z"/>
 <path fill="#145477" opacity=".58" d="M0 413Q77 370 176 410T290 404Q267 486 224 530L183 624Q126 688 0 624Z"/>
 ${repeat(16, (index) => `<path d="M${index * 16} ${321 + Math.sin(index * 0.45) * 19 + index * 2}q${-18 + index * 2} 42 -21 ${338 - index * 17}" stroke="${index % 3 ? '#e1ffff' : '#008fae'}" opacity=".48" stroke-width="${index % 3 ? 4 : 9}" fill="none" stroke-dasharray="36 25"><animate attributeName="stroke-dashoffset" values="61;0" dur="${2 + (index % 4) * 0.4}s" repeatCount="indefinite"/></path>`)}
 <path stroke="#ecfffb" stroke-width="9" fill="none" d="M-5 318Q70 279 150 315T304 347Q300 399 277 445C255 512 206 536 191 587S150 759 57 860"/>
 ${repeat(38, (index) => `<circle cx="${index * 8}" cy="${305 + Math.sin(index * 0.17 - 2) * 18 + index * 1.1}" r="${3 + ((index * 11) % 13)}" fill="#f3ffff" opacity=".86"/>`)}`,
      flip ? -1 : 1,
    )
  return `<path fill="#e7ac69" d="M0 409Q400 344 800 409V1000H0Z"/>
 <path fill="${sun}" d="M377 380Q281 558 218 634L0 954V1000H800L526 578 412 379Z"/>
 <path fill="#a85b42" opacity=".55" d="M0 739L322 504 168 690 233 671 0 870ZM800 946L485 522 712 715 484 464 800 601Z"/>
 ${repeat(105, (index) => `<path d="M${(index * index * 31 + 73 * index) % 800} ${420 + index * 5}l${6 + index * 0.24} -3 -6 5Z" fill="${index % 2 ? ink : '#fff5cc'}" opacity=".32"/>`)}
 ${bank(false) + bank(true)}
 <g class="clue" opacity="0">${repeat(12, (index) => {
   const positionY = 833 - index * 31,
     positionX = 455 + 31 * Math.sin(index * 0.48) + (index % 2 ? 14 : -14)
   return place(
     positionX,
     positionY,
     1.18 - index * 0.075,
     `<g class="step" style="--delay:${index * 90}ms" fill="#613020" stroke="#fff1bc" stroke-width="2">
   <path d="M-9 -7Q-16 -23 -1 -26T9 -6L5 2H-6Z"/><ellipse cy="10" rx="7" ry="6"/></g>`,
     index % 2 ? 1 : -1,
   )
 })}</g>
 ${caravan([
   [394, 399, 0.19],
   [372, 416, 0.25],
   [413, 433, 0.34],
   [350, 454, 0.39],
   [446, 468, 0.46],
   [380, 487, 0.52],
   [459, 517, 0.68],
   [316, 530, 0.73],
   [391, 556, 0.85],
   [527, 601, 1.04],
   [271, 620, 1.12],
   [377, 677, 1.47],
   [541, 716, 1.71],
 ])}`
}
export function brambles({ ink, shade, land, sun }) {
  const loop = 'M181 573Q335 617 384 596Q498 568 481 615Q429 650 369 617L350 601'
  const briar = `<path d="M0 0Q-42 -213 78 -284T205 -456Q214 -322 96 -264T18 0Z" fill="${ink}"/>
 <path d="M1 -3Q-29 -210 82 -274T205 -456" fill="none" stroke="${shade}" stroke-width="5"/>
 <path fill="${ink}" d="M0 -70Q32 -142 77 -149L11 -103M-13 -144L-55 -223 -4 -175M12 -211L66 -212 28 -240M68 -268L45 -329 88 -278M108 -294L164 -273 130 -313M163 -334L151 -389 174 -352M185 -383L236 -382 193 -402Z"/>
 <path fill="${land}" d="M17 -109Q116 -124 112 -173Q45 -170 17 -109M145 -321Q156 -411 108 -420Q85 -375 145 -321M-8 -102Q-29 -173 -79 -158Q-83 -117 -8 -102"/>`
  return `<path fill="${land}" d="M-4 419Q172 429 397 413T804 447V1002H-4Z"/>
 <path fill="#dda868" d="M351 428C509 465 260 492 308 561Q346 612 101 968L642 1000C767 703 378 598 391 550S558 450 351 428Z"/>
 ${repeat(58, (index) => place(index % 2 ? 70 + ((index * 73) % 190) : 560 + ((index * 61) % 225), 542 + index * 5, 0.25 + (index % 8) * 0.05, `<path fill="${index % 2 ? ink : shade}" d="M0 0L-33 -67 1 -29 17 -88 14 -19 53 -55 18 2Z"/>`))}
 ${place(142, 666, 0.89, briar) + place(692, 619, 0.78, briar, -1) + place(41, 805, 1.08, briar, -1) + place(750, 849, 1.23, briar)}
 <path fill="${ink}" d="M0 590Q140 577 291 766L352 1000H0ZM800 534Q661 559 550 805L498 1000H800Z"/>
 ${place(247, 785, 1.04, briar) + place(609, 752, 0.84, briar, -1) + place(120, 884, 1.12, briar) + place(726, 815, 1.18, briar, -1)}
 <path d="${loop}" fill="none" stroke="#815229" stroke-width="4"/>
 <g class="clue" opacity="0">
 <ellipse cx="414" cy="608" rx="158" ry="79" fill="url(#aura)"/>
 <path d="${loop}" fill="none" stroke="#543328" stroke-width="17"/>
 <path d="${loop}" fill="none" stroke="${sun}" stroke-width="10" stroke-dasharray="7 2"/>
 <path d="M345 616L363 590 382 601 361 626Z" fill="#f3a342" stroke="${ink}" stroke-width="5"/></g>`
}
export function hillsideCamp({ night, land, shade, sun }, tent) {
  return `<path fill="${land}" d="M0 415Q380 465 800 399V1000H0Z"/>
 <path fill="${night}" d="M0 475Q231 403 580 514L800 456V1000H0Z"/>
 <path fill="${shade}" d="M329 442Q810 518 405 587T408 1000H730Q162 705 512 611T329 442Z"/>
 ${[
   [242, 467, 0.25],
   [329, 481, 0.3],
   [600, 468, 0.32],
   [709, 480, 0.35],
   [130, 513, 0.48],
   [316, 537, 0.56],
   [532, 551, 0.63],
   [703, 596, 0.74],
   [139, 632, 0.85],
   [430, 713, 1.04],
   [750, 756, 1.12],
 ]
   .map(([positionX, positionY, scaleFactor]) =>
     place(
       positionX,
       positionY,
       scaleFactor,
       `<ellipse cy="7" rx="157" ry="22" fill="#130f2e" opacity=".6"/>` + tent,
     ),
   )
   .join('')}
 ${repeat(4, (index) => place(210 + index * 150, 482 + ((index * 59) % 172), 0.5 + index * 0.15, `<circle r="87" fill="url(#aura)"/><path fill="${sun}" d="M-10 0Q-17 -12 -3 -31L1 -15 7 -24Q20 0 0 1Z"/>`))}`
}
