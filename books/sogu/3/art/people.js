import { place, repeat } from './scenery.js'
const robes = {
  othniel: ['#b33620', '#692231', '#ffd476', '#442437', '#f8c575'],
  ehud: ['#1b7599', '#21264a', '#7fdfdf', '#241c32', '#f3ac66'],
  shamgar: ['#467857', '#14383d', '#ffcb71', '#552630', '#c77647'],
  king: ['#8c385c', '#3e203e', '#ffdb62', '#301b2d', '#e39a63'],
  servant: ['#a35c36', '#582d32', '#f7bc7c', '#2d1f2c', '#cc784e'],
}

function headwear(person, bright, shade, trim) {
  if (person === 'shamgar')
    return '<path d="M-87-7-119-20-86-44-101-78-61-77-45-115-19-99 21-124 85-95 79-75 113-63 95-16 106 28 62 45 37-30-13-19-33-45-49-15Z"/><path fill="#a34a37" stroke="none" d="M-77-58-28-83-37-65 41-88-8-47-6-64Z"/><path fill="#80b665" d="M-101-42Q-36-69 99-26L90-3Q25-40-97-23Z"/>'
  if (person === 'king')
    return `<path fill="url(#gold)" d="M-89-23-98-115-48-76-9-138 36-79 84-117 80-19Z"/>
  <path fill="#9c2743" d="M-28-63-9-95 11-63-9-34Z"/><path fill="none" stroke="#fff9ac" d="M-83-40Q-4-55 73-36"/>`
  return `<path fill="${bright}" d="M-90-12Q-113-56-69-86Q-28-133 43-97Q91-95 87-42L80 15 57-28Q-27-50-90-12Z"/>
  <path fill="${shade}" stroke="none" d="M-92-31Q-55-93 62-89Q-33-68-92-31M-69-76Q-6-127 35-94Q-17-103-69-76M-44-65 76-61 80-41Z"/>
  <path fill="${trim}" d="M-97-15Q-69-59 35-55L83-39 79-22Q-27-53-91 4Z"/>
  <path fill="none" stroke="#fff1bc" d="M-78-47Q-54-80 5-91"/>`
}

function face(person, hair, skin) {
  const chin = person === 'othniel' ? 158 : person === 'king' ? 115 : 133
  return `<path fill="${hair}" d="M-86-3Q-97-98 5-89T79 83L28 102-66 66Z"/>
  <path fill="${skin}" d="M-77-19-83 17-92 45-77 49-64 91-11 110 47 86 82 32Q97 5 64 6L53-39-21-66Z"/>
  <path fill="#9d4b37" stroke="none" d="M-78-18 25-32 58-26 46 12 58 26 33 67-36 107-1 48 30 23 25-4-10-25-57-10Z"/>
  <path fill="#ffda91" stroke="none" d="M-68 20-40 26-67 34-71 47-82 41Z"/>
  <path fill="${hair}" d="M-79 58-54 52-28 60-10 77 25 61 48 15 64 2 59 42 73 79 55 72 52 96 8 ${chin - 10} 6 ${chin - 22}-28 ${chin}-49 ${chin - 34}-55 ${chin - 24}-73 95Z"/>
  <path fill="#fff1cc" d="M-70 3-30 6-14-2-29 17-51 18Z"/>
  <ellipse cx="-49" cy="10" rx="8" ry="10"/><circle cx="-52" cy="6" r="3" fill="white" stroke="none"/>
  <path d="M-74-7-32-14-10-8-35-5-67 1ZM-73 14-58 41-34 46-65 49Z"/>
  <path stroke="#f59a69" fill="none" d="M-70 73-40 71M68 26Q79 7 82 20"/>
  <path fill="#b86645" stroke="none" d="M-26 93 26 74-15 115 4 87ZM-58 88-38 91-37 111Z"/>
  ${person === 'othniel' ? '<path fill="#ffd794" stroke="none" d="M20 70-18 135 3 114-24 150 40 77 53 24Z"/>' : ''}`
}

export function figure(person, left, top, scale, flip = 1, pose = '') {
  const [bright, shade, trim, hair, skin] = robes[person]
  const width = person === 'king' ? 1.32 : 1
  const body = `<g transform="scale(${width} 1)">
    <path fill="${shade}" d="M-69 83-145 128Q-191 145-198 290L-165 309-150 426 157 420 187 299 211 289 174 145 77 76Z"/>
    <path fill="${bright}" d="M-154 131-84 91 5 164 83 92 159 131 111 390-126 391Z"/>
    <path fill="${trim}" d="M-122 115-87 92 2 156 82 84 110 105 3 221Z"/>
    <path fill="${shade}" stroke="none" d="M-133 160-74 317-117 255-121 361-166 373ZM13 245 116 157 68 229 108 211-44 333Z"/>
    <path fill="${bright}" d="M72 76Q147 67 180 130L217 306 160 273 175 411 80 381 115 203 4 255Z"/>
    <path fill="${trim}" d="M68 102 87 121 13 277-6 267Z"/>
    <path fill="none" stroke="${trim}" stroke-width="8" d="M124 108Q170 130 182 210M-147 149-175 236"/>
    <path fill="${shade}" d="M-152 301 135 276 140 332-147 354Z"/>
    <path fill="url(#gold)" d="M-27 279 17 314-20 354-59 321Z"/>
    <circle cx="74" cy="157" r="28" fill="url(#gold)"/><circle cx="74" cy="157" r="14" fill="${shade}"/>
    </g>
    <path fill="${bright}" d="M64-48Q116-40 120 34T235 97Q146 146 84 72L41 6Z"/>
    <path fill="${shade}" d="M85-23Q132 88 196 102L133 88Z"/>
    <g transform="scale(${width} 1)">${face(person, hair, skin)}${headwear(person, bright, shade, trim)}</g>${pose}`
  return place(body, left, top, scale, flip)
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
const palmUp = `<path fill="#f3a05d" d="M-28 68-45 33-58-45Q-58-64-44-57L-25-10-32-82Q-30-96-17-89L-4-17-3-99Q7-112 14-98L17-17 28-86Q40-96 46-79L39 0 60-29Q80-38 76-20L55 29 24 68Z"/>
<path fill="#ae4e39" stroke="none" d="M-32 0 17 20 34 9 9 51-19 60-32 34-4 30Z"/>
<path fill="none" stroke-width="3" d="M38 0Q15 4 5 35M-34-4 3 4M-24 13-13 19"/>`
export function leftArm(held) {
  return `<path fill="#155f93" d="M94 111Q158 76 189 157L233 268 201 334Q120 328 100 243Z"/>
 <path fill="#202049" d="M125 131 166 232 192 219 187 306 140 290Z"/>
 <path fill="#e48244" d="M148 259 171 78 242 68 250 237Q242 336 168 307L140 275Z"/>
 <path fill="#ffcb78" stroke="none" d="M181 92 213 87 174 266 158 272Z"/>
 <path fill="#1d395f" d="M153 216 163 151 244 137 252 199 184 238Z"/>
 <path fill="url(#gold)" d="M157 175 162 150 247 136 249 156ZM148 222 149 207 251 180 254 204Z"/>
 ${place(held, 202, 81)}`
}
export const wind = `<path fill="#148cb6" d="M-61-63C-219-165-209 63-442-14L-388 52-478 83C-191 160-204-23-61-23Z"/>
<path fill="#4aebdb" stroke="none" d="M-400 12Q-279 55-221-6T-118-72C-213-62-233 108-400 12Z"/>`
const eyes = repeat(2, (index) =>
  place(
    `<path fill="#fffcce" d="M-71 2-17 15-35 25-57 21Z"/><ellipse cx="-40" cy="15" rx="8" ry="10"/><circle fill="#fff" stroke="none" cx="-43" cy="11" r="3"/>
<path d="M-75-11-51-13-10 6-14 11-60-2Z"/>
<path stroke="#a34536" fill="none" stroke-width="3" d="M-66 23-45 32M-56 34-48 38"/>`,
    0,
    0,
    1,
    index ? -1 : 1,
  ),
)
export function ehud(pose) {
  return (
    (pose ? wind : '') +
    `<path fill="#182446" d="M-65 62-226 152-292 423H193L166 145 77 57Z"/>
<path fill="#146696" d="M-73 77-184 127-111 289-204 410H62L136 163 83 99Z"/>
<path fill="#209fc0" d="M-224 162-115 117-162 153-119 244-179 199-238 321Z"/>
<path fill="#1d284a" d="M-144 132-75 293 103 183 75 235-84 363-138 251Z"/>
<path fill="#4ecbcc" d="M-138 91Q15 162 100 87L130 132Q76 206-68 210L-169 141Z"/>
<path fill="#11638d" d="M-136 129-47 161 82 128-17 173-70 183Z"/>
<circle cx="-105" cy="210" r="37" fill="url(#gold)"/><circle cx="-105" cy="210" r="19" fill="#207796"/>
<path fill="#2b192b" d="M-91 25Q-126-92-31-89L79-66 98 18 70 88 23 122-58 105Z"/>
<path fill="#ffb364" d="M-78-47-84 20-64 61-28 96 10 102 64 68 82 2 62-43Z"/>
<path fill="#b35038" stroke="none" d="M-79-30 70-41 73 12 52 33 67 38 11 96 11 54-3 49 6 3-34-14-73 0Z"/>
<path fill="#341c2c" d="M-80 18-51 63-21 59-4 67 15 60 44 66 77 16 70 79 35 115 18 112 6 126-37 111-68 78Z"/>
${eyes}
<path fill="#ffcc78" d="M-8 22-16 45 4 51 15 44"/>
<path stroke="#ffce91" d="M-19 79 20 78"/>
<path fill="#1c659a" d="M-95 5Q-136-101-32-112Q85-141 101-26L90 18Q38-52-95 5Z"/>
<path fill="#15204b" stroke="none" d="M-84-50Q-9-111 56-93L-15-88 58-67-61-52-38-69Z"/>
<path fill="#64eeeb" d="M-101-9Q-41-62 98-33L98-9Q-16-34-92 10Z"/>
<path fill="none" stroke="#fff1a2" d="M-96-47Q-81-91-30-103M-76-11Q-29-41 36-34"/>` +
    pose
  )
}
export function crowd(count, left, top, scale = 1) {
  return repeat(count, (index) =>
    place(
      `<circle cy="-44" r="17"/><path d="M-31 45-18-22 8-30 23-10 35 38 16 31 21 80 7 80 0 36-12 80-24 78-14 35Z"/><path fill="#d5743f" stroke="none" d="M-20-47Q-15-71 16-52L6-49 37-30 5-40Z"/>`,
      left + index * scale * 53,
      top + Math.sin(index * 7) * 17,
      scale * (1 + (index % 3) * 0.15),
    ),
  )
}

export const greeting = leftArm(palmUp)
export function walker(cloth, arm) {
  return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83 11 84-11 124-9 152-33 150-29 142-24 139-31 119ZM6 92 23 84 39 127 60 136 59 150 34 146Z"/>
<path d="M-11 137-9 151-47 153-43 146-24 141ZM38 132 58 135 66 149 59 154 36 144Z"/>
<path fill="${cloth}" d="M-24 3-4-10 25-2 37 25 25 44 43 103-2 96-45 108-27 53-36 19Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-22 8 11 34 21 3 29 35 9 45 32 98-5 87 2 62-34 95-7 39Z"/>
<path fill="#e2a247" d="M-29 43 25 37 26 46-29 52Z"/>
<path fill="#e48c4f" d="M-21-38 15-37 12-6-10-4-19-15-26-17-20-24Z"/>
<path d="M-21-11-7-13 8-28 10-7-9 2-17-1ZM-19-27-9-25-15-22Z"/>
<path fill="#ffe2a1" d="M-26-31Q-24-56 0-55Q28-55 23-22L37 1 14 9 7-34Z"/>
<path fill="#b67245" stroke="none" d="M-16-39 6-47-5-40 16-39 24-5 11-36Z"/>
<path fill="#ffb16b" d="${arm}"/><path fill="${cloth}" d="M4 3Q19-5 23 10L24 25 1 29-3 17Z"/>
</g>`
}
export const oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`
