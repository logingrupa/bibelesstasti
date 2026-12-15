import { burst, dots, glint, place, plane, tilt } from './scenery.js'
import { fist, robes, portrait, sword, wind } from './people.js'
import { crown, head } from './faces.js'

const sleeve = `<path fill="#185b84" d="M56 498Q133 467 188 536L216 604 197 685 65 705-17 604Z"/>
<path fill="#298eac" stroke="none" d="M29 542Q100 480 156 533L126 531 163 554 86 548 130 565 40 565-1 617Z"/>
<path fill="#14223f" stroke="none" d="M8 582 148 567 85 584 156 582 196 616 162 666 43 666Z"/>
<path fill="url(#skin)" d="M77 590Q110 564 175 589L328 552 338 636Q90 732 44 651Z"/>
<path fill="#ffe59e" stroke="none" d="M78 594 105 585 156 595 123 606ZM162 599 274 569 274 580Z"/>
<path fill="#963d36" stroke="none" d="M58 643 132 651 99 657 202 631 152 641 240 599 234 654Q92 704 58 643Z"/>
<path fill="#193659" d="M178 587 289 556 305 654 202 688Z"/>
<path fill="#447292" stroke="none" d="M191 592 257 573 225 592 262 590 202 613Z"/>
<path fill="url(#gold)" d="M166 585 186 580 214 681 192 688ZM266 560 287 551 316 654 295 659ZM222 612 236 580 264 601 248 631Z"/>
<path fill="none" stroke="#632e33" stroke-width="3" d="M93 644 113 642M114 636 145 630M142 637 170 625"/>`
const stain = `<path fill="#6d1031" stroke="none" d="M464 547 513 566 558 563 535 581 591 607 544 598 557 646 523 618 537 723 513 672 502 700 493 618 446 662 455 604 418 597 466 572Z"/>
<path fill="#ba1630" stroke="none" d="M435 555 492 572 530 550 505 580 543 597 505 596 512 661 489 607 462 627 479 596 427 618 461 584Z"/>
<path fill="#ed3930" stroke="none" d="M473 564 522 590 496 585 504 612 488 600 478 623Z"/>`
const flash = `<clipPath id="flash"><rect x="-100" y="-183" width="200" height="280"/></clipPath><g clip-path="url(#flash)">${sword}</g>`
const hand = `<path fill="url(#skin)" d="M56-31 16-30-13-41-58-33Q-68-24-54-21L-32-23-76-12Q-87-5-77 0L-49-2-82 7Q-88 16-78 19L-44 12-70 23Q-72 34-56 30L-25 23-45 38Q-44 49-28 43L3 28 31 16 60 15Z"/>
<path stroke-width="2.4" fill="none" d="M-51-20-20-22-9-15M-49-2-30-7M-44 12-23 4M-25 23-10 14M-58-14-55-7"/>
<path fill="#ffe397" stroke="none" d="M-56-29-19-37 0-33-15-30ZM-72-9-34-16-47-10ZM17-26 41-28 31-23Z"/>`
const reaching = `<path fill="#591d40" d="M548 523Q633 446 711 541L804 781 722 902 600 825Z"/>
<path fill="#b75854" d="M562 525Q623 483 678 528L746 651 662 602 658 632Z"/>
<path fill="url(#skin)" d="M599 775 741 740 730 826 589 845Z"/>
<path fill="url(#gold)" d="M617 758 663 757 681 844 636 848Z"/>${place(hand, 561, 813, 1.53)}`
const figures =
  tilt(place(portrait('king', 'shock'), 638, 295, 1.08), 13, 638, 295) +
  tilt(place(wind + portrait('ehud', '', -1), 192, 358, 1.26), 10, 192, 358) +
  place('<g transform="skewX(-20)">' + sleeve + '</g>', 301, 138, 0.8) +
  place(tilt(flash, 84, 0, 0), 374, 608, 0.93) +
  place(stain, 67, 13, 0.985) +
  place(fist, 374, 608, 0.94) +
  place(glint, 467, 595, 0.48)

export function blow() {
  return (
    '<path fill="#ad2825" d="M0 0H800V1000H0Z"/>' +
    burst(498, 577, '#ffd56d', 41) +
    dots +
    plane('near', place(figures, -6, 50)) +
    plane(
      'front',
      '<path fill="#fff3ba" stroke="none" d="M-100 716 126 681-100 741ZM-100 749 51 717-100 768ZM883 108 688 157 855 126ZM-100 399 66 431-100 419Z"/>',
    )
  )
}

export function collapse() {
  const king = tilt(place(portrait('king', 'closed'), 324, 435, 1.1), -33, 324, 435)
  return (
    plane(
      'middle',
      '<path fill="#ffda8e" stroke="none" opacity=".39" d="M239 229 561 210 884 874 232 731Z"/>',
    ) +
    plane('near', king + place(stain, -73, 70, 1.1) + reaching) +
    plane(
      'front',
      tilt(place(crown, 161, 698, 1.24), -29, 161, 698) +
        place(glint, 70, 631, 0.61) +
        '<path d="M103 521Q64 552 54 593M73 525Q48 545 36 577" stroke="#ffd394" fill="none"/>',
    )
  )
}
const body = `<ellipse cx="432" cy="767" rx="395" ry="73" opacity=".62"/>
<path fill="#42152e" d="M398 606Q564 544 631 578L814 655 871 791 478 812Z"/>
<path fill="#67244a" d="M229 651Q241 586 321 592Q509 493 627 580L670 767 523 805 297 739 251 757Z"/>
<path fill="#9c3952" stroke="none" d="M313 613Q422 552 578 560L524 580 569 582 472 604 509 612 400 645 440 607 384 635 322 638Z"/>
<path fill="url(#etched)" stroke="none" d="M392 621 513 600 406 637 556 618 521 691 378 714Z"/>
<path fill="#35162e" d="M576 567 626 587 678 770 617 787Z"/>
<path fill="url(#gold)" d="M552 657 618 602 668 646 612 691ZM242 657Q264 622 318 612L360 688 329 672 306 644Z"/>
<path fill="#e69f4b" d="M719 627 792 659 846 736 741 664Z"/>
${tilt(place(head('king', robes.king, 'closed'), 202, 708, 0.76), -93, 202, 708)}
${place(stain, 62, 176, 0.8)}
<path d="M265 685Q300 723 395 747L502 769 482 819Q308 806 240 713Z" fill="#79284c"/>
<path fill="url(#gold)" d="M428 751 457 757 447 812 420 809Z"/>
${place(hand, 518, 803, 1, -1)}
${tilt(place(crown, 122, 835, 0.71), -22, 122, 835)}`
export function discovery(key) {
  const servants =
    place(portrait('attendant', 'shock'), 258, 384, 0.69, -1) +
    tilt(place(portrait('servant'), 540, 324, 0.8), -7, 540, 324)
  return (
    plane(
      'middle',
      servants +
        tilt(place(key, 351, 475, 0.43), -9, 351, 475) +
        '<path fill="url(#skin)" d="M161 504Q163 553 206 532L313 498 300 471 209 501 212 468Z"/>' +
        place(hand, 324, 483, 0.53, -1),
    ) + plane('near', body)
  )
}
