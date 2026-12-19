import { place, repeat, tilt } from '../../art/drawing.js'
import { glint, jug } from '../../art/land.js'
import { grasp, restingHand } from '../../art/hands.js'
import { staff } from './people.js'

export const rock = `<path fill="#68394a" d="M-364 280L-313-18L-206-79L181-91L309-24L365 364Z"/>
<path fill="#e9a76c" d="M-312-17L-206-80L181-92L309-24L190 51L-175 64Z"/>
<path fill="#ffc985" stroke="none" d="M-303-18L-195-71L162-84L17-64L36-46L-149-35L-100-12L-137 23Z"/>
<path fill="#aa5140" stroke="none" d="M-314-7L-179 70L-98 186L-173 145L-204 302L-239 143L-345 210ZM-120 78L121 60L37 100L23 127Z"/>
<path fill="url(#etched)" stroke="none" d="M130 105L299-7L365 321L-128 259Z"/>
<path fill="none" stroke="#fcdc9b" d="M-294-16L-173 58L-79 54M92 48L179 43L278-13"/>`
const loaf = `<ellipse fill="#b4572b" rx="98" ry="33"/>
<ellipse cy="-11" fill="#ffc350" rx="98" ry="31"/>
<path fill="none" stroke="#98512d" d="M-63-14L-43-5M-26-23L-6-10M12-24L33-11M47-20L63-12"/>
<path stroke="#fff4b1" fill="none" d="M-81-21Q-61-39-5-35"/>`
const meat = `<path fill="#883539" d="M-100 19Q-113-53-48-57Q22-92 59-42Q116-33 101 32Q53 75-54 57Z"/>
<path fill="#e57c44" stroke="none" d="M-86 10Q-90-45-36-44Q13-78 48-40L-5-20L9-8L-26-15L-36 15L-52 4Z"/>
<path fill="none" stroke="#ffd387" d="M-77-17Q-69-30-53-32M-36-33L-3-50"/>`
export const meal =
  place(meat, -73, -45) +
  place(loaf, 93, -27, 0.93) +
  place(loaf, 103, -55, 0.89) +
  place(loaf, 86, -80, 0.82)
const basket = `<ellipse cy="-36" rx="173" ry="58" fill="#663334"/>${place(meal, 0, -12, 0.85)}
<path d="M-180-49Q-48 21 179-49L139 86Q-6 151-139 91Z" fill="#bf662d"/>
<path fill="none" stroke="#f7bb58" stroke-width="9" d="M-163-21Q-29 39 166-20M-166 5Q-10 64 161 6M-152 34Q-12 94 151 33M-142 63Q-12 112 139 64"/>
${repeat(9, (index) => `<path stroke="#52283a" opacity=".66" d="M${index * 38 - 152} ${-24 - Math.abs(4 - index) * 5}l${(4 - index) * 6} 129"/>`)}
<path fill="none" stroke="#ffda84" stroke-width="7" d="M-171-41Q-30 20 165-41"/>`
export const gift =
  place(basket, 288, 621, 1.22) +
  place(jug, 643, 584, 1.56) +
  place(restingHand, 477, 704, 1.13) +
  place(grasp, 741, 587, 1.17, -1)
export const pouring =
  tilt(place(jug, 594, 414, 1.22), -113, 594, 414) +
  '<path fill="url(#skin)" d="M637 340L823 256V354L658 414Z"/>' +
  place(grasp, 645, 381, 1.18, -1) +
  `<path fill="#f3a133" d="M537 468Q439 479 421 584L452 571Q447 592 425 599L438 611L411 605L381 614L392 598L366 586L396 589Q427 457 523 452Z"/>
<path fill="none" stroke="#fff2a1" stroke-width="6" d="M519 461Q447 471 415 570M408 580L405 593M397 599L390 603"/>`
export const ignition =
  `<circle cx="389" cy="556" r="385" fill="url(#fire)" stroke="none"/>
<g class="blaze">
<path fill="#f0481f" stroke="#732339" d="M253 666Q125 597 183 422L237 478Q205 342 338 237L327 372Q409 320 442 122Q545 255 493 419L582 325L555 489L628 405Q637 570 530 667Z"/>
<path fill="#ffb328" stroke="none" d="M312 655Q231 608 206 499L286 544Q243 422 309 345L331 477Q405 392 445 216Q496 411 435 490L525 414L505 535L594 480Q553 650 468 662Z"/>
<path fill="#fffcb0" stroke="none" d="M340 673Q283 601 302 502L354 543L416 397L454 568L507 506L487 642Z"/>
</g>` +
  place(tilt(staff, 53, 0, 0), 714, 365, 0.91) +
  place(glint, 380, 617, 1.21)
const stone = `<path fill="url(#wall)" d="M-71 26L-67-18L-36-34L49-31L75-4L66 32L-45 38Z"/><path fill="#ffe4a3" stroke="none" d="M-61-13L-31-28L42-26L-18-18L-60 2Z"/>`
export const altar = repeat(3, (row) =>
  repeat(3, (column) => place(stone, (column - 1) * (141 - row * 9), -row * 64, 1 - row * 0.043)),
)
export const post = `<path fill="#9b4935" d="M-28 0L-37-264L-110-355L-101-386L-29-327L-16-441L13-470L33-316L105-399L113-360L33-242L31 2Z"/>
<path fill="#ffb94e" stroke="none" d="M-18-8L-27-263L-103-368L-8-285L-4-430L9-440L4-12Z"/>
<path stroke="#49203b" stroke-width="9" fill="none" d="M-26-233L29-214M-28-206L26-188M-28-181L28-163"/>`
export const burntOffering =
  altar +
  `<path fill="#422536" d="M-134-158L-108-180L-75-173L-42-194L-14-185L38-197L85-177L110-184L146-154Z"/>
<path fill="#ff7839" stroke="none" d="M-106-170L-53-168L-86-162ZM-48-181L-8-169L-30-168ZM15-173L66-185L28-168ZM68-166L117-170L85-162Z"/>
<path fill="#fff5da" stroke="none" opacity=".7" d="M-60-181C-3-220-110-227-51-283Q-66-254-21-231Q8-202-60-181ZM13-192C95-242-45-264 22-337Q-4-284 73-265Q130-225 13-192Z"/>`
export const ruin =
  repeat(8, (index) =>
    place(tilt(stone, index * 41, 0, 0), 77 + index * 66, 640 + ((index * 39) % 109), 0.65 + index * 0.047),
  ) +
  '<path fill="#793936" d="M432 679L423 539L445 556L457 523L474 551L485 535L489 677Z"/><path fill="#fec172" d="M423 539L451 563L457 523L474 551L485 535L466 578L440 573Z"/>'
export const bull = `<path fill="#874037" d="M-91 46L-140 171H-93L-21 62M66 51L104 169H145L124 11"/>
<path fill="#b45530" d="M-198-65Q-118-140-8-110Q22-164 96-121Q168-114 157-35L129 110L142 175H96L70 60L-56 67L-88 103L-76 177H-122L-141 61L-182-10L-185 116L-213 155Z"/>
<path fill="#ec9543" stroke="none" d="M-178-62Q-107-126-8-97L-71-65L-44-78L-105-20Z"/>
<path fill="#6c3441" d="M61-136L204-140L228-80L203-11Q151 13 123-8L99-84L43-72L17-96L79-111Z"/>
<path fill="#f1b067" d="M127-24Q149-51 191-32L219-22Q225 19 170 16Q124 17 127-24Z"/>
<path fill="#fff2ba" d="M112-114Q1-116 26-221Q50-160 127-151ZM182-152Q258-158 253-212Q286-121 199-115Z"/>
<path fill="#f49545" stroke="none" d="M132-119L182-132L160-85L165-47L148-62Z"/>
<circle cx="117" cy="-84" r="8"/><circle cx="199" cy="-85" r="7"/><path d="M142-16L152-11M195-15L202-21" stroke-width="9"/>`
