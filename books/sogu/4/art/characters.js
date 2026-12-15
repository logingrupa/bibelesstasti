import { place, tilt, repeat } from '../../art/drawing.js'
import { crown, head } from '../../art/faces.js'
import { mantle } from '../../art/figures.js'
import { openPalm } from '../../art/hands.js'

const amber = ['#d75029', '#692139', '#ffce58', '#ff9745']
const indigo = ['#514692', '#291d4b', '#73d8cb', '#9673c5']
const blue = ['#126c8d', '#132744', '#69edd8', '#23aec4']
const crimson = ['#98334a', '#381633', '#ffd176', '#ef6241']
const bronze = ['#905035', '#401e35', '#efac51', '#c78049']

function veil([cloth, shadow, trim, light], fringe) {
  return `<path fill="${shadow}" d="M-94 4C-117-148 107-155 108-8Q107 102 172 215L98 184L126 245L-119 128Q-89 46-94 4Z"/>
<path fill="url(#skin)" d="M-41 37L-44 97Q36 139 71 82L37 70L42 9Z"/>
<path fill="#943443" stroke="none" d="M-41 43L-43 92Q-10 91 32 35Z"/>
<path fill="url(#skin)" d="M-73-47Q-91-12-72 34L-74 52Q-58 91-37 84L8 68Q22 61 39 29Q68 23 64-7Q59-22 41-9L33-57Z"/>
<path fill="#ffe4a3" stroke="none" d="M-71-25L-31-32L-48 21L-51-7L-71-14ZM-40 24L-16 17L11 19L-29 34L-49 32ZM-55 70L-34 70L-48 80Z"/>
<path fill="#ac4240" stroke="none" d="M-31 45Q6 35 17 10L32 10L5 60L-33 79L-12 57ZM-71 36L-58 43L-71 44Z"/>
<path fill="#fff3ca" stroke-width="2.6" d="M-37 4Q-16-12 3 2Q-8 20-30 12ZM-74 3Q-69-5-57 4L-61 12Q-75 13-74 3Z"/>
<path d="M-40 4Q-12-15 11-2L3 5Q-11-7-40 4ZM-39-10Q-18-28 9-14Q-9-17-35-6ZM-78-11Q-69-20-56-8Z" stroke-width="2"/>
<ellipse cx="-24" cy="5" rx="6" ry="7"/><ellipse cx="-69" cy="6" rx="3" ry="5"/>
<path stroke="white" stroke-width="4" d="M-22 2h1M-68 4h.3"/>
<path fill="none" stroke-width="2.6" d="M-50 3L-60 31L-50 35L-45 33M-35 16Q-23 23-10 16M43 7Q56-11 53 7L45 16"/>
<path fill="#b33337" stroke-width="2.4" d="M-60 51L-51 47L-45 49L-39 46L-23 51Q-43 64-60 51Z"/>
<path stroke-width="1.8" d="M-60 51L-27 51M-76-41Q-63-25-3-50Q1-22 34 8L44-19L63-26L41-73L-64-78Z"/>
<path fill="${cloth}" d="M-97-11C-101-130 47-150 96-59Q115-16 102 16Q98 99 180 189Q100 163 79 120L97 168Q9 115 30 55Q68-15 1-56Q-81-33-97-11Z"/>
<path fill="${light}" stroke="none" d="M-79-56Q-13-145 74-70Q21-95-15-84L14-77Q-34-78-79-56ZM68-31Q97 48 69 84L56 52L63 94Q36 62 68-31Z"/>
<path fill="${shadow}" stroke="none" d="M77-47Q106-1 75 82L90 60L78 91Q98 146 149 170Q78 101 97-12Z"/>
<path fill="${trim}" d="M-98-28Q-33-79 9-64Q59-37 48 31L39 49Q53-10 3-49Q-56-35-97-10Z"/>
<path fill="none" stroke="#fff1a7" stroke-width="2" d="M-76-68Q-31-112 36-92M-86-27Q-36-57-2-55M55-34Q79 0 56 56M85 113Q99 139 128 153"/>
<path fill="url(#gold)" d="M35 17L49 39L37 60L25 40Z"/><circle fill="${trim}" cx="37" cy="39" r="6" stroke-width="2"/>
${fringe}
<path fill="${cloth}" d="M-93 73Q-59 132 64 72L103 122Q4 204-126 123Z"/>
<path fill="${shadow}" stroke="none" d="M-95 95Q-63 121 18 105L-26 126Q25 124 72 92Q-8 178-95 95Z"/>
<path fill="none" stroke="${trim}" stroke-width="7" d="M-115 119Q-22 186 91 119"/>`
}
const diadem = repeat(6, (index) =>
  place('<circle fill="url(#gold)" r="6" stroke-width="2"/>', -80 + index * 14, -15 - index * 4),
)
const braid = repeat(6, (index) =>
  place('<path fill="#502137" d="M0 0Q-14 3-4 18L4 24Q22 9 0 0Z"/>', 59 + index * 4, 55 + index * 16),
)
const helmet = `<path fill="#46506b" d="M-95-15Q-75-131 43-87Q104-62 87 36L45 81L32-14Z"/>
<path fill="#94d5dc" stroke="none" d="M-81-38Q-48-105 34-82L-16-66L6-65L-44-31Z"/>
<path fill="url(#gold)" d="M-95-34Q-15-46 50-26L74-37L72-21L47-6Q-21-26-96-16ZM-32-37L-10-105L4-97L-15-36Z"/>
<path fill="#dd4632" d="M-18-97Q47-178 147-50L103-62L125-36L70-66Q42-94-18-97Z"/>`
function gesture([cloth, shadow, trim]) {
  return `<path fill="${cloth}" d="M-122 115Q-156 74-205 174L-246 88L-328 127Q-302 316-211 284Q-136 260-122 115Z"/>
<path fill="${shadow}" stroke="none" d="M-308 160Q-251 249-185 204L-212 236L-157 199Q-230 369-308 160Z"/>
${tilt(place(openPalm, -303, 46, 0.82), -22, -303, 46)}
<path fill="${trim}" d="M-337 116L-243 76L-232 104L-325 144Z"/>`
}
function woman(colors, detail, raised) {
  return mantle(colors) + veil(colors, detail) + (raised ? gesture(colors) : '')
}
export const deborah = (raised = false) => woman(amber, diadem, raised)
export const jael = (raised = false) => woman(indigo, braid, raised)
export const barak = (expression = '') => mantle(blue) + head('barak', blue, expression)
export const sleepingHead = head('sisera', crimson, 'closed')
export const sisera = (expression = '') =>
  mantle(crimson) + head('sisera', crimson, expression) + (expression ? '' : helmet)
export const jabin = (fallen = false) =>
  mantle(bronze) + head('jabin', bronze) + (fallen ? '' : place(crown, 0, -36, 1.14))
