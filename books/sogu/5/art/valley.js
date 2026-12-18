import { place, repeat, tilt } from '../../art/drawing.js'
import { burst, glint, hills, trail } from '../../art/land.js'
import { crowd, walker } from '../../art/figures.js'
import { head } from '../../art/faces.js'
import { sailboat } from '../../3/art/scenery.js'
import { wheat } from '../../4/art/valley.js'

export const path = hills + trail
export const sideRoad = `<path fill="#e6a862" stroke="#784039" stroke-width="3" d="M687 533C442 580 449 626 531 710Q651 839 425 1010H754Q770 820 613 685C520 607 567 575 703 533Z"/>
<path fill="#ffd38a" stroke="none" d="M622 555Q435 612 598 725Q484 621 622 555ZM597 735Q684 842 517 982Q700 858 597 735Z"/>
<path fill="#a85a40" stroke="none" d="M534 636l14-4 9 6-10 2ZM587 714l18-6 10 5-7 4ZM639 757l11-6 22 8Z"/>
<ellipse cx="573" cy="690" rx="63" ry="8" fill="#642e39" opacity=".46" stroke="none"/>`
export const highway = `<path fill="#edb86a" stroke="#74383a" stroke-width="3" d="M557 477C490 534 165 530 101 611Q39 686-40 708V1030H850V800C722 704 270 675 274 613C280 569 525 555 574 477Z"/>
<path fill="#ca7846" stroke="none" d="M503 514Q246 563 230 609Q204 662 488 718Q189 631 292 586Q337 564 503 514ZM109 619Q127 595 212 570Q109 611 108 652L83 659L6 730Z"/>
<path fill="none" stroke="#ffda87" stroke-width="6" d="M358 552Q160 589 179 628M189 655Q224 694 343 720M407 734L505 751M117 719Q192 767 315 797"/>`
export const grain = place(wheat, 12, 936, 1.15) + place(wheat, 812, 916, 1.1, -1)
export const pilgrim = walker('#148c91', 'M5 14L21 6L34 44L18 76Q8 79 9 67L17 43Z')
export const dawn =
  '<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#54204a"/><stop offset=".46" stop-color="#f78336"/><stop offset=".74" stop-color="#ffdf73"/><stop offset="1" stop-color="#8f3948"/></linearGradient></defs><path fill="url(#sunrise)" d="M-50-40H850V780H-50Z"/>' +
  burst(410, 404, '#ffb52e99', 28) +
  `<circle cx="410" cy="404" r="272" fill="url(#fire)" stroke="none"/>
<circle cx="410" cy="404" r="112" fill="#fff5a4" stroke="#ffb745" stroke-width="9"/>
<path fill="#fffbd7" stroke="none" d="M317 394Q378 361 508 388Q457 309 417 309Q334 310 317 394"/>`
export const rampart = `<path fill="url(#wall)" d="M-20 608H826V1040H-20Z"/>
<path fill="url(#bricks)" d="M-20 616H826V1040H-20Z"/>
${repeat(10, (index) => place('<path fill="#f3bd72" d="M0 0V-49H53V0Z"/><path fill="#7b3b40" d="M53-49L68-37V0H53Z"/>', index * 88 - 18, 607))}
<path fill="#3c2238" stroke="#f1b079" stroke-width="14" d="M305 966V745Q393 592 495 745V966Z"/>
<path fill="url(#etched)" d="M-30 612H830V668L-30 641Z"/>`
export const summit = `<path fill="#67324d" d="M-50 810L215 410 294 431 437 204 528 308 549 370 602 352 855 677V1030H-50Z"/>
<path fill="#c05c42" d="M-20 766L212 412 266 492 437 204 347 485 408 462 268 628 246 579 72 793Z"/>
<path fill="#ffb95e" stroke="none" d="M187 543L218 431 240 474 219 461ZM273 511L434 218 353 398 325 374ZM465 254L543 370 512 358 547 443Z"/>
<path fill="url(#etched)" d="M431 282L377 486 572 560 483 430 449 398Z"/>
<path fill="#45253f" d="M-20 678L173 585 259 707 599 498 849 637V1060H-20Z"/>
<path fill="#ed904f" d="M-20 678L173 585 247 688 157 640 69 699 75 679ZM273 710L599 498 729 597 595 563 535 608 569 564Z"/>`
export const thunder = `<path fill="#fff5ce" stroke="#ffbf52" stroke-width="9" d="M388 -20L139 313 281 274 117 578 390 216 242 245 530-20Z"/>
<path d="M470 600L333 725 404 746 130 925 336 767 279 725Z"/>`
export const mist = repeat(4, (index) =>
  place(
    `<path fill="#ffe2b7" opacity=".58" stroke="none" d="M-50 75Q-7-28 91 17Q185-88 258 13Q367-22 420 41L681 74Q220 104-50 75Z"/>`,
    index % 2 ? 880 : -80,
    253 + index * 111,
    0.84 + index * 0.13,
    index % 2 ? -1 : 1,
  ),
)
export const night = `<path fill="#231839" stroke="none" d="M-40-10H850V800H-40Z"/>
<path fill="#513465" stroke="none" d="M0 94L263 301 682 334 422 387 800 573 800 647 630 510 228 412Z"/>
<g class="starlight">${repeat(54, (index) => place(glint, (index * 173) % 803, 90 + ((index * 89) % 412), 0.04 + (index % 8) * 0.013))}</g>
${place(glint, 275, 309, 0.68)}${place(glint, 610, 231, 0.42)}`
export const waves = `<path fill="url(#sea)" d="M-20 47Q80-90 237 29T539 9Q727-88 858 26V530H-20Z"/>
${repeat(3, (index) =>
  place(
    `<path fill="#def9e3" stroke="#236785" d="M-30 70Q42-27 139-22Q211-18 205 48Q182 16 151 42Q226 134 319 29Q235 187 101 78Q62 42-30 70Z"/>
<path fill="none" stroke="#80d5d9" stroke-width="9" d="M0 92Q64 51 142 122M76 197Q164 143 277 151"/>`,
    index * 285 - 61,
    index % 2 ? 12 : 72,
    1.08,
  ),
)}`
export const spray = repeat(17, (index) =>
  place(
    '<path d="M-7 0Q-16-11 0-39Q16-9 7 0Q0 10-7 0Z" fill="#ffefd0" stroke-width="2"/>',
    (index * 147) % 800,
    549 + ((index * 43) % 183),
    0.26 + (index % 4) * 0.25,
  ),
)
export const ship = `<g class="sailing">${place(sailboat, 395, 620, 1.65)}
<path d="M259 507H373V546H233ZM295 448H372V476H276Z" fill="#b64534"/></g>`
const staff = `<path fill="#b87936" d="M-4-160H5V106H-4Z"/><circle cy="-166" r="13" fill="url(#gold)"/>`
const spear = `<path fill="#864531" d="M-4-188H4V120H-4Z"/><path fill="#9ad6e4" d="M0-253L15-194 0-177 -15-194Z"/><path fill="#fff" stroke="none" d="M0-235V-185L-10-196Z"/>`
export function column(armed) {
  const equipment = armed ? spear : staff
  return tilt(
    repeat(8, (index) =>
      place(tilt(equipment, armed ? -13 : 3, 0, 0) + crowd(1, 28, 0), index * 109, 565, 1.32),
    ),
    -15,
  )
}
const scarf = ['#c95c35', '#64243a', '#ffe488', '#f69e59']
const rider = `<path fill="#2f867e" d="M-84-17L-76-155Q-20-208 17-149L43-31Z"/><path fill="#15516b" d="M-81-100L-12-52 46-54 57 59 21 55 4-5 -54-7Z"/><path fill="#74352e" d="M20 53L57 54Q98 78 71 82H27Z"/><path stroke="#f9ba56" fill="none" stroke-width="6" d="M-79-44Q-44-35-16-41M-72-75L-44-61"/>
<path fill="url(#skin)" d="M-34-127Q-32-150-10-145L24-105 66-117Q77-138 92-123L90-103 18-75Z"/>${place(head('servant', scarf), -27, -187, 0.42, -1)}`
export const donkey = `<path fill="none" stroke-width="11" d="M-120-46Q-200-30-175 100"/>
<path fill="#704956" d="M-133 4L-153 141H-121L-75 3M43 32L19 140H55L88 20"/>
<path fill="#a68879" d="M-131-40Q-109-74 17-53L69-121L48-205Q78-192 92-136Q101-213 126-219L117-136Q181-117 185-66L165-47L107-78L88 13L121 134H89L51 28L-60 29L-89 84L-70 142H-99L-122 71Q-151 30-131-40Z"/>
<path fill="#ffe4ac" stroke="none" d="M-103 0Q-36 32 64 0L45 31H-64ZM136-66Q145-91 169-99L184-66L165-47Z"/>
<path d="M54-94L11-82 60-139 91-137Z"/><circle cx="130" cy="-106" r="6"/><path d="M110-135L108-79L164-50L174-93M121-66Q45 21-4-116" fill="none" stroke="#a23532" stroke-width="7"/>${rider}`
export const well = `<path fill="url(#wall)" d="M-185 0H185V179Q0 233-185 179Z"/><path fill="url(#bricks)" d="M-185 0H185V179Q0 233-185 179Z"/>
<ellipse rx="186" ry="55" fill="#ffc36d"/><ellipse rx="148" ry="34" fill="#3c354c"/>
<path fill="none" stroke="#7f3731" stroke-width="22" d="M-157-5V-272H157V-5"/>
<path fill="none" stroke="#e7b25c" stroke-width="7" d="M0-262V26M-28-286V-258M-13-286V-258M2-286V-258"/>`
export const fire = `<circle cy="-62" r="233" stroke="none" fill="url(#fire)"/>
<path fill="#723538" d="M-102-11L73 46 99 32-76-31ZM-87 45L93-6 79-32-109 20Z"/>
<g class="flame"><path fill="#f35c25" d="M-54-9Q-95-49-58-124L-34-80Q-39-125 9-196Q0-154 45-87L69-118Q95-35 45-10Z"/>
<path fill="#fff381" stroke="none" d="M-29-7Q-57-25-24-78L-11-55 7-118Q52-49 22-7Z"/></g>`
export const flock = repeat(4, (index) =>
  place(
    `<path fill="#5c3838" d="M-45 0H-28V77H-42ZM21 0H37V73H22Z"/>
<path fill="#fff1bc" d="M-61 7Q-92-37-58-48Q-39-80-4-58Q40-75 51-42Q95-6 56 24Q22 52-5 34Q-56 57-61 7Z"/>
<path fill="#854a45" d="M17-26Q3-67 57-50L88-48 59-35Q83 14 43 7L22-19-4-13Z"/><circle cx="39" cy="-30" r="4"/>`,
    85 + index * 141,
    524 + (index % 2) * 78,
    1 - index * 0.08,
  ),
)
