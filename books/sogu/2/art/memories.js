import { place, repeat } from './shapes.js'
import { caravan, traveler } from './journey.js'
export function stoneFloor({ ink, night, shade, sun }, level) {
  return `<path fill="url(#stone)" d="M-5 ${level}q250 -49 452 -26t360 -12V1010H-5Z"/>
 <path fill="${night}" opacity=".72" d="M0 ${level + 61}l245 -42 161 20 -206 3 -90 39 333 31 357 -86v555H0Z"/>
 <path fill="${shade}" d="M0 ${level + 144}l170 -23 249 32 385 -43v447H0Z"/>
 ${repeat(40, (index) => `<path fill="${index % 4 ? ink : sun}" opacity=".38" d="M${(index * 91) % 815} ${level + ((index * 53) % 289)}l${10 + (index % 6) * 7} -6 21 3 -33 7Z"/>`)}`
}
export function brokenCord(palette) {
  const half = `<path d="M-32 413C73 362 157 579 320 520" stroke="#351628" stroke-width="46" fill="none"/>
 <path d="M-32 407C73 356 157 573 320 514" stroke="#a43c29" stroke-width="36" fill="none"/>
 <path d="M-32 405C73 354 157 571 320 512" stroke="#f59d43" stroke-dasharray="8 8" stroke-width="30" fill="none"/>
 <path d="M-32 399C73 348 157 565 320 506" stroke="#ffdb7b" stroke-width="5" fill="none"/>
 ${repeat(9, (index) => `<path d="M310 ${500 + index * 3}q${15 + index * 3} ${index * 10 - 45} ${42 + ((index * 19) % 45)} ${index * 13 - 54}" stroke="${index % 2 ? '#f1ae61' : '#a33f27'}" stroke-linecap="round" stroke-width="5" fill="none"/>`)}`
  return (
    stoneFloor(palette, 370) +
    `<path fill="#342036" d="M443 339L382 427 403 478 385 556 416 588 353 742 383 597 356 556 394 472 373 425Z"/>
 <ellipse cx="413" cy="556" rx="340" ry="33" fill="#33182c" opacity=".34"/>${half + place(800, 16, 1, half, -1)}
 <g class="clue" opacity="0">
 <ellipse cx="406" cy="514" rx="310" ry="141" fill="url(#aura)"/>
 <path fill="none" d="M0 400C264 652 338 410 450 493S685 464 800 403" stroke="#fff9ba" stroke-width="5"/>
 <path d="M400 414L410 468 451 485 410 497 400 553 390 497 349 485 390 468Z" fill="#fffde2"/></g>`
  )
}
function headstone({ ink, night }) {
  return `<path fill="${night}" stroke="${ink}" stroke-width="6" d="M-108 0L-102 -172Q-90 -264 18 -262Q128 -262 126 -157L136 0Z"/>
 <path fill="url(#stone)" stroke="${ink}" stroke-width="5" d="M-110 0L-105 -168Q-95 -256 2 -256Q96 -256 100 -168L108 0Z"/>
 <path fill="none" stroke="#ffe0a2" stroke-width="6" d="M-96 -55L-91 -165Q-81 -243 4 -243Q55 -242 75 -209"/>
 <path fill="${ink}" d="M-90 -19L-65 -43 -72 -72 -56 -44 -74 -16ZM72 -203L54 -182 64 -168 47 -153 56 -169 46 -183Z"/>
 <g stroke-linejoin="round" fill="none" stroke-width="15" stroke-linecap="square">
 ${['#331d30', '#fff0bd'].map((color, index) => `<path stroke="${color}" transform="translate(0 ${index ? 0 : 6})" d="M-66 -98V-158H-48C-21 -158 -24 -126 -47 -126H-62M-50 -125L-31 -98M-6 -157H12M3 -154V-101M-6 -98H12M39 -98V-158H55C82 -158 78 -124 57 -124H40"/>`).join('')}</g>`
}
export function graveMound(palette, rock) {
  return `<ellipse cx="46" cy="38" rx="211" ry="36" fill="${palette.night}" opacity=".72"/>
 <path fill="#996041" d="M-117 21Q-95 -47 32 -33Q148 -39 235 44Q93 90 -117 21Z"/>
 <path fill="#ce9159" d="M-111 10Q-34 -73 161 -4L206 27Q112 -12 -111 10Z"/>
 ${place(-29, 0, 0.8, headstone(palette))}
 ${repeat(9, (index) => place(-130 + index * 43, 15 + Math.sin(index * 0.32) * 44, 0.19 + (index % 3) * 0.045, rock, index % 2 ? -1 : 1))}`
}
export function burialGround(palette, rock, child) {
  const { land, night, sun } = palette
  const mound = graveMound(palette, rock)
  return `<path fill="${land}" d="M0 450Q319 380 800 473V1010H0Z"/>
 <path fill="${night}" opacity=".52" d="M0 474L481 431 314 501 800 521V1010H0Z"/>
 <path fill="${land}" d="M0 628Q399 493 800 571V1010H0Z"/>
 ${[
   [390, 430, 0.41],
   [112, 456, 0.47],
   [260, 515, 0.56],
   [452, 564, 0.6],
   [44, 603, 0.69],
   [239, 685, 0.96],
   [28, 862, 1.15],
 ]
   .map(([positionX, positionY, scaleFactor]) => place(positionX, positionY, scaleFactor, mound))
   .join('')}
 ${repeat(22, (index) => place((index * 97) % 510, 720 + ((index * 31) % 152), 0.5 + (index % 6) * 0.16, `<path fill="${night}" d="M-9 0L-32 -54 -6 -23 -12 -95 6 -24 21 -54 8 0Z"/><path fill="${sun}" d="M-12 -95L-7 -54 -16 -74Z"/>`))}
 ${place(628, 1004, 1.05, child)}`
}
export function finalRest(palette, elder) {
  const { ink, night, sun } = palette
  const hair = elder ? '#f4dfba' : '#482336',
    shadow = elder ? '#997562' : '#281828'
  const cloak = elder ? '#aa392d' : '#12776e',
    fold = elder ? '#652332' : '#083b43'
  return (
    stoneFloor(palette, 570) +
    `
 ${place(elder ? 584 : 501, 531, 1, headstone(palette))}
 <ellipse cx="439" cy="661" rx="342" ry="36" fill="${night}" opacity=".74"/>
 <path fill="url(#stone)" stroke="${ink}" stroke-width="5" d="M108 594L230 542 718 558 776 607 758 658 135 669Z"/>
 <path fill="${night}" d="M108 594L772 607 758 658 135 669Z"/>
 <path stroke="${sun}" fill="none" stroke-width="5" d="M121 598L743 612"/>
 <g stroke="#28192b" stroke-width="5" stroke-linejoin="round">
 <path fill="${fold}" d="M283 566Q323 447 473 491L688 532 716 568 666 597 275 600Z"/>
 <path fill="${cloak}" d="M314 555Q378 462 467 483L665 523 732 578 590 602 629 628 404 609 358 655 237 616Z"/>
 <path stroke="none" fill="${fold}" d="M415 527L615 553 527 571 684 580 549 600 475 566 355 640Z"/>
 <path fill="none" stroke="#ffe09b" stroke-width="7" d="M300 547L257 610 354 641 402 595Q554 605 611 616M680 538L709 573 666 584"/>
 <g transform="translate(248 491) rotate(-64)">
 <path fill="${hair}" d="M-92 43Q-144 2 -108 -69L-126 -59Q-113 -137 -44 -129L-60 -152Q-10 -160 23 -132Q117 -138 115 -56L135 -65Q138 -26 97 12L78 62Z"/>
 <path fill="${shadow}" stroke="none" d="M-97 17L-104 -56 -71 -102 -62 -45 -35 -26 86 -71 95 18Z"/>
 <path fill="#e1a16d" d="M-81 19Q-119 26 -108 -5Q-103 -15 -88 -12L-70 -67 -35 -51 32 -76 86 -56 85 -11Q114 -19 106 5L86 21 55 79 -38 82Z"/>
 <path fill="#b86748" stroke="none" d="M-56 -42L-64 4 -32 51 -76 26 -87 -18ZM3 14L18 35 -7 33Z"/>
 <path fill="${hair}" d="M-86 -10L-54 39Q-26 24 0 42Q28 25 58 37L83 -13 86 69 60 105 7 125 -49 111 -87 70Z"/>
 <path fill="${shadow}" stroke="none" d="M-73 56L-29 94 -34 75 13 107 34 85 23 115 -36 104Z"/>
 <path fill="#391d2e" d="M-21 62Q-4 49 17 61Q-4 75 -21 62Z"/>
 <path stroke="#271625" stroke-width="14" stroke-linecap="round" d="M-61 -24L-26 11M-26 -24L-61 11M25 -24L60 11M60 -24L25 11"/>
 ${elder ? `<path fill="#a53429" d="M-96 -33Q-5 -81 94 -38L100 -66Q2 -116 -95 -68Z"/><path d="M-85 -51Q-4 -87 89 -56" stroke="${sun}" fill="none"/>` : ''}
 </g>
 <circle cx="406" cy="544" r="44" fill="url(#metal)"/><circle cx="406" cy="544" r="33" fill="${fold}"/>
 ${repeat(8, (index) => `<path transform="rotate(${index * 45} 406 544)" fill="${sun}" stroke-width="2" d="M406 514L414 530 406 544 398 530Z"/>`)}
 <circle cx="406" cy="544" r="11" fill="${cloak}"/></g>`
  )
}
export function mourning(palette) {
  const { ink, night } = palette
  return (
    stoneFloor(palette, 578) +
    `<ellipse cx="463" cy="669" rx="237" ry="43" fill="${ink}"/>
 <path fill="${night}" d="M313 622Q354 544 361 475Q388 341 546 397L649 604Q687 678 540 663L408 657Z"/>
 <path fill="#362034" d="M364 457Q348 532 284 547Q239 518 229 461L244 435L282 498L318 425Z"/>
 <path d="M240 454L218 403 248 433 252 411 266 461M280 480L258 434 281 455 283 437 299 478" fill="#c38366"/>
 <path fill="#a84935" d="M302 500Q328 425 407 391L455 455Q427 570 356 597L252 494 278 460Z"/>
 <path fill="#c48058" d="M324 342Q303 364 302 389L279 402 291 407 292 425Q300 436 330 427L361 459 389 373Z"/>
 <path fill="#793936" d="M316 361L330 390 315 414 349 401 363 438 391 395Z"/>
 <path stroke="#381e2b" stroke-width="4" fill="none" d="M302 382Q315 395 328 384M292 415L306 416"/>
 <path d="M308 389Q316 405 309 416" stroke="#cff9ff" stroke-width="3" fill="none"/>
 <path fill="#568ba6" d="M279 393Q320 253 459 318Q521 351 577 464Q597 532 697 605L646 620Q475 573 440 477L393 400 317 356Z"/>
 <path fill="#22415d" d="M328 333Q396 296 465 343L533 443 454 383Q505 467 574 522L484 478Q525 563 664 615Q515 695 370 635L416 521 351 482 373 411Z"/>
 <path fill="none" stroke="#f4cb83" stroke-width="6" d="M279 393Q320 253 459 318Q521 351 577 464Q597 532 697 605M314 356Q414 456 360 477L419 527 378 632"/>
 <path fill="none" stroke="#bce3ed" opacity=".62" stroke-width="3" d="M163 633q59 8 108 0M413 717q84 7 162 0M564 681q88 7 162 0"/>`
  )
}
export function refuge({ ink, night, land, sun }) {
  return `<path fill="${land}" d="M0 475Q401 384 800 462V1001H0Z"/>
 <path fill="#e2ac63" d="M425 422Q221 499 498 544T310 1001H0Q632 634 374 549T425 422Z"/>
 ${caravan([
   [413, 452, 0.27],
   [357, 482, 0.42],
   [368, 518, 0.44],
   [433, 559, 0.7],
   [524, 589, 0.81],
   [459, 644, 1.1],
   [381, 728, 1.38],
 ])}
 <path d="M0 0H800V1000H657V473Q638 277 400 240Q145 292 160 473V1000H0Z" fill="${ink}" fill-rule="evenodd"/>
 ${repeat(2, (rowIndex) => place(rowIndex * 800, 0, 1, repeat(8, (index) => `<path fill="${night}" d="M0 ${291 + index * 77}h${133 - (index % 2) * 13}v70H0Z"/>`) + `<path d="M0 406L136 367V413L0 441ZM141 720L141 467Q146 279 400 240Q149 307 164 479L164 758Z" fill="${sun}"/>`, rowIndex ? -1 : 1))}
 ${place(222, 711, 2.7, traveler('#864528', '#116660', true), -1)}
 <path fill="#16816b" d="M208 476Q180 550 63 569L138 591 110 619Q207 602 229 496Z"/>
 <path fill="none" stroke="${sun}" stroke-width="6" d="M73 569Q180 552 208 475"/>`
}
export function lastDawn({ ink, land, night, sun }) {
  return `<ellipse cx="375" cy="416" rx="369" ry="280" fill="url(#aura)"/>

 <path fill="${land}" d="M0 371Q213 441 305 421L479 455 682 388 800 380V1001H0Z"/>
 <path fill="${night}" d="M0 432Q370 515 800 500V1001H0Z"/>
 <path fill="${sun}" opacity=".79" d="M505 462Q266 474 430 508C575 533 241 541 251 585Q265 613 376 643L439 615C109 557 704 549 462 502Q325 479 505 462Z"/>
 <path fill="${ink}" d="M0 723L131 636 323 655 415 617 611 612 800 703V1001H0Z"/>
 <path fill="${sun}" d="M145 631L331 649 425 612 612 607 425 623 322 661Z"/>
 ${place(447, 655, 2.24, traveler('#84412e', '#15675d', true))}
 ${place(547, 651, 1, traveler('#e2883f', '#67312c'))}
 <path d="M552 572Q601 536 647 555T750 522L756 542Q694 599 636 573T555 588Z" fill="#d33b28"/>
 ${repeat(11, (index) => place(24 + ((index * 29) % 150), 760 - index * 5, 0.64 + (index % 4) * 0.19, `<path fill="${ink}" d="M0 7L-46 -124 -2 -47 4 -104 13 -46 41 -68 11 7Z"/>`))}`
}
