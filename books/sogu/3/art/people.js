import { clasp, mantle } from '../../art/figures.js'
import { place, repeat } from '../../art/drawing.js'
import { openPalm } from '../../art/hands.js'
import { head } from '../../art/faces.js'

export const robes = {
  ehud: ['#185b84', '#14223f', '#55d6d3', '#277c9c'],
  othniel: ['#9b3429', '#421c30', '#ffb54d', '#db6334'],
  king: ['#79284c', '#331833', '#ffbc47', '#b34f55'],
  shamgar: ['#346656', '#152c36', '#e9ba62', '#678863'],
  attendant: ['#406a78', '#232338', '#ffce84', '#54928a'],
  servant: ['#9c503a', '#472532', '#f5c382', '#c97c46'],
}
const royalRobe = `<path fill="#79284c" d="M-107 149C-202 201-242 327-157 410Q-176 481-203 654L199 663Q162 422 165 351L138 185Q39 220-107 149Z"/>
<path fill="#ae4c53" stroke="none" d="M-186 289Q-175 228-95 183Q-26 222 49 200C-29 293-133 300-172 334Q-169 270-100 238Q-156 247-186 289Z"/>
<path fill="#421938" stroke="none" d="M-164 379Q3 386 89 292L59 317Q107 271 112 231L165 353Q103 434 86 531L66 415Q60 494 27 551L27 412Q-24 496-68 489L-29 409-117 436-66 396Z"/>
<path fill="url(#etched)" stroke="none" d="M-145 367Q5 355 101 255L121 281Q70 389-105 390Z"/>
<path fill="#541534" stroke="none" d="M-129 174Q10 287 127 187Q36 285-88 227Q-11 274 74 250Q-39 310-141 202Z"/>
<path fill="none" stroke="#eb855e" stroke-width="3" d="M-174 263Q-154 207-117 198M-99 178Q-20 224 66 211M-74 244Q-18 280 26 268"/>
<path fill="#461932" d="M-178 343Q-20 394 140 298L144 337Q-29 429-171 375Z"/>
<path stroke="url(#gold)" fill="none" stroke-width="5" d="M-177 347Q-20 398 140 303M-171 371Q-29 425 144 332"/>
${place(clasp, -78, 371, 0.85)}`
export function portrait(person, expression = '', turn = 1) {
  const colors = robes[person]
  const robe = mantle(colors)
  const body = person === 'king' ? place(robe + royalRobe, 0, 0, 1.23, 1.06) : robe
  return body + place(head(person, colors, expression), 0, 0, 1, turn)
}
export function figure(person, left, top, scale, flip = 1, pose = '') {
  return place(portrait(person) + pose, left, top, scale, flip)
}
export const sword = `<path fill="#702b3c" d="M-13 64V-66H13V64Z"/>
<circle cy="67" r="19" fill="url(#gold)"/>
<path fill="#fffdf4" d="M-29-73-24-291 0-367 24-291 29-73Z"/>
<path fill="#83d6ea" stroke="none" d="M0-340 17-286 22-79 0-78Z"/>
<path fill="#fff" stroke="none" d="M-16-94 15-172 14-216-17-138Z"/>
<path fill="url(#gold)" d="M-74-53-66-80-24-76 0-91 24-76 65-80 74-53 22-57 0-43-22-57Z"/>
<path fill="#2589ac" d="M-11-67 0-79 11-67 0-55Z"/>`
export const greeting = `<path fill="#185b84" d="M101 107C153 79 183 120 195 157L232 256Q207 364 148 311C111 279 119 189 101 107Z"/>
<path fill="#132443" stroke="none" d="M112 124Q152 144 153 212L168 170Q154 252 192 306C142 305 114 218 112 124Z"/>
<path fill="#349db3" stroke="none" d="M117 112Q155 96 177 144L150 129Q164 143 163 161Z"/>
<path fill="url(#skin)" d="M169 156Q166 191 152 232C128 309 210 348 238 285C258 239 231 194 230 150Z"/>
<path fill="#8d3035" stroke="none" d="M223 207Q223 274 184 295L205 294 181 304Q246 319 243 242Z"/>
<path fill="#ffca7b" stroke="none" d="M166 213L190 213Q160 256 169 282Q146 266 166 213Z"/>
${place(openPalm, 202, 81)}
<path fill="#163655" d="M168 151Q200 164 235 146Q237 175 247 208Q200 230 150 211Z"/>
<path fill="#367a94" stroke="none" d="M171 165Q192 174 214 169L184 180 201 189 166 194Z"/>
<path fill="url(#gold)" d="M164 146Q201 160 238 143L240 155Q195 172 162 157ZM151 199Q198 219 246 196L249 209Q195 232 147 212Z"/>
<path fill="none" stroke="#fdd378" stroke-width="2.3" d="M171 168Q196 180 230 166M164 194Q194 206 235 192M183 184L195 175 206 185 193 195Z"/>
<path fill="none" stroke="#743036" stroke-width="2.1" d="M162 286Q168 296 179 296M161 275L165 282M223 268L232 245M229 271L236 254"/>`
export const wind = `<path fill="#148cb6" d="M-61-63C-219-165-209 63-442-14L-388 52-478 83C-191 160-204-23-61-23Z"/>
<path fill="#4aebdb" stroke="none" d="M-400 12Q-279 55-221-6T-118-72C-213-62-233 108-400 12Z"/>`

export function ehud(pose = '') {
  return (pose ? wind : '') + portrait('ehud', 'forward') + pose
}
export const oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<path fill="#652e35" stroke="none" d="M-71 4-36 33-38 7-19 44-51 62ZM69-11 55 10 42 17 20 43 51 59Z"/>
<path stroke="#f7bf77" stroke-width="3" d="M-69-27-49-33-23-20M21-28 47-37 67-28M-52 28-45 44M33 25 47 43M-4-44-11-21M3-38 7-17" fill="none"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`
