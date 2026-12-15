import { place, repeat } from './scenery.js'
import { openPalm } from './hands.js'
import { head } from './faces.js'

export const robes = {
  ehud: ['#185b84', '#14223f', '#55d6d3', '#277c9c'],
  othniel: ['#9b3429', '#421c30', '#ffb54d', '#db6334'],
  king: ['#79284c', '#331833', '#ffbc47', '#b34f55'],
  shamgar: ['#346656', '#152c36', '#e9ba62', '#678863'],
  attendant: ['#406a78', '#232338', '#ffce84', '#54928a'],
  servant: ['#9c503a', '#472532', '#f5c382', '#c97c46'],
}
const clasp = `<ellipse fill="#25182e" opacity=".58" cx="4" cy="7" rx="33" ry="35" stroke="none"/>
<circle r="32" fill="url(#gold)"/><circle r="24" fill="#502135"/>
<circle r="20" stroke="#fdad50" stroke-dasharray="1 5" fill="none" stroke-width="2.6"/>
<path fill="url(#gold)" d="M-14 3Q-15-6 0-17Q16-9 13 3Q10 14 0 16Q-13 12-14 3Z"/>
<path fill="#fffac4" stroke="none" d="M-10 2Q-10-6 0-13L-4 0Z"/>`

function mantle([cloth, shadow, trim, light]) {
  return `<path fill="${shadow}" d="M-59 46C-82 85-183 88-206 159Q-219 207-241 341L-211 333Q-203 498-295 749L-380 1110H298L225 749Q159 496 194 391L238 411Q221 307 216 199C213 101 151 115 73 55Z"/>
<path fill="${cloth}" stroke="none" d="M-162 123Q-58 52 128 90L179 131 114 319-164 329C-122 270-196 213-162 123Z"/>
<path fill="${shadow}" stroke="none" d="M-164 123Q-148 232 24 198Q-42 224-100 204Q-39 235 12 224Q-106 251-146 203Q-128 259-67 270Q-116 276-142 243L-110 303-163 321ZM-117 303Q45 265 120 148Q99 225-1 264Q66 245 111 209L64 291Z"/>
<path fill="${light}" stroke="none" d="M-151 137Q-89 208 32 181Q-95 221-151 137ZM-116 228Q-58 258 7 228Q-43 269-116 228ZM-146 253Q-134 276-80 285L-121 289Z"/>
<path fill="url(#etched)" stroke="none" d="M-151 180Q-101 232-24 212Q-103 228-149 210ZM-89 289Q36 256 108 184L98 241 6 302Z"/>
<path fill="${cloth}" d="M-76 56Q-104 82-168 99Q-84 183-16 171Q61 152 142 91L91 47Q35 118-76 56Z"/>
<path fill="${shadow}" stroke="none" d="M-146 103C-51 108-64 70-32 89L56 80 82 66Q53 122-37 135Z"/>
<path fill="${trim}" d="M-157 98C-92 133 20 131 113 68L118 82C60 123-59 178-157 98Z"/>
<path fill="none" stroke="${shadow}" stroke-width="2.4" stroke-dasharray="2 6" d="M-99 124Q-14 152 99 86"/>
<path fill="${cloth}" d="M-163 103C-251 123-215 267-277 394Q-244 384-229 421L-186 402Q-179 274-117 171Q-121 131-163 103Z"/>
<path fill="${shadow}" stroke="none" d="M-159 128Q-197 151-207 281Q-194 232-177 215Q-179 255-222 335Q-231 351-254 386Q-232 367-218 386L-189 348Q-176 233-133 162Z"/>
<path fill="${light}" stroke="none" d="M-229 274Q-219 122-169 112Q-208 141-210 203L-187 157Q-218 241-229 274Z"/>
<path fill="${trim}" d="M-211 375C-177 291-172 203-129 148L-119 166Q-164 244-185 391Z"/>
<path fill="${cloth}" d="M116 73Q185 86 208 132C251 218 192 306 264 481Q233 461 189 484L143 511C102 385 114 251 90 207Z"/>
<path fill="${shadow}" stroke="none" d="M128 97C207 132 147 272 220 374Q199 302 209 235Q211 370 247 457L187 439C148 320 178 254 137 185Q154 237 135 335Q145 210 103 166Z"/>
<path fill="${light}" stroke="none" d="M127 83Q211 106 209 204Q198 157 170 135L190 172Q158 112 127 111ZM163 225Q165 370 210 419Q172 396 163 339L155 370Z"/>
<path fill="url(#etched)" stroke="none" d="M209 231Q196 355 242 439Q203 402 193 292ZM-215 222Q-203 173-170 146L-213 285Z"/>
<path fill="${trim}" d="M-65 311Q68 246 100 109L124 114Q85 266-31 317Z"/>
<path d="M-210 161Q-188 107-162 113M-157 98Q-100 149-57 146M-141 218Q-112 267-52 269M141 93Q193 109 205 156M-55 289Q39 243 78 151M132 183Q169 246 143 363" fill="none" stroke="#ffe5ab" stroke-width="2.8"/>
<path stroke="${shadow}" fill="none" stroke-width="3" stroke-dasharray="5 6" d="M-23 298Q64 242 103 148M-193 362Q-164 222-128 162"/>
<path fill="${cloth}" d="M-162 337Q-55 350 109 317Q98 521 176 726L234 1100H-316L-245 748Q-163 537-162 337Z"/>
<path fill="${shadow}" stroke="none" d="M-145 355Q-111 371-160 540Q-110 480-85 377L-93 459Q-51 387-65 355ZM65 338C55 403-31 454-23 601Q-8 502 64 411L63 473Q95 420 87 346Z"/>
<path fill="${light}" stroke="none" d="M-64 506Q-29 456-32 358L-10 358Q-9 420-64 506ZM-154 454L-157 365-141 361Z"/>
<path fill="#372334" d="M-176 300Q-27 323 117 281L117 337Q-31 383-176 351Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="5" d="M-167 310Q-30 332 108 293M-166 343Q-26 369 108 329"/>
<path stroke="#b86948" stroke-dasharray="3 7" stroke-width="2.3" fill="none" d="M-168 316Q-30 340 112 300M-165 335Q-30 361 110 321"/>
<path fill="url(#gold)" d="M-77 331-37 295 1 330-34 365Z"/>
<path fill="${shadow}" d="M-60 331-37 310-15 330-35 351Z"/>
${place(clasp, 97, 127)}`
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
export function crowd(count, left, top, scale = 1) {
  return repeat(count, (index) =>
    place(
      `<path fill="#301a2e" d="M-28 44L-22 21Q-31 41-36 32L-30-10Q-29-19-12-24L-16-43Q-3-69 14-50L11-26Q27-21 27-9L31 28Q31 39 22 28L19 19 28 43 15 41 22 80 7 80 0 42-13 80-24 78-14 40Z"/>
<path fill="${index % 2 ? '#b54633' : '#755169'}" stroke="none" d="M-30-4Q-27-23-12-21Q0-8 16-17Q-1-2-22-9L-32 19ZM-16 17L16 12Q18 29 24 37Q8 33 4 22Q1 37-19 38Z"/>
<path fill="#ed9551" stroke-width="2" d="M-20-43Q-13-69 7-59L17-50Q16-33 38-25Q9-26 5-44Q-9-53-20-43Z"/>
<path fill="#a75236" stroke="none" d="M-16-42L-5-46-10-41-8-35-20-35ZM-30 4L-25 1-32 28ZM20 2Q29 2 28 25Z"/>
<path fill="none" stroke="#ffca77" stroke-width="2" d="M-18-51Q-10-63 2-60M-24-11Q-17-20-8-16M-17 10Q-4 13 14 6M-18 45L-22 64M-17-39L-14-40M-7-31L1-36"/>`,
      left + index * scale * 53,
      top + Math.sin(index * 7) * 17,
      scale * (1 + (index % 3) * 0.15),
    ),
  )
}

export function walker(cloth, arm) {
  return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83L11 84Q6 106-11 124L-9 152-33 150-29 142-24 139Q-38 119-19 83ZM6 92L23 84Q25 108 39 127L60 136 59 150 34 146Z"/>
<path d="M-11 137L-9 151Q-33 156-47 153Q-45 145-24 141ZM38 132Q45 125 59 136L66 149Q63 159 36 144Z"/>
<path fill="${cloth}" d="M-30 43C-42 12-27 4-6-10Q37-8 33 23L25 44Q30 76 48 98Q31 111 2 99Q-29 115-51 108Q-40 92-30 43Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-31 13Q-18 25 14 26L-8 30Q17 36 30 18L15 41-24 45Q-17 33-31 13ZM-25 51Q-23 71-44 105Q-16 94-8 60L-10 95Q8 79 5 54Q19 89 39 98L21 48Z"/>
<path fill="#e2a247" d="M-29 43Q0 45 25 37L26 46Q-12 55-29 52Z"/>
<path fill="none" stroke="#ffd28a" stroke-width="1.6" d="M-31 16Q-13 28 13 14M-45 104Q-22 107 1 94Q29 104 42 95M-20 56Q-21 73-36 90M-26 111L-26 123M19 110L35 132M-31 144L-25 151M43 136L51 146"/>
<path fill="#e68d53" d="M-14-19 7-17 11-2-9 11-23 4Z"/>
${place(head('servant', ['#dc9853', '#70323a', '#ffe8a6', '#f6bd6d']), -6, -28, 0.24)}
<path fill="url(#skin)" d="${arm}"/><path fill="${cloth}" d="M-2 4Q19-8 24 11L27 24Q16 32-1 29Q-9 15-2 4Z"/><path fill="none" stroke="#f8ac63" stroke-width="2" d="M2 24Q18 24 24 19M-3 12Q3 3 12 4M-21 121-10 119M-21 127-9 127M35 134 45 131"/>
</g>`
}
export const oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<path fill="#652e35" stroke="none" d="M-71 4-36 33-38 7-19 44-51 62ZM69-11 55 10 42 17 20 43 51 59Z"/>
<path stroke="#f7bf77" stroke-width="3" d="M-69-27-49-33-23-20M21-28 47-37 67-28M-52 28-45 44M33 25 47 43M-4-44-11-21M3-38 7-17" fill="none"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`
