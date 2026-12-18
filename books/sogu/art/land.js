import { place, repeat } from './drawing.js'
export const peak =
  '<path fill="#713747" d="M-25 1000 2 793 216 692 326 737 474 669 811 808 829 1000Z"/><path fill="#c56c42" d="M0 825 200 693 341 724 494 661 800 806 569 764 404 816 250 783Z"/>'
export const palm = `<path fill="url(#wall)" d="M-27 4C-7-112-2-231-18-325L4-329Q43-185 21 2Z"/>
<path fill="#582c3b" stroke="none" d="M-3-310Q24-193-1-2H24Q39-183 4-311Z"/>
<path fill="#e1a15e" stroke="none" d="M-19-4Q-4-164-12-280L-5-261Q7-175-11-2Z"/>
${repeat(10, (index) => `<path fill="none" stroke-width="4" d="M${-17 + 15 * Math.sin(index * 0.3)} ${-index * 28}l36-14"/>`)}
${repeat(
  8,
  (
    index,
  ) => `<g transform="translate(0 -320) rotate(${index * 38 - 136})"><path fill="${index % 2 ? '#286052' : '#688443'}" d="M0 0Q133-125 217 31L181 7 166-17 172 4 144-8 128-36 130-12 104-20 93-34 95-18 83-16 76-31 70-12 43-12 36-20 34-7Z"/>
<path fill="#d2bd5b" stroke="none" d="M1 0Q119-97 199 11Q121-83 1 0Z"/></g>`,
)}`
const gate = `<path fill="url(#wall)" d="M0 850V448H800V850Z"/>
<path fill="url(#bricks)" d="M0 850V448H800V850Z"/>
<path fill="url(#etched)" stroke="none" d="M0 460H800V537L682 566 590 618 514 762H0Z"/>
${repeat(9, (index) => `<path fill="#edb478" d="M${index * 95} 450v-52h50v52Z"/>`)}
<path d="M291 801V629Q394 425 507 629V801Z" fill="#341e32" stroke="#e5a56d" stroke-width="21"/>
<path d="M309 779V646Q370 528 400 592V777Z" fill="#8f4735"/>
<path fill="url(#wall)" d="M0 1000V796L311 745H500L800 783V1000Z"/>
<path fill="#4a2336" stroke="none" d="M0 810 303 748H504L442 765H258L160 801ZM400 745V557L477 616 494 738Z"/>
<path d="M293 746V635Q382 410 508 629V743M18 453H774M318 757 109 821M376 766 347 798" stroke-width="8" stroke="#f1b15d" fill="none"/>
${repeat(10, (index) => place('<path d="M-9 12V-8Q0-25 9-8V12Z" fill="#502536"/><path d="M-9 11H10" stroke="#e8a65b"/>', 34 + index * 81, 494))}`
export const city = gate + place(palm, 110, 789, 1.35) + place(palm, 677, 797, 1.7, -1)
export const river = `<path fill="url(#sea)" d="M493 412Q-10 527 378 588T150 731L-80 812V1050H900V660Q707 645 512 561T493 412Z"/>
${repeat(35, (index) => `<path fill="none" stroke="#fff1bc" stroke-width="4" d="M${(index * 137) % 746} ${692 + ((index * 37) % 279)}l64-3"/>`)}`
export const jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`
export function burst(left, top, shade, count = 32) {
  return place(
    `<g stroke="none" fill="${shade}">${repeat(count, (index) => `<path transform="rotate(${(index * 360) / count})" d="M-39-1050 0-${100 + ((index * 83) % 372)} 67-1050Z"/>`)}</g>`,
    left,
    top,
  )
}
export const glint = '<path fill="white" stroke="none" d="M0-100 7-11 60 0 7 9 0 96-7 9-63 0-7-10Z"/>'
export const dots = '<path fill="url(#dots)" stroke="none" d="M0 0H800V1000H0Z"/>'
export const trail = `<path fill="#edb86a" stroke="#74383a" stroke-width="3" d="M300 497C393 519 430 552 334 584C170 638 68 715 12 1020H835C459 820 403 722 488 633C555 563 452 514 319 497Z"/>
<path fill="#cc8047" stroke="none" d="M367 518Q463 552 358 594C167 672 114 758 57 984Q171 727 294 675L240 692Q283 648 391 601Q476 553 367 518ZM476 628Q376 732 489 831L460 783Q515 875 707 975Q388 777 476 628Z"/>
<path fill="none" stroke="#ffdc8a" stroke-width="5" d="M421 536Q482 569 413 610M385 624Q298 666 275 706M234 744L215 775M451 816Q472 849 516 877"/>
<path fill="#af6040" stroke="none" d="M264 744l15-9 24 6-16 5ZM383 664l10-6 14 5ZM174 843l31-13 21 9-9 6ZM329 687l13-8 9 5ZM344 807l22-8 9 8Z"/>`
export const hills = `<path fill="#81454b" d="M-20 518 24 478 76 458 105 409 148 418 207 369 224 376 288 331 330 343 361 393 411 413 449 392 512 405 587 357 636 334 664 293 705 303 760 263 830 268V900H-20Z"/>
<path fill="#dc8452" stroke="none" d="M-20 521 78 460 106 415 153 421 196 386 162 421 213 415 148 443 133 474 114 462 21 509ZM184 402 287 334 323 345 272 357 258 370 293 366 226 411 211 456 205 436 141 490ZM418 425 463 395 515 410 635 337 666 297 692 304 647 323 662 325 572 401 604 400 498 463 548 421ZM709 307 759 266 805 272 737 300 715 349 672 363Z"/>
<path fill="#552f44" stroke="none" d="M34 519 110 477 86 509 262 429 247 479 303 435 309 378 341 421 367 443 402 445 297 534ZM530 541 636 425 631 380 688 352 625 494 705 406 806 339V565Z"/>
<path fill="#eda561" stroke="none" d="M0 553 118 515 168 524 332 461 566 478 691 431 820 415 828 587 608 597 346 559 90 641 0 624Z"/>
<path fill="url(#etched)" stroke="none" d="M-5 595 117 523 168 541 323 473 254 541 472 511 441 554 644 486 548 584 832 492V895H-5Z"/>
<path fill="none" stroke="#ffd68b" stroke-width="3" d="M108 420 146 427M224 391 288 344M592 362 640 339 663 304M723 299 762 274 799 274M141 535 212 517M273 530 411 493M427 519 468 514M681 481 790 463"/>`
