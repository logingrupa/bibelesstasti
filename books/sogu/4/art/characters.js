import { place, tilt } from '../../art/drawing.js'
import { crown } from '../../art/faces.js'
import { raisedFist, restingHand } from '../../art/hands.js'
import { mantle } from '../../art/figures.js'
import { man } from './men.js'
import { woman } from './robes.js'

const amber = ['#d75029', '#692139', '#ffce58', '#ff9745']
const indigo = ['#514692', '#291d4b', '#73d8cb', '#9673c5']
const blue = ['#126c8d', '#132744', '#69edd8', '#23aec4']
const crimson = ['#98334a', '#381633', '#ffd176', '#ef6241']
const bronze = ['#905035', '#401e35', '#efac51', '#c78049']

const helmet = `<path fill="#46506b" d="M-95-15Q-75-131 43-87Q104-62 87 36L45 81L32-14Z"/>
<path fill="#94d5dc" stroke="none" d="M-81-38Q-48-105 34-82L-16-66L6-65L-44-31Z"/>
<path fill="url(#gold)" d="M-95-34Q-15-46 50-26L74-37L72-21L47-6Q-21-26-96-16ZM-32-37L-10-105L4-97L-15-36Z"/>
<path fill="#dd4632" d="M-18-97Q47-178 147-50L103-62L125-36L70-66Q42-94-18-97Z"/>`
export const deborah = (pose) => woman(amber, 'deborah', pose)
export const jael = (pose) => woman(indigo, 'jael', pose)
export const barak = (expression = '') => mantle(blue) + man('barak', blue, expression)
export const sleepingHead = man('sisera', crimson, 'closed')
export const sisera = ({ expression = '', helmeted = true } = {}) =>
  mantle(crimson) + man('sisera', crimson, expression) + (helmeted ? helmet : '')
export const jabin = (fallen = false) =>
  mantle(bronze) + man('jabin', bronze, fallen ? 'shock' : '') + (fallen ? '' : place(crown, 0, -36, 1.14))

export const offering = `${place(restingHand, 427, 635, 1.28)}
<path fill="url(#silk)" d="M512 588C578 598 648 685 741 654Q789 778 716 816C673 837 546 719 496 679Z"/>
<path fill="#291d4b" stroke="none" d="M539 633Q604 719 725 694L655 714Q708 737 771 708Q726 765 690 763Q718 787 743 776C685 877 545 682 539 633Z"/>
<path fill="#30224f" d="M500 580Q469 620 488 679L524 694Q508 645 538 593Z"/>
<path fill="none" stroke="#73d8cb" stroke-width="6" d="M508 586Q481 629 498 679M526 595Q503 643 514 687"/>
<path fill="none" stroke="#a27bd0" stroke-width="6" d="M555 616Q601 653 675 664M586 653Q649 690 696 677"/>`

export const runner = `<g stroke-width="3">
<g class="cloak">
<path fill="${crimson[0]}" d="M-9 5C42-18 64 19 118-2L98 18L134 14C96 70 48 30 23 48Z"/>
<path fill="${crimson[1]}" stroke="none" d="M17 7Q63 34 111 19Q76 40 56 31L84 41Q44 38 29 44Z"/>
<path fill="none" stroke="${crimson[2]}" d="M19 3Q67 27 103 8M79 40Q105 41 125 20"/>
</g>
<path fill="url(#skin)" d="M-25 78Q-61 78-49 107L-81 144L-67 150L-30 118L-26 99L12 105Q34 140 86 122L85 108L47 109L19 72Z"/>
<path d="M-68 139L-61 151L-91 158Q-98 151-77 141ZM76 107L90 99Q96 108 90 132Q83 135 81 123Z"/>
<path fill="url(#skin)" d="M-23 27L-58 43L-74 21L-83 26Q-71 65-59 65L-16 51Z"/>
${tilt(place(raisedFist, -84, 16, 0.17), -31, -84, 16)}
<path fill="${crimson[0]}" d="M-32 19Q-23-8 9-9Q30-4 22 21L24 53L64 98Q20 118-10 91L-40 105L-56 79L-12 52L-14 40L-33 48L-44 27Z"/>
<path fill="#531c33" stroke="none" d="M-26 12Q-9 24 6 13L16 48Q-12 39-26 12M-6 62Q-18 83-49 81L-39 99L-12 85L-8 71Q11 106 54 100Q14 91 5 61Z"/>
<path fill="url(#gold)" d="M-16 49L24 42L26 52L-12 59Z"/>
<path fill="url(#skin)" d="M6 22Q29 23 43 41L18 60L19 69L30 71Q71 46 64 36L24 5Z"/>
${tilt(place(raisedFist, 15, 71, 0.18), -124, 15, 71)}
<path fill="${crimson[0]}" d="M-3 17Q-5-14 22-4L42 11L26 35Z"/>
<path fill="none" stroke="${crimson[2]}" d="M-26 1Q-9 21 12 4"/>
<circle cx="13" cy="5" r="7" fill="url(#gold)"/>
<path fill="none" stroke="#ffbf64" d="M22 30L36 8M-34 25L-26 38M-36 93L-15 80M26 96L43 98"/>
${place(man('sisera', crimson, 'shock'), -22, -21, 0.28)}
</g>`
