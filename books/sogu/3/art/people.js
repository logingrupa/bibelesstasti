import { place, repeat } from './scenery.js'
import { head } from './faces.js'

export const robes = {
  ehud: ['#185b84', '#14223f', '#55d6d3', '#277c9c'],
  othniel: ['#9b3429', '#421c30', '#ffb54d', '#db6334'],
  king: ['#79284c', '#331833', '#ffbc47', '#b34f55'],
  shamgar: ['#346656', '#152c36', '#e9ba62', '#678863'],
  attendant: ['#406a78', '#232338', '#ffce84', '#54928a'],
  servant: ['#9c503a', '#472532', '#f5c382', '#c97c46'],
}
function mantle([cloth, shadow, trim, light]) {
  return `<path fill="${shadow}" d="M-59 46C-82 85-183 88-206 159Q-219 207-241 341L-211 333-216 484H206L194 391 238 411Q221 307 216 199C213 101 151 115 73 55Z"/>
<path fill="${cloth}" stroke="none" d="M-159 128-103 91 45 150 142 84 186 123 161 182 114 319-129 314-102 241-157 281-134 193-211 294-178 177Z"/>
<path fill="${shadow}" stroke="none" d="M-166 133C-149 197-81 208-66 233L-96 214Q-67 247-57 277L-113 234-126 274-127 193ZM-48 303Q52 258 117 153L101 202 126 186Q59 263 6 271L80 253-17 307ZM88 295 129 253 109 294Z"/>
<path fill="${light}" stroke="none" d="M-204 222-185 156-149 121-178 165-157 149ZM-96 160Q-65 195 56 160L-29 204-9 186ZM-92 274-84 224-71 281ZM21 227 91 187 53 221 66 205Z"/>
<path fill="${cloth}" d="M-75 64Q-97 83-157 96C-107 143-75 166-39 174Q53 158 142 91L91 47Q35 118-75 64Z"/>
<path fill="${trim}" d="M-138 101Q-53 161 113 68L118 82C62 128-24 154-72 141Z"/>
<path fill="${light}" d="M-174 113Q-212 121-223 177L-250 328-197 363-133 162Z"/>
<path fill="${shadow}" stroke="none" d="M-203 177-170 146-200 219-173 194-207 297-199 258-227 313-216 206Z"/>
<path fill="${cloth}" d="M115 73Q185 86 208 132C257 227 191 302 248 433L163 390 121 454Q86 384 129 182L75 261Z"/>
<path fill="${shadow}" stroke="none" d="M128 183Q156 133 122 95L174 129 151 116 195 206 156 168 175 225 156 211Q132 272 126 391L109 340ZM211 191 218 353 182 320 198 317 182 234 205 285Z"/>
<path fill="${light}" stroke="none" d="M125 86Q220 104 212 205L183 145 185 157ZM147 198 125 311 141 279 119 365Z"/>
<path fill="url(#etched)" stroke="none" d="M-206 269-139 180-176 317-99 241-114 318H-211ZM79 204-42 307 117 282 128 257 104 267 124 201ZM209 225 189 357 242 410Z"/>
<path fill="${trim}" d="M-194 306-128 171-138 156-211 297ZM-23 303Q82 238 118 92L137 108Q66 261-1 312Z"/>
<path d="M-207 149Q-185 108-162 113M-157 93Q-116 135-57 146M-123 170-159 262M142 96Q179 103 187 126M16 275Q81 218 108 136" fill="none" stroke="#ffe5ab" stroke-width="3"/>
<path fill="#372334" d="M-176 300Q-27 323 117 281L117 337Q-31 383-176 351Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="5" d="M-167 310Q-30 332 108 293M-166 343Q-26 369 108 329"/>
<path fill="${cloth}" d="M-162 359Q-56 379 99 345L84 496H-190Z"/>
<path fill="${shadow}" stroke="none" d="M-102 369-88 454-142 390-156 410ZM60 359 17 458 38 368-28 457 82 432Z"/>
<path fill="url(#gold)" d="M-77 331-37 295 1 330-34 365Z"/>
<path fill="${shadow}" d="M-60 331-37 310-15 330-35 351Z"/>
<circle cx="97" cy="127" r="32" fill="url(#gold)"/><circle cx="97" cy="127" r="22" fill="${shadow}"/><path fill="url(#gold)" d="M80 130 97 108 112 127 96 143Z"/>`
}

const royalRobe = `<path fill="#79284c" d="M-112 177C-213 201-244 327-157 410L-203 504 199 513Q162 422 165 351L138 185 70 177Z"/>
<path fill="#ae4c53" stroke="none" d="M-186 289Q-175 228-95 204L18 193-26 218 49 200C-29 293-133 300-172 334Z"/>
<path fill="#421938" stroke="none" d="M-164 379Q3 386 89 292L59 317Q107 271 112 231L165 353 123 454 66 415 45 483 27 412-41 468-29 409-117 436-66 396Z"/>
<path fill="url(#etched)" stroke="none" d="M-145 367Q5 355 101 255L121 281Q70 389-105 390Z"/>
<path fill="#461932" d="M-178 343Q-20 394 140 298L144 337Q-29 429-171 375Z"/>
<path stroke="url(#gold)" fill="none" stroke-width="5" d="M-177 347Q-20 398 140 303M-171 371Q-29 425 144 332"/>
<path fill="url(#gold)" d="M-103 374-75 348-49 377-80 401Z"/>`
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
export const fist = `<path fill="#bc5438" d="M-30-28Q-4-55 38-41L54-8 38 41 2 58-43 31Z"/>
${repeat(4, (index) => `<path transform="translate(${index * 3} ${index * 20 - 36}) rotate(${index * 4 - 7})" fill="${index > 2 ? '#de7946' : '#ffb867'}" d="M-37-8-12-14 20-7Q32 0 21 11L-26 12Q-44 10-37-8Z"/>`)}
<path fill="#ffb867" d="M50 4 25-2 8-20-20-19Q-37-24-36-38L6-52 36-45 56-23Z"/>
<path stroke="#fff1a4" stroke-width="4" fill="none" d="M-26-35 5-45 24-40M-26 0h9M-21 20h8"/>`
const palmUp = `<path fill="url(#skin)" d="M-29 82-33 53Q-52 27-48 5L-54-37Q-54-51-44-49L-28-5-29-31-34-72Q-32-86-21-83L-10-47-5-11-4-91Q1-105 11-95L15-52 14-13 22-38 28-77Q37-88 43-75L40-34 34-1 35 15 50-7Q71-24 75-10L60 8 49 32 19 63 21 79Z"/>
<path fill="#fcb567" stroke="none" d="M-37 18-21 7 12 16 24 9-9 50-19 35-9 35ZM5 48Q26 12 48 7L42 20 24 38 13 38 15 46Z"/>
<path fill="#ffdc8c" stroke="none" d="M-48-42-34-7-40-8ZM-31-75-26-76-17-40ZM-1-88 7-94 4-45 0-48ZM33-73 38-79 33-46 29-41ZM-42 9-32 4-26 7-36 17Z"/>
<path fill="none" stroke-width="2.2" d="M36 8Q16 10 5 35M-34-4-21-6 3 6M-27 10Q-6 24 14 15M-1 41-15 54M-21 63 7 62M-46-22-40-25M-28-56-20-58M-24-31-13-33M1-70 9-70M0-39 11-39M27-28 37-30M32-56 38-55M50 4 54 7M-2 2-1 18"/>`
export const greeting = `<path fill="#155f93" d="M94 111Q158 76 189 157L233 268 201 334Q120 328 100 243Z"/>
 <path fill="#202049" d="M125 131 166 232 192 219 187 306 140 290Z"/>
 <path fill="#e48244" d="M148 259 171 78 242 68 250 237Q242 336 168 307L140 275Z"/>
 <path fill="#ffcb78" stroke="none" d="M181 92 213 87 174 266 158 272Z"/>
 <path fill="#1d395f" d="M153 216 163 151 244 137 252 199 184 238Z"/>
 <path fill="url(#gold)" d="M157 175 162 150 247 136 249 156ZM148 222 149 207 251 180 254 204Z"/>
 ${place(palmUp, 202, 81)}`
export const wind = `<path fill="#148cb6" d="M-61-63C-219-165-209 63-442-14L-388 52-478 83C-191 160-204-23-61-23Z"/>
<path fill="#4aebdb" stroke="none" d="M-400 12Q-279 55-221-6T-118-72C-213-62-233 108-400 12Z"/>`

export function ehud(pose = '') {
  return (pose ? wind : '') + portrait('ehud', 'forward') + pose
}
export function crowd(count, left, top, scale = 1) {
  return repeat(count, (index) =>
    place(
      `<path fill="#301a2e" d="M-31 47-27 14-36 32-28-14-10-25-14-43 2-59 16-51 8-26 22-18 33 33 22 22 28 43 15 41 22 80 7 80 0 42-13 80-24 78-14 40Z"/>
<path fill="${index % 2 ? '#b54633' : '#755169'}" stroke="none" d="M-26-12-10-21 15-16-2 4 9-12-17-4-31 18ZM-13 16 16 12 20 34 3 22-15 33Z"/>
<path fill="#ed9551" stroke-width="2" d="M-20-45Q-13-69 7-59L17-50 13-38 38-25 8-36-5-49Z"/>
<path fill="#a75236" stroke="none" d="M-16-42-5-46-10-41-8-35-20-35Z"/>
<path fill="none" stroke="#ffca77" stroke-width="2" d="M-18-51Q-10-63 2-60M-24-11-8-16M-14 11 13 8M-18 45-22 64"/>`,
      left + index * scale * 53,
      top + Math.sin(index * 7) * 17,
      scale * (1 + (index % 3) * 0.15),
    ),
  )
}

export function walker(cloth, arm) {
  return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83 11 84-11 124-9 152-33 150-29 142-24 139-31 119ZM6 92 23 84 39 127 60 136 59 150 34 146Z"/>
<path d="M-11 137-9 151-47 153-43 146-24 141ZM38 132 58 135 66 149 59 154 36 144Z"/>
<path fill="${cloth}" d="M-24 3-4-10 25-2 37 25 25 44 43 103-2 96-45 108-27 53-36 19Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-22 8 11 34 21 3 29 35 9 45 32 98-5 87 2 62-34 95-7 39Z"/>
<path fill="#e2a247" d="M-29 43 25 37 26 46-29 52Z"/>
<path fill="#251b31" opacity=".6" stroke="none" d="M-32 19-9 36 16 31-20 41ZM-22 50 13 47 28 92 3 82 8 68-21 91-11 60-33 86Z"/>
<path fill="none" stroke="#ffd28a" stroke-width="1.6" d="M-31 16-21 7-5 15 13 4M-41 102-8 91 37 98M-20 56-27 79M-25 110-23 125M19 110 35 132"/>
<path fill="#e68d53" d="M-14-19 7-17 11-2-9 11-23 4Z"/>
${place(head('servant', ['#dc9853', '#70323a', '#ffe8a6', '#f6bd6d']), -6, -28, 0.24)}
<path fill="url(#skin)" d="${arm}"/><path fill="${cloth}" d="M4 3Q19-5 23 10L24 25 1 29-3 17Z"/><path fill="none" stroke="#f8ac63" stroke-width="2" d="M4 24 22 20M-21 121-10 119M-21 127-9 127M35 134 45 131"/>
</g>`
}
export const oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<path fill="#652e35" stroke="none" d="M-71 4-36 33-38 7-19 44-51 62ZM69-11 55 10 42 17 20 43 51 59Z"/>
<path stroke="#f7bf77" stroke-width="3" d="M-69-27-49-33-23-20M21-28 47-37 67-28M-52 28-45 44M33 25 47 43M-4-44-11-21M3-38 7-17" fill="none"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`
