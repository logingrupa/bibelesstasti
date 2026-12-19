import { place, tilt } from '../../art/drawing.js'
import { openPalm, raisedFist } from '../../art/hands.js'
import { jade } from './clothes.js'

const knuckles = `<g stroke-width="3">
<path fill="#ed985e" d="M5-22Q-16-26-33-39L-65-43Q-80-41-85-27L-89 16Q-88 38-70 40L-41 41Q-23 39-12 29L5 24"/>
<path fill="#aa473b" stroke="none" d="M-83 8L-62 13L-33 9L-18 17L4 13L4 23L-17 27Q-36 45-73 37Z"/>
<path fill="#ffd197" stroke="none" d="M-34-36Q-12-22 4-20L4-12L-17-16Z"/>
<path fill="#ffb967" d="M-72-34Q-70-48-57-49L-28-42Q-12-36-16-25Q-20-19-34-24L-48-29"/>
<path fill="url(#skin)" d="M-81 19Q-73 11-45 21Q-32 31-45 39L-72 40Q-83 39-81 19Z"/>
<path fill="url(#skin)" d="M-88 1Q-79-6-44 1Q-30 5-35 17Q-39 24-53 23L-79 22Q-92 20-88 1Z"/>
<path fill="url(#skin)" d="M-90-12Q-91-25-77-25L-44-20Q-29-18-32-3Q-34 5-51 4L-80 2Q-91 1-90-12Z"/>
<path fill="url(#skin)" d="M-88-28Q-89-44-73-45L-45-39Q-31-35-36-23Q-38-16-52-18L-79-21Q-87-21-88-28Z"/>
<path fill="#ffe09a" stroke="none" d="M-82-32Q-81-43-64-39L-48-34L-74-35ZM-85-9Q-87-21-72-19L-47-14L-77-14ZM-83 12Q-84 3-72 6L-48 9L-77 10ZM-73 31Q-75 24-67 25L-50 29Z"/>
<path fill="none" stroke="#8c3834" stroke-width="1.8" d="M-60-35L-62-29M-55-12L-55-6M-57 9L-57 15M-56 29L-56 33M-25 12L-11 5M-26 18L-15 13M-24-17L-8-10"/>
</g>`
export function grip(left, top, scale = 1, angle = 0, side = 1) {
  return tilt(place(knuckles, left, top, scale, side), angle, left, top)
}
export function raised(colors, fist = false) {
  const [cloth, shadow, trim, light] = colors
  const hand = fist ? raisedFist : openPalm
  return (
    tilt(place(hand, -241, 2, 0.81), -12, -241, 61) +
    `<path fill="${cloth}" d="M-119 118Q-152 91-181 130L-202 165L-208 51L-273 64Q-283 244-216 263Q-140 269-115 164"/>
 <path fill="${shadow}" stroke="none" d="M-265 89Q-246 201-223 196L-237 158L-202 190L-152 145L-175 187L-132 153Q-157 241-208 255Q-269 248-265 89Z"/>
 <path fill="${light}" stroke="none" d="M-187 157Q-158 92-124 123L-152 122ZM-255 91L-221 83L-217 145L-234 112L-236 145Z"/>
 <path fill="${trim}" d="M-274 64L-207 50L-206 68L-274 82Z"/>
 <path fill="none" stroke="#fff1a7" stroke-width="3" d="M-269 69L-215 58"/>`
  )
}

export const asking = `<path fill="url(#skin)" d="M-145 148L-174 169Q-200 121-223 82L-233 41Q-239 27-248 39L-249 63L-300 17Q-315 11-309 28L-280 59L-324 29Q-338 24-334 41L-293 74L-332 54Q-346 52-340 66L-298 91L-327 85Q-342 84-332 98L-285 113Q-263 117-254 127L-214 226Q-171 288-118 203Z"/>
 <path stroke="none" fill="#aa493c" d="M-247 134L-196 198L-183 184L-179 211L-133 184Q-180 278-210 222ZM-328 94L-282 103L-264 95L-246 110L-255 117L-270 111ZM-235 86Q-267 74-251 59L-240 74Z"/>
 <path fill="#ffdf94" stroke="none" d="M-234 99Q-209 133-193 174L-229 128ZM-295 84L-257 77L-274 88ZM-305 20L-275 50L-296 33Z"/>
 <path fill="none" stroke="#863039" stroke-width="2.2" d="M-249 62Q-253 86-239 91M-278 60L-264 71M-294 75Q-276 86-262 81M-299 91L-282 97M-314 43L-320 49M-288 37L-295 43M-323 61L-328 68M-314 89L-316 97M-243 112L-236 108"/>
  <path fill="${jade[0]}" d="M-99 108Q-146 90-201 166L-133 224L-94 172"/>
 <path fill="${jade[1]}" stroke="none" d="M-105 132L-142 198L-173 167L-136 176Z"/>
 <path fill="none" stroke="${jade[2]}" stroke-width="8" d="M-186 158L-128 210"/>`

const shortSleeve = `<path fill="#14838a" d="M101 99Q175 102 201 189L128 225L90 158"/>
<path fill="#18405a" stroke="none" d="M99 117L157 181L134 145L170 172L181 178L134 204Z"/>
<path stroke="#ffce67" fill="none" stroke-width="7" d="M126 211L193 178"/>
<path fill="#55d5bc" stroke="none" d="M112 108Q154 112 176 155L148 135L149 146Z"/>`

export const handOnChest =
  `<path fill="url(#skin)" d="M183 163C232 271 183 309 122 285L18 221Q-2 218-23 198L-60 168Q-69 158-58 154L-28 169L-65 145Q-75 134-61 132L-17 154L-51 130Q-58 118-46 118L-8 140L-28 122Q-33 109-21 112L20 141L11 118Q15 106 26 118L57 176L119 201L123 176Z"/>
<path fill="#a9453b" stroke="none" d="M-46 173L-11 189L11 190L30 183L23 196L82 217L60 213L141 253L171 249L145 259L189 242Q183 291 135 285L19 217L-11 205Z"/>
<path fill="none" stroke="#873338" stroke-width="2" d="M-29 169L-6 181M-19 154L6 168M-9 140L17 159M19 141L31 157M-35 138L-39 144M-45 150L-49 155M-39 168L-42 173M35 192L50 181"/>
<path fill="#ffda96" stroke="none" d="M-56 138L-42 144L-55 141ZM-44 123L-24 136L-43 128ZM59 184L126 211L119 218Z"/>` +
  shortSleeve

export const threshingArm =
  `<path fill="#ed985e" d="M-41 225L112 230L124 170L185 163Q227 263 181 291Q132 310-45 269"/>
<path fill="#ffd197" stroke="none" d="M-37 229L101 234L79 241L-39 235Z"/>
<path fill="#9c403d" stroke="none" d="M-35 256Q85 273 132 259L110 245L160 254L179 234L173 254L199 230Q204 290 167 291Q89 296-35 267Z"/>` +
  shortSleeve

export const hornArm =
  `<path fill="#ed985e" d="M-95 62L91 159L117 177L126 142L185 156Q214 240 173 272Q138 303 61 227L-116 92"/>
<path fill="#ffd197" stroke="none" d="M-92 67L77 157L42 148L-95 73Z"/>
<path fill="#9e433e" stroke="none" d="M-109 92L-99 81L78 205L89 193L108 230Q156 257 185 219Q186 321 88 245Z"/>` +
  shortSleeve +
  grip(-102, 76, 0.81, 33)
