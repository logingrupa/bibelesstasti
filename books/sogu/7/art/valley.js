import { place, repeat, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { burst, glint, hills, jug } from '../../art/land.js'
import { bank, camp } from '../../4/art/valley.js'
import { moonlit, tents } from '../../6/art/valley.js'
import { horn, messenger, sower } from '../../6/art/people.js'
import { flame } from './people.js'

const ripples = repeat(
  23,
  (index) =>
    `<path fill="none" stroke="#bafcde" stroke-width="4" d="M${(index * 127) % 790} ${623 + ((index * 31) % 216)}l42-3 15 4 33-4"/>`,
)
export const spring = `<path fill="url(#sea)" d="M-50 610Q106 550 337 590T860 609V1020H-50Z"/>
${ripples}
<path fill="#753346" d="M-43 682L-18 352L101 374L145 475L243 508L300 591L261 620L87 667Z"/>
<path fill="#e59247" stroke="none" d="M0 374L85 393L124 479L58 456L10 484L54 423ZM111 507L148 492L229 525L253 570L218 554L222 583Z"/>
<path fill="#371e38" d="M44 621Q62 461 145 522L217 614Z"/>
<path fill="#68b8c2" d="M72 571L142 564Q179 573 168 610T234 676Q146 696 39 662Q78 645 72 571Z"/>
<path fill="#d2ffe3" stroke="none" d="M79 578L100 577Q108 633 72 659L104 667L45 662Q83 639 79 578ZM115 573L147 572Q175 589 153 637L149 596L135 625Z"/>
<path fill="none" stroke="#fff9c6" stroke-width="6" d="M21 672Q153 711 269 669M201 645L215 628M186 626L188 612M127 660L120 646"/>
<path fill="#ac593f" d="M426 611L588 564L855 587V990H584L647 748L474 676Z"/>
<path fill="#ffcc70" d="M407 607L574 559L861 585L717 645L489 654Z"/>`
export const reeds = repeat(8, (index) =>
  place(
    `<path fill="#597c57" d="M0 0L-9-132L8-58L34-184L23-55L56-98L23 2Z"/>
<path fill="#ffcf63" stroke="none" d="M8-7L29-155L16-36Z"/>`,
    index * 33,
    949 - (index % 3) * 26,
    1 + (index % 4) * 0.19,
  ),
)
export const morningCamp = hills + bank + place(tents, 0, 85, 0.84)
const campfires = repeat(27, (index) =>
  place(
    '<circle fill="url(#fire)" r="36" stroke="none"/><circle fill="#ffdf72" r="5" stroke="none"/>',
    (index * 173) % 824,
    462 + ((index * 37) % 211),
    0.5 + (index % 5) * 0.17,
  ),
)
export const valley = moonlit + '<g opacity=".76">' + place(tents, 0, 48, 0.94) + '</g>' + campfires
export const ridge = `<path d="M-40 740L102 677L286 702L457 639L565 662L846 606V1110H-40Z" fill="#241938"/>
<path fill="#654066" stroke="none" d="M0 734L109 686L302 716L129 709L85 752L98 718ZM329 700L464 647L570 672L786 628L568 713L590 681L473 686L495 674Z"/>`
export const soldiers = repeat(3, (index) =>
  place(crowd(6, 0, 0), 55 + index * 243, 546 + (index % 2) * 92, 0.63),
)
export const march = repeat(7, (index) =>
  place(index % 2 ? sower : messenger, 673 - index * 88, 441 + index * 30, 0.48 + index * 0.081),
)
export const running = repeat(5, (index) =>
  place(
    tilt(index % 2 ? messenger : sower, -23, 0, 0),
    56 + index * 150,
    511 + ((index * 53) % 124),
    0.68 + index * 0.09,
    -1,
  ),
)

const loaf = `<path fill="#ce6c33" d="M-136 9C-143-103-36-156 59-124C172-89 149 64 79 110Q-34 166-107 93Q-137 63-136 9Z"/>
<path fill="#fcb94e" stroke="none" d="M-132 5Q-133-117-13-129Q118-129 122-14Q104 56 24 83Q-101 111-132 5Z"/>
<path fill="#9e4334" stroke-width="3" d="M-105-24Q-90-77-41-91L-50-74L-75-59ZM-83 43Q-53-57 43-91L28-65L-6-44ZM-1 48Q24-16 87-42L72-20Z"/>
<path fill="none" stroke="#fff19d" stroke-width="9" d="M-119-18Q-99-102-20-114M-63 39L32-51M18 45L75-11"/>
${repeat(27, (index) => place('<ellipse rx="3" ry="6" fill="#863529" stroke="none"/>', Math.sin(index * 4) * 102, Math.cos(index * 4) * 96, 0.56 + (index % 4) * 0.2))}`
export const dream =
  burst(517, 465, '#ffb434b0') +
  `<path fill="#ffe397" d="M-40 270Q107 194 228 284Q305 172 453 248Q579 150 686 252Q820 234 849 339V585Q667 658 506 583Q415 682 290 593Q187 677-36 591Z"/>
<path fill="#ef9347" stroke="none" d="M-23 491Q246 547 604 480L779 543L345 578L200 550L0 576Z"/>
<path d="M23 347L212 390M-13 401L156 423M79 466L221 454" stroke="#a54734" stroke-width="10"/>
<path fill="#fffeda" d="M388 488L326 296L410 351L445 211L466 356L576 275L528 406L645 465L501 504L509 615L405 546L310 575Z"/>` +
  tilt(place(camp, 622, 385, 0.47), 154, 622, 385) +
  place(loaf, 285, 424, 1.04) +
  place(glint, 421, 425, 0.78)
export const provisions = place(loaf, 324, 634, 0.7) + place(horn, 647, 628, 0.89)
const hiddenTorch =
  place(jug, 0, 0, 1.47) +
  `<ellipse cy="-94" rx="50" ry="10" stroke="none" fill="#ffab31"/>
<path fill="#fff69f" stroke="none" d="M-37-97L-82-176L-14-115L0-212L14-117L68-157L37-94Z"/>`
export const equipment =
  place(hiddenTorch, 201, 588, 1.22) + place(hiddenTorch, 520, 556) + place(horn, 668, 645, 0.97)
const shards = repeat(13, (index) =>
  place(
    tilt(
      `<path fill="#e47636" d="M-28-39L31-20L15 34L-13 27Z"/>
<path fill="#ffe073" stroke="none" d="M-25-35L25-18L-18-19L-11 20Z"/>`,
      index * 47,
      0,
      0,
    ),
    56 + ((index * 159) % 740),
    487 + ((index * 91) % 284),
    0.39 + (index % 4) * 0.17,
  ),
)
export const shattered =
  place(flame, 400, 530, 1.52) +
  place(
    `<path fill="url(#wall)" d="M-51-77L-112-106L-80 32L-34 76L22-3L-9-64L-18-20Z"/>
<path fill="url(#wall)" d="M32-62L97-88L98 1L49 76L38 19L57 12Z"/>
<path stroke="#ffca42" stroke-width="14" fill="none" d="M-92-31L-30-14M55-23L99-40"/>`,
    400,
    571,
    1.63,
  ) +
  shards

const blade = `<path fill="#9bbdc9" d="M-65 850L511 292L603 252L558 343L-17 914Z"/>
<path fill="#ffefbb" stroke="none" d="M-14 812L515 297L591 263L531 319Z"/>
<path fill="#555577" stroke="none" d="M-25 896L561 319L532 358Z"/>
<path fill="url(#gold)" d="M-24 655L0 630L201 835L172 860Z"/>`
export const clash = blade + place(blade, 800, 0, 1, -1) + place(glint, 402, 504, 1.38)
