import { place, tilt } from '../../art/drawing.js'
import { grip } from '../../6/art/arms.js'
import { robe } from '../../6/art/clothes.js'
import { gideon, horn } from '../../6/art/people.js'
import { portrait } from '../../6/art/portraits.js'

const indigo = ['#414780', '#201c40', '#f3ac54', '#819ada']
const ochre = ['#de863b', '#74313b', '#ffe39b', '#ffca6e']
const claret = ['#ae3541', '#51233f', '#ffc266', '#f88253']
export const purah = robe(indigo) + portrait('visitor', indigo, 'worried')
export const dreamer = robe(ochre) + portrait('villager', ochre, 'speaking')
export const companion = robe(claret) + portrait('father', claret, 'speaking')

export const flame = `<circle cy="-69" r="152" stroke="none" fill="url(#fire)"/>
<g class="torch-flame">
<path fill="#f9531d" stroke="#812834" d="M-19 6Q-75-40-45-104L-33-69C-8-120-37-151-12-196Q-12-151 29-112L36-146Q83-58 17 6Z"/>
<path fill="#ffb932" stroke="none" d="M-15 2Q-53-34-31-66L-22-47Q5-86-8-139Q32-101 25-64L42-91Q55-36 11 2Z"/>
<path fill="#fff9af" stroke="none" d="M-10 3Q-29-21-9-53L-5-36L12-82Q36-27 8 3Z"/>
<path fill="#ffdf53" stroke="none" d="M-54-132L-66-162L-50-148ZM27-166L39-195L41-178ZM63-96L79-122L72-97Z"/></g>`

const torch = `<path fill="#854337" d="M-10-12H12L10 310L-8 314Z"/>
<path stroke="#ffbb57" d="M-4 4L-3 297"/>
${flame}
<path fill="#623145" d="M-30-9L31-9L16 47L-13 51Z"/>
<path stroke="#f59d43" fill="none" stroke-width="7" d="M-23 3L26-2M-18 17L22 11M-15 31L19 25M-12 44L15 39"/>`

const torchArm =
  `<path fill="url(#skin)" d="M115 154L171 142L214 170L238 59L288 63L281 202Q270 298 189 258L130 210Z"/>
<path fill="#a33b37" stroke="none" d="M133 186L191 215L216 227L233 216L224 242Q272 223 280 133L276 214Q246 289 178 246Z"/>
<path fill="#ffe395" stroke="none" d="M219 166L242 79L255 82L234 166L226 194Z"/>
<path fill="#14838a" d="M108 101Q162 90 207 159L154 224L98 173"/>
<path fill="#18405a" stroke="none" d="M113 125L163 184L167 165L185 170L152 207L110 172Z"/>
<path stroke="#ffca55" stroke-width="8" d="M148 213L197 153"/>` +
  place(torch, 277, -103) +
  grip(247, 66, 0.84, -21, -1) +
  '<path fill="#ef9859" stroke="none" d="M240 59L264 76L240 90Z"/><path fill="none" stroke="#321d30" d="M238 59L241 67"/>'

const blowingArm = `<path fill="#e58851" d="M-122 169L-171 147L-206 211L-168 235Z"/>
<path fill="#14838a" d="M-106 102Q-183 84-219 175L-162 219L-104 159"/>
<path stroke="#ffca55" stroke-width="8" d="M-213 167L-159 206"/>
<path fill="url(#skin)" d="M-182 86L-136 85L-143 210Q-147 270-186 271Q-229 267-216 201Z"/>
<path fill="#a94638" stroke="none" d="M-208 229Q-159 259-142 138L-146 217Q-155 285-196 263Z"/>
<path fill="#ffdc8d" stroke="none" d="M-209 212L-174 114L-167 115L-191 206L-200 195Z"/>`
export const signal = gideon('closed', 0, 'signal') + blowingArm + horn + grip(-159, 107, 0.91, 99) + torchArm

const hand = `<path fill="url(#skin)" d="M-193 221Q-226 223-209 171L-156 76L-164 44Q-166 31-156 37L-143 52L-83 55Q-69 57-79 67L-94 70L-76 70Q-64 74-75 81L-95 85L-83 86Q-72 92-86 98L-102 99Q-91 106-111 111L-129 116L-153 226Z"/>
<path stroke="none" fill="#a94335" d="M-198 201L-139 101L-105 102L-132 113L-155 222L-183 217Z"/>
<path stroke="#823139" stroke-width="2.5" fill="none" d="M-94 70L-125 71M-95 85L-127 85M-102 99L-132 98M-150 56L-144 72"/>
<path fill="#69dcec" stroke="#225177" stroke-width="2" d="M-151 54Q-127 36-79 51L-79 58Q-107 63-132 57L-136 78L-141 57Z"/>
<path fill="#bcffff" stroke="#256083" d="M-139 94Q-125 119-141 119Q-154 117-139 94ZM-175 86Q-161 110-175 111Q-186 108-175 86Z"/>
<path fill="#de863b" d="M-117 105Q-158 92-179 128L-206 167L-222 219Q-213 270-153 245L-99 157"/>
<path fill="#74313b" stroke="none" d="M-121 139L-177 215L-171 190L-209 212Q-215 259-158 240Z"/>
<path stroke="#ffe39b" stroke-width="8" d="M-208 172L-150 207"/>`
export const drinking =
  robe(ochre, true) + tilt(portrait('visitor', ochre, 'closed'), -28, 0, 66) + place(hand, 27, 24)
export const kneeling =
  `<ellipse cx="9" cy="193" rx="237" ry="19" fill="#34183277" stroke="none"/>
<path fill="#a34e3a" d="M37 145L178 155L205 133L219 144L193 190L32 190Z"/>
<path fill="#351c36" d="M184 164L202 126Q223 109 222 152L201 191L169 187Z"/>
<path fill="#963842" d="M-145 33Q-125-30-70-33L80-8Q143-1 135 83L155 176L-36 192Q-113 170-39 97L-113 79Z"/>
<path fill="#502442" stroke="none" d="M-122 61L-19 73L-38 55L59 69L4 31L93 59L71 85L97 143L47 109L58 140L-29 120L27 151L-40 144L-61 174L124 169L93 73L48 7L-112 14Z"/>
<path fill="#fa8a4c" stroke="none" d="M-106-22L-73-29L53-7L-67-11L-6 10ZM-54 132L-21 101L28 126L-20 114Z"/>
<path fill="url(#gold)" d="M19-17L47-13L26 82L1 90Z"/>
<path fill="url(#skin)" d="M-110 48L-74 55L-113 164L-101 179L-109 184L-130 178L-152 188L-191 189Q-201 181-187 176L-151 158Z"/>
<path fill="none" stroke="#883537" d="M-184 180L-159 173M-171 186L-148 177"/>
<path fill="#be3f33" d="M-64 8Q-113-20-132 83L-75 102L-48 38"/>
<path fill="none" stroke="#ffcc5e" stroke-width="8" d="M-123 74L-76 90"/>` +
  tilt(place(portrait('villager', claret, 'closed'), -152, 41, 0.63), -46, -152, 41)

export const watchman =
  `<path fill="#27203c" d="M-18 134L-16 7L-48 15L-73-16L-69-70L-54-68L-48-25L-20-23L-14-36Q-33-66-6-78Q25-83 17-44L12-34L34-27L48 6L68-14L80-6L53 29L25 13L39 81L21 80L22 134H9L-1 78L-6 134Z"/>
<path fill="#a34442" d="M-25-24L-7-31L24-26L27 33L-21 29Z"/>
<path fill="#ed9849" stroke="none" d="M-24-21L-9-28L-14 8ZM-17 18L25 20L27 27L-18 26ZM-16-67Q-5-86 14-67Z"/>
<path fill="#9d593c" d="M-71-134H-60V-44H-71Z"/>
<path fill="#ee9658" d="M-74-72L-59-75L-54-58L-73-53Z"/>` +
  place(flame, -66, -132, 0.41) +
  tilt(place(horn, 66, -12, 0.22, -1), -44, 66, -12) +
  grip(69, -6, 0.22, -41, -1)
