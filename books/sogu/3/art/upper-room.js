import { burst, dots, glint } from '../../art/land.js'
import { place, plane, tilt } from '../../art/drawing.js'
import { grasp, restingHand } from '../../art/hands.js'
import { robes, portrait, sword, wind } from './people.js'
import { crown, head } from '../../art/faces.js'

const sleeve = `<path fill="#185b84" d="M170 683Q136 590 202 531C249 490 313 522 307 565Q289 609 257 658Z"/>
<path fill="#298eac" stroke="none" d="M168 615C168 556 243 491 287 534Q240 522 210 559L242 544Q192 575 168 615Z"/>
<path fill="#14223f" stroke="none" d="M185 614Q205 564 272 555Q230 574 221 585L281 577 251 627Z"/>
<path fill="url(#skin)" d="M201 610C241 579 283 594 328 574L344 642Q261 654 217 685C165 707 151 644 201 610Z"/>
<path fill="#ffe59e" stroke="none" d="M187 645Q197 603 269 602L218 618 232 618Z"/>
<path fill="#963d36" stroke="none" d="M175 656Q191 677 224 649L216 660 267 630 272 646Q192 713 175 656Z"/>
<path fill="#193659" d="M233 598Q272 599 326 569Q345 591 347 644L267 674Q265 631 233 598Z"/>
<path fill="#447292" stroke="none" d="M252 602L313 584 266 608 288 608 267 618Z"/>
<path fill="url(#gold)" d="M228 596L243 591Q276 627 274 671L260 677Q256 625 228 596Z"/>
<path stroke="#eaa95b" fill="none" stroke-width="2.7" d="M255 596Q281 628 282 663M281 619L293 598 317 612 304 637Z"/>
<path fill="url(#gold)" d="M289 617L296 607 308 614 302 628Z"/>
<path fill="none" stroke="#632e33" stroke-width="2" d="M200 661L217 654M211 661L224 653M223 658L237 647"/>`
const stain = `<path fill="#6d1031" stroke="none" d="M464 547 513 566 558 563 535 581 591 607 544 598 557 646 523 618 537 723 513 672 502 700 493 618 446 662 455 604 418 597 466 572Z"/>
<path fill="#ba1630" stroke="none" d="M435 555 492 572 530 550 505 580 543 597 505 596 512 661 489 607 462 627 479 596 427 618 461 584Z"/>
<path fill="#ed3930" stroke="none" d="M473 564 522 590 496 585 504 612 488 600 478 623Z"/>`
const flash = `<clipPath id="flash"><rect x="-100" y="-183" width="200" height="280"/></clipPath><g clip-path="url(#flash)">${sword}</g>`
const reaching = `<path fill="#591d40" d="M548 523Q633 446 711 541C762 615 829 752 788 850Q728 937 600 825Z"/>
<path fill="#b75854" stroke="none" d="M562 525Q623 483 678 528Q727 584 746 651Q708 569 648 555L688 592Q652 557 583 549Z"/>
<path fill="#381635" stroke="none" d="M621 566Q704 629 697 688L718 640Q739 699 698 745L653 773Z"/>
<path fill="url(#skin)" d="M599 775Q673 759 741 740L730 826 589 845Z"/>
${place(restingHand, 554, 810, 1.33)}
<path fill="url(#gold)" d="M626 764L665 751Q681 786 672 844L630 847Q643 808 626 764Z"/>
<path fill="#6d283d" d="M637 765Q651 799 641 846L658 844Q669 804 654 759Z"/>
<path fill="#8b3451" d="M667 746Q729 760 766 692C764 793 732 845 668 852Q695 805 667 746Z"/>
<path fill="none" stroke="#ffb356" stroke-width="3" d="M677 753Q695 797 681 844M704 768Q737 746 748 724M703 781Q724 767 731 757"/>`
const figures =
  tilt(place(portrait('king', 'shock'), 638, 295, 1.08), 13, 638, 295) +
  tilt(place(wind + portrait('ehud', '', -1), 192, 358, 1.26), 10, 192, 358) +
  sleeve +
  place(tilt(flash, 84, 0, 0), 374, 608, 0.93) +
  place(stain, 67, 13, 0.985) +
  place(grasp, 374, 608, 0.94) +
  '<path fill="url(#gold)" d="M302 581L321 573Q338 605 337 646L317 653Q323 619 302 581Z"/>' +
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
<path d="M265 685Q300 723 395 747L454 761 443 811Q308 806 240 713Z" fill="#79284c"/>
<path fill="url(#gold)" d="M319 729Q349 747 397 756L398 764Q363 762 319 729Z"/>
${place(restingHand, 513, 790, 0.92, -1)}
<path fill="url(#gold)" d="M418 747L456 754Q461 787 448 817L410 810Q425 778 418 747Z"/><path fill="#652637" d="M427 751Q433 774 420 811L437 814Q449 784 445 753Z"/>
${tilt(place(crown, 122, 835, 0.71), -22, 122, 835)}`
export function discovery(key) {
  const servants =
    place(portrait('attendant', 'shock'), 258, 384, 0.69, -1) +
    tilt(place(portrait('servant'), 540, 324, 0.8), -7, 540, 324)
  return (
    plane(
      'middle',
      servants +
        tilt(place(key, 346, 445, 0.5), -9, 346, 445) +
        '<path fill="url(#skin)" d="M161 504Q163 553 206 532Q244 510 324 492L320 466Q255 472 209 501L212 468Z"/>' +
        place(grasp, 349, 476, 0.52) +
        '<path fill="url(#gold)" stroke-width="2.5" d="M294 468L318 460Q329 477 324 497L301 503Q302 477 294 468Z"/>',
    ) + plane('near', body)
  )
}
