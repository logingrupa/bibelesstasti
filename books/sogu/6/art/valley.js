import { place, repeat, tilt } from '../../art/drawing.js'
import { glint, hills, trail } from '../../art/land.js'
import { bank, camp, oak } from '../../4/art/valley.js'
import { night } from '../../5/art/valley.js'

export const camel = `<path fill="none" stroke="#542535" stroke-width="9" d="M-112-18Q-152-9-147 47L-173 75"/>
<path fill="#713345" d="M-93 10L-116 76L-76 148L-46 146L-86 73L-47 20ZM54 15L88 147H116L94 125L80 7Z"/>
<path fill="#c8733e" d="M-117-25Q-110-54-78-47C-22-132-6-64 31-37Q101 3 114-127L103-156L127-149Q148-163 186-139L204-123Q204-101 179-103L150-112C131-23 148 72 61 34L54 81L15 135L32 147H-12L0 121L26 69L19 28Q-23 41-56 24L-105 85L-129 139L-108 151H-154L-135 110L-125 68L-104 29Z"/>
<path fill="#8a3d37" stroke="none" d="M-111 2L-64-8L13 3Q112 41 130-66Q122 53 60 21L42 75L47 20L30 10L21 23L-72 11L-111 60L-92 21ZM126-136L150-123L180-119L193-107L147-117L134-93Z"/>
<path fill="#ffe18b" stroke="none" d="M-112-20Q-103-48-76-39Q-45-100-14-67L-42-67L-66-25ZM58-22Q98-25 122-120L110-42L97-15ZM137-147L159-149L182-131Z"/>
<path fill="#843042" d="M-91-44Q-50-109-8-64L45-31L24 9L-84-5Z"/>
<path fill="none" stroke="#ffb747" stroke-width="8" d="M-82-32L-66-19L-49-33L-33-14L-15-30L4-12L29-24"/>
<path fill="none" stroke="#552238" d="M126-146L155-109L182-104L192-128M185-105Q129-37 30-45"/>
<circle cx="149" cy="-138" r="5"/><path d="M194-119L188-121M-151 144H-129M-6 141H17" stroke-width="6"/>`
export const caravan = repeat(6, (index) =>
  place(camel, 751 - index * 124, 476 + index * 22, 0.25 + index * 0.047, -1),
)
export const tents = repeat(11, (index) =>
  place(camp, (index * 309) % 850, 494 + index * 16, 0.14 + index * 0.017),
)
export const refuge = `<path fill="#673045" d="M-50 550L65 445L183 369L202 261L431 222L605 115L894 40V1110H-50Z"/>
<path fill="#dc8143" d="M-49 580L196 421L158 480L258 397L237 464L303 308L611 177L696 254L861 195L815 70L602 112L432 221L190 256L171 359Z"/>
<path fill="#ffc16c" stroke="none" d="M-15 514L198 362L213 276L442 239L593 141L535 199L578 182L439 271L353 267L234 306L202 389Z"/>
<path fill="#211935" d="M244 710L336 430L468 325L631 322L769 453L866 721Z"/>
<path fill="url(#etched)" d="M649 298L740 359L821 615L688 380L574 328L452 325L314 440L220 728L198 590L265 392L454 299Z"/>`
export const threshingFloor =
  hills +
  bank +
  `<ellipse cx="407" cy="694" rx="429" ry="176" fill="#b66845"/><ellipse cx="407" cy="676" rx="426" ry="170" fill="#f3bf72"/>
<path fill="#d58c4c" stroke="none" d="M0 653L199 615L100 649L380 625L198 705L691 690L421 766L789 708L481 817L68 730Z"/>`
export const grove = hills + bank + place(oak, 155, 647, 1.19) + place(oak, 761, 606, 0.69)
export const press = `<path fill="#70384a" d="M-50 561L350 513L880 609V1100H-50Z"/>
<path fill="#e69a54" d="M-40 594L350 487L840 597L825 856L204 928L-17 851Z"/>
<path fill="#7b4145" d="M53 623L362 548L759 621L648 769L194 800Z"/>
<path fill="#40203a" stroke="none" d="M53 623L362 548L759 621L716 688L326 629L101 671Z"/>
<path fill="#ffd38a" stroke="none" d="M-15 605L335 510L314 536L19 633L107 776L40 732ZM186 821L644 788L750 650L698 785L734 756L710 800Z"/>`
export const seeds = repeat(24, (index) =>
  place(
    tilt('<ellipse fill="#ffda67" rx="6" ry="15" stroke-width="2"/>', index * 23, 0, 0),
    64 + ((index * 97) % 531),
    500 + ((index * 39) % 223),
    0.63 + index * 0.018,
  ),
)
export const moonlit =
  night +
  place(hills, 0, 77) +
  trail +
  `<path fill="#251e55" opacity=".58" stroke="none" d="M-50 70H860V1100H-50Z"/>
<path fill="#fff5c9" stroke="none" d="M630 179A87 87 0 1 0 710 301A97 97 0 0 1 630 179Z"/>`
export const field =
  place(hills, 800, 0, 1, -1) +
  `<path d="M-60 476Q216 513 866 430V1080H-60Z" fill="#bd663d"/>
${repeat(9, (index) => `<path stroke="none" fill="#f7ad4c" d="M${120 + index * 65} 492L${index * 202 - 423} 960h136Z"/>`)}`
export const rays = repeat(11, (index) =>
  place(glint, (index * 181) % 800, 216 + ((index * 103) % 412), 0.18 + index * 0.023),
)
export const doorway = `<path fill="url(#wall)" d="M-20 0H840V1050H-20Z"/><path fill="url(#bricks)" d="M-20 0H840V1050H-20Z"/>
<path fill="#441f30" d="M217 940V249H638V940Z"/><path fill="#22192e" d="M267 940V292H640V940Z"/>
<path fill="#8f4132" d="M174 193L692 186L683 251L171 267Z"/><path fill="none" stroke="#ea9961" d="M181 205L668 197M273 237L581 219M222 265L222 671"/>`
