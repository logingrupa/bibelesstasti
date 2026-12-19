import { place, tilt } from '../../art/drawing.js'
import { head } from '../../art/faces.js'
import { mantle, walker } from '../../art/figures.js'
import { woman } from '../../4/art/robes.js'
import { grasp, openPalm, restingHand, raisedFist } from '../../art/hands.js'

const amber = ['#d48636', '#663442', '#ffda7c', '#ffc755']
const slate = ['#486283', '#302345', '#ffd68a', '#8497bd']
const green = ['#517c64', '#193646', '#f4bd69', '#8fc774']
export const mother = woman(green, 'villager', { mood: 'solemn', angle: -12 })
export const plea = woman(green, 'villager', { raised: true, angle: 8 })
export const sower = walker('#b7542a', 'M11 17L-34 40L-72 34L-83 25L-81 34L-96 30Q-98 42-77 45L-36 60L23 34Z')
export const messenger =
  walker('#992c3b', 'M-2 17L-42 45L-58 24L-70 31L-47 62L18 33Z') +
  tilt(place(raisedFist, -68, 18, 0.17), -31, -68, 18)
const jade = ['#13737b', '#193452', '#f8bd52', '#46cabb']
const linen = ['#fff0c1', '#ac674b', '#f2b34e', '#fffdea']
const red = ['#bb4430', '#5b2338', '#ffca62', '#ff8035']
const plum = ['#735087', '#371f49', '#ffcf80', '#bd86a1']

const curls = `<path fill="#29182c" d="M-78-7Q-111-21-88-54Q-99-90-58-93Q-46-126-17-111Q10-146 36-114Q86-119 80-87Q114-74 98-47Q122-14 91 5Q112 36 83 48L90 73Q62 71 60 41Q88 32 78 7Q76-2 60 7L48 25L29-22Q-4-40-72-19L-65-5Z"/>
<path fill="#713345" stroke="none" d="M-88-50Q-81-91-46-79L-70-61Q-41-75-26-63L-68-42ZM-48-95Q-25-115-12-90Q-5-128 36-103L10-99L23-84L-15-78L-11-89ZM38-105Q82-101 70-76L61-89L45-78ZM78-72Q106-71 88-38L85-52L65-56Z"/>
<path fill="none" stroke="#ec8b48" stroke-width="3" d="M-83-60Q-78-87-53-84M-47-94Q-33-112-18-101M-7-108Q11-126 30-110M48-107Q71-107 74-88M85-76L94-62"/>
<path fill="#b13d24" d="M-87-44Q-9-79 90-43L84-11Q19-42-87-17Z"/>
<path fill="url(#gold)" d="M-89-39Q-12-74 90-37L86-19Q19-50-86-22Z"/>
<path fill="#29182c" d="M-60-36Q-59-62-30-63Q-45-46-45-22L-51-28L-62-14ZM24-62Q59-58 66-15L49 1L41-32L26-15Q36-46 6-48Z"/>`
const speaking =
  '<path fill="#532034" d="M-60 58Q-39 49-20 58Q-25 79-49 74Z"/><path fill="#fff1cd" stroke="none" d="M-56 58L-24 57L-31 63L-51 63Z"/>'
const worried =
  '<path fill="#381e31" stroke-width="2" d="M-73 1Q-61 0-51-10L-49-2Q-53 6-73 4ZM-43-10Q-27 0 9-5Q-11 5-39-2Z"/><path d="M-56 64Q-40 54-22 64" fill="none"/>'
const workShirt = `<path fill="#143346" d="M-56 40L-64 92L-167 133Q-212 175-233 315L-173 336L-212 742H236L179 313L233 285Q210 147 165 118L63 82L58 29Z"/>
<path fill="url(#skin)" d="M-48 54L-51 102L-24 173L75 94L52 33Z"/>
<path fill="#14838a" d="M-57 90L-27 166L74 79L168 121Q201 151 219 265L143 288L132 211L151 385L-147 407L-157 231L-168 313L-223 289Q-205 158-159 132Z"/>
<path fill="#18405a" stroke="none" d="M-159 136Q-166 222-62 275L-120 251L-87 291L-149 265ZM149 137Q109 267-13 286L31 294L-123 349L-64 348L-135 390L146 364L125 252L69 283L125 212L110 214ZM-214 265L-176 214L-182 284ZM146 260L172 177L168 215L209 248Z"/>
<path fill="#55d5bc" stroke="none" d="M-208 234Q-193 129-75 111L-149 151L-137 146L-175 183L-173 165ZM-116 151L-42 224L-30 211L-39 242ZM26 168L113 106L85 145L93 143L-7 214Z"/>
<path fill="#f3a332" d="M-64 87L-28 160L69 73L89 86L-34 195L-85 98Z"/>
<path fill="#752b36" d="M-155 323Q-34 351 151 294L155 343Q-12 403-162 369Z"/>
<path fill="none" stroke="#ffdb75" stroke-width="4" d="M-153 336Q-30 364 149 305M-157 359Q-34 387 152 331M-219 282L-174 299M148 273L214 253M-76 100L-33 181L77 83"/>`

function lifted([cloth, shadow, trim], hand) {
  return (
    place(hand, -213, -24, 0.81) +
    `<path fill="${cloth}" d="M-244 25L-180 17L-166 121Q-138 108-118 146Q-90 214-164 227Q-249 229-244 25Z"/>
 <path fill="${shadow}" stroke="none" d="M-232 65L-202 137L-216 81L-187 144L-152 135L-190 165L-136 157L-188 193L-128 187Q-212 277-232 65Z"/>
 <path stroke="${trim}" fill="none" stroke-width="8" d="M-237 39L-186 33"/>`
  )
}
const arm = `<path fill="url(#skin)" d="M194 238Q237 296 176 311Q75 335-45 291L-25 228L113 234L131 192Z"/>
<path fill="#934243" stroke="none" d="M-32 281L94 288L80 274Q176 294 206 249Q257 352-32 281Z"/>`
export function gideon(mood = '', angle = 0, gesture = '') {
  const face =
    head('attendant', jade, mood) +
    curls +
    (mood === 'speaking' ? speaking : mood === 'worried' ? worried : '')
  let hands = ''
  if (gesture === 'ask') hands = lifted(jade, openPalm)
  if (gesture === 'heart') hands = tilt(arm + place(restingHand, -42, 262, 0.84), 26, 138, 246)
  return workShirt + tilt(face, angle, 0, 66) + hands
}
export const staff =
  '<path fill="#975039" d="M-9-360Q-21-382 9-369L12 460H-7Z"/><path stroke="#ffcb76" d="M-3-356L0 404"/>'
export const departing = tilt(gideon('', -6), -10, 0, 0)
export const visitor =
  mantle(linen) + head('attendant', linen) + place(staff, -143, 131) + place(grasp, -143, 181, 0.76, -1)
export const prophet = mantle(plum) + head('servant', plum) + speaking + lifted(plum, openPalm)
export const father = mantle(red) + head('othniel', red)
export const defence = father + lifted(red, openPalm)
export const villager = mantle(amber) + head('servant', amber, 'closed')
export const witness = mantle(slate) + head('servant', slate) + speaking
export const protest = mantle(slate) + head('servant', slate, 'shock') + lifted(slate, raisedFist)
export const labour = arm + tilt(place(staff, -83, 257, 0.6), 62, -83, 257) + place(grasp, -73, 255, 0.82)
const horn = `<path fill="url(#gold)" d="M-40 52Q-157 94-229-15Q-248-45-256-104L-364-46Q-301 145-47 68Z"/>
<path fill="#ab5033" stroke="none" d="M-52 66Q-274 144-352-41L-306-51Q-244 92-52 66Z"/>
<path fill="#442438" d="M-367-45Q-403-88-315-114Q-268-128-255-103Q-249-68-367-45Z"/>
<path fill="none" stroke="#ffdd84" stroke-width="6" d="M-327-27L-262-60M-314-9L-255-46M-302 9L-243-31M-279 29L-235-16M-245 45L-217 7"/>`
export const caller = tilt(
  gideon('closed') +
    horn +
    '<path fill="url(#skin)" d="M167 199Q124 331 30 242L-160 82L-129 43L68 177L121 153Z"/><path fill="#96413c" stroke="none" d="M-148 79L71 216L138 212Q102 281 46 248Z"/>' +
    place(grasp, -143, 60, 0.75, -1),
  10,
  0,
  0,
)
