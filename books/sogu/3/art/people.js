const robes = {
  othniel: ['#b33620', '#692231', '#ffd476', '#442437', '#f8c575'],
  ehud: ['#1b7599', '#21264a', '#7fdfdf', '#241c32', '#f3ac66'],
  shamgar: ['#467857', '#14383d', '#ffcb71', '#552630', '#c77647'],
  king: ['#8c385c', '#3e203e', '#ffdb62', '#301b2d', '#e39a63'],
  servant: ['#a35c36', '#582d32', '#f7bc7c', '#2d1f2c', '#cc784e'],
}

export function place(body, left, top, scale = 1, flip = 1) {
  return `<g transform="translate(${left} ${top}) scale(${scale * flip} ${scale})">${body}</g>`
}

function headwear(person, bright, shade, trim) {
  if (person === 'king')
    return `<path fill="url(#gold)" d="M-89-23-98-115-48-76-9-138 36-79 84-117 80-19Z"/>
  <path fill="#9c2743" d="M-28-63-9-95 11-63-9-34Z"/><path fill="none" stroke="#fff9ac" d="M-83-40Q-4-55 73-36"/>`
  return `<path fill="${bright}" d="M-90-12Q-113-56-69-86Q-28-133 43-97Q91-95 87-42L80 15 57-28Q-27-50-90-12Z"/>
  <path fill="${shade}" stroke="none" d="M-92-31Q-55-93 62-89Q-33-68-92-31M-69-76Q-6-127 35-94Q-17-103-69-76M-44-65 76-61 80-41Z"/>
  <path fill="${trim}" d="M-97-15Q-69-59 35-55L83-39 79-22Q-27-53-91 4Z"/>
  <path fill="none" stroke="#fff1bc" d="M-78-47Q-54-80 5-91"/>`
}

function face(person, hair, skin) {
  const chin = person === 'othniel' ? 158 : person === 'ehud' ? 107 : 133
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

export function figure(person, left, top, scale, flip = 1) {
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
    ${face(person, hair, skin)}${headwear(person, bright, shade, trim)}`
  return place(body, left, top, scale, flip)
}
