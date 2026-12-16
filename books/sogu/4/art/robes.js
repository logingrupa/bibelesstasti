import { place, tilt, repeat } from '../../art/drawing.js'
import { openPalm } from '../../art/hands.js'
import { portrait } from './portraits.js'

function dress([cloth, shadow, trim, light], raised) {
  return `<defs><linearGradient id="silk" x1="0" x2=".95" y2=".38"><stop stop-color="${light}"/><stop offset=".42" stop-color="${cloth}"/><stop offset="1" stop-color="${shadow}"/></linearGradient></defs>
<path fill="url(#silk)" d="M-54 74C-78 102-135 110-147 149Q-154 171-156 207Q-164 224-151 270L-175 486L-120 443L-191 790H163L105 451L183 477C168 359 208 171 135 130Q76 105 48 73Z"/>
<path fill="${shadow}" stroke="none" d="M-96 142Q-157 197-119 251Q-102 292-122 360L-99 348L-120 476L90 462Q44 326 90 225Q71 186 78 163Z"/>
<path fill="url(#silk)" stroke-width="2.8" d="M-77 108C-74 159-152 195-119 242C-102 263-97 293-106 329Q-167 445-198 800H175Q142 440 85 338C65 292 88 223 104 178L61 108Z"/>
<path fill="${light}" stroke="none" opacity=".8" d="M-96 165Q-154 229-100 244Q-133 219-96 165M-100 246Q-60 270 19 222Q-51 280-100 246M-106 368L-76 347Q-108 393-130 475Z"/>
<path fill="${shadow}" stroke="none" d="M-117 232Q-94 276 35 207Q-19 267-97 260Q-71 282 27 241Q-65 290-88 279L-61 313L-95 304Q-97 267-117 232M-69 312Q46 269 84 186L74 314L45 311L58 266Q17 305-69 312M-52 340Q-46 416-97 509Q-76 441-83 392ZM7 345Q35 358 76 471Q56 385 70 375Z"/>
<path fill="${shadow}" d="M-105 306Q-28 330 79 298L88 328Q-17 357-109 334Z"/>
<path stroke="${trim}" stroke-width="3" fill="none" d="M-104 313Q-24 338 80 305M-106 328Q-28 352 84 322"/>
<path stroke="${trim}" stroke-dasharray="2 7" stroke-width="3" fill="none" d="M-104 320Q-26 345 81 313"/>
${raised ? `<g class="gesture">${sleeve(cloth, shadow, trim)}</g>` : ''}
<path fill="url(#silk)" d="M111 126C166 132 170 187 167 237Q170 345 203 451L99 487Q81 303 73 254Q63 190 111 126Z"/>
<path fill="${shadow}" stroke="none" d="M135 148C180 214 126 316 184 421Q156 396 138 335L147 421Q107 341 131 212L107 256Q141 173 135 148Z"/>
<path fill="none" stroke="${light}" stroke-width="5" d="M89 220Q92 162 122 149M97 268Q81 222 108 189M101 286Q142 255 148 222"/>`
}

function sleeve(cloth, shadow, trim) {
  return `<path fill="${cloth}" d="M-120 127C-154 119-170 172-194 211L-248 95L-314 126C-276 219-287 324-207 316Q-154 310-127 235"/>
<path fill="${shadow}" stroke="none" d="M-263 170Q-224 233-197 216L-220 240Q-177 224-148 174Q-169 240-210 269Q-181 266-150 238Q-218 374-262 199L-235 241Z"/>
${tilt(place(openPalm, -300, 63, 0.73), -21, -300, 63)}
<path fill="${shadow}" d="M-319 119L-248 90L-236 118L-308 147Z"/>
<path fill="none" stroke="${trim}" d="M-313 124L-249 98M-307 139L-243 112"/>`
}
function shawl([cloth, shadow, trim, light]) {
  return `<path fill="url(#silk)" d="M-90 57Q-108 94-139 130C-67 219 41 181 115 109L87 64C24 113-23 142-90 57Z"/>
<path fill="${shadow}" stroke="none" d="M-121 112Q-50 183 75 110Q-12 180-98 144Q-53 169-2 159Q-59 189-121 112M-94 77Q-63 116-28 116Q-64 127-94 77"/>
<path fill="none" stroke="${trim}" stroke-width="4" d="M-131 127Q-43 227 110 107"/>
<path fill="none" stroke="${light}" stroke-width="3" d="M-91 101Q-54 133 1 124M-80 137Q-55 151-29 147"/>
<path fill="${cloth}" d="M-89 7C-115-138 78-150 99-33C114 58 99 97 164 160C129 166 112 151 92 141C118 199 53 239 70 345C-4 264 100 183 59 100C40 61 85-22-12-72Q-66-58-89 7Z"/>
<path fill="${shadow}" stroke="none" d="M75-65C120-22 75 118 150 156Q107 140 87 111C95 217 49 204 63 327Q22 261 78 148Q86 111 70 84C96 118 76 48 84 12Q93-29 75-65"/>
<path fill="${light}" stroke="none" d="M-82-36C-69-104 26-125 71-63Q10-95-49-63L-19-82Q-58-72-82-36M39-54C93-16 51 77 80 101Q34 55 58 20Q64-12 39-54M66 138Q73 174 32 244Q36 201 66 138"/>
<path fill="none" stroke="${trim}" stroke-width="5" d="M-90-12Q-77-64-14-79C87-36 35 35 63 102C93 175 13 241 63 328"/>
<path fill="none" stroke="#fff1bc" stroke-width="2" d="M-75-59Q-26-126 43-82M-83-19Q-71-47-51-55M54-48Q82-14 68 36M105 107Q119 133 139 143M53 230Q43 253 46 278"/>`
}
const braid = repeat(9, (index) =>
  place(
    '<path fill="#4a2631" stroke-width="2" d="M0 0Q-16 6-5 19L3 25Q18 7 0 0Z"/><path fill="#914436" stroke="none" d="M-8 9Q-6 14 2 17L-6 8Z"/>',
    44 + 10 * Math.sin(index * 0.53),
    46 + index * 15,
  ),
)
const chain = repeat(7, (index) =>
  place(
    '<circle fill="url(#gold)" r="4" stroke-width="1.5"/>',
    -65 + index * 11,
    -41 - 0.6 * (index - 2) ** 2,
  ),
)
export function woman(colors, person, pose = {}) {
  const deborah = person === 'deborah'
  const { raised = false, mood = raised ? 'speaking' : 'calm', angle = deborah ? -3 : -6 } = pose
  const ornament = deborah ? chain : braid
  return (
    dress(colors, raised) +
    tilt(
      `<path fill="${colors[1]}" d="M-88-27Q-92-105 6-105Q90-104 92-13L122 125L-124 126Q-83 57-88-27Z"/>
${portrait(deborah, mood)}${shawl(colors)}${ornament}
<ellipse cx="37" cy="40" rx="8" ry="13" fill="none" stroke="url(#gold)" stroke-width="4"/>
<path fill="url(#gold)" stroke-width="2" d="M37 47Q54 66 37 69Q20 66 37 47Z"/>
<circle fill="${colors[2]}" stroke-width="2" cx="37" cy="29" r="5"/>`,
      angle,
      0,
      0,
    )
  )
}
