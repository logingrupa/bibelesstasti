import { place } from '../../art/drawing.js'
import { turban } from '../../art/faces.js'
import { eyes } from '../../4/art/portraits.js'

const curls = `<path fill="#29182c" d="M-78-7Q-111-21-88-54Q-99-90-58-93Q-46-126-17-111Q10-146 36-114Q86-119 80-87Q114-74 98-47Q122-14 91 5Q112 36 83 48L90 73Q62 71 60 41Q88 32 78 7Q76-2 60 7L48 25L29-22Q-4-40-72-19L-65-5Z"/>
<path fill="#713345" stroke="none" d="M-88-50Q-81-91-46-79L-70-61Q-41-75-26-63L-68-42ZM-48-95Q-25-115-12-90Q-5-128 36-103L10-99L23-84L-15-78L-11-89ZM38-105Q82-101 70-76L61-89L45-78ZM78-72Q106-71 88-38L85-52L65-56Z"/>
<path fill="none" stroke="#ec8b48" stroke-width="3" d="M-83-60Q-78-87-53-84M-47-94Q-33-112-18-101M-7-108Q11-126 30-110M48-107Q71-107 74-88M85-76L94-62"/>
<path fill="#b13d24" d="M-87-44Q-9-79 90-43L84-11Q19-42-87-17Z"/>
<path fill="url(#gold)" d="M-89-39Q-12-74 90-37L86-19Q19-50-86-22Z"/>
<path fill="#29182c" d="M-60-36Q-59-62-30-63Q-45-46-45-22L-51-28L-62-14ZM24-62Q59-58 66-15L49 1L41-32L26-15Q36-46 6-48Z"/>`

const hair = `<path fill="#2c1a30" d="M-78-11C-95-106 54-123 83-56Q99-20 84 19L94 78L68 62L69 85Q25 70 8 41Z"/>
<path fill="#673045" stroke="none" d="M70 21L83 62L70 50L65 67L45 53Z"/>`
const face = `<path fill="url(#skin)" d="M-73-34Q-80-9-73 16L-69 45Q-61 67-55 79Q-47 93-27 93Q-4 92 32 61L51 36Q75 40 77 13Q76-4 56 6L48-51L-28-70Z"/>
<g stroke="none">
<path fill="#ac4b3b" opacity=".66" d="M-72-24Q-16-50 47-20L49 14L60 6Q70 1 74 13L64 32L49 34Q13 83-26 90L-41 82Q-8 76 9 57Q41 16 24-13Q-9-32-72-18Z"/>
<path fill="#ffe1a0" d="M-68-15Q-45-24-20-20L-45-14L-41-10ZM-22 27Q-2 23 10 14Q0 28-17 31ZM-47 72Q-37 76-24 72Q-40 83-47 72Z"/>
<path fill="#76313a" d="M53 19Q71-2 71 16Q68 10 62 16L66 21L57 28Q63 16 53 19Z"/>
<path fill="#31182c" d="M34-31L63-15L57 7L42 15L33 32Q39 3 34-31Z"/>
</g>`
const nose = `<path fill="#f3a166" stroke="#743038" stroke-width="2.3" d="M-40 5Q-42 17-52 28Q-55 33-43 35L-36 37Q-32 31-26 32Q-21 32-24 26"/>
<path fill="#ffdf9e" stroke="none" d="M-39 15L-49 30L-42 31Z"/>
<path fill="#542031" stroke="none" d="M-39 35Q-34 29-27 32L-34 34Z"/>`
const brows = {
  calm: 'M-72-3Q-64-12-47-4L-47 1Q-61-5-72-3ZM-32-3Q-4-16 13-7L5-7Q-12-7-28 2Z',
  worried: 'M-72-3Q-64-2-48-13L-47-6Q-56 1-72-3ZM-32-13Q-12-4 11-5Q-9 3-31-6Z',
  shock: 'M-72-8Q-61-20-48-12L-48-7Q-61-14-72-8ZM-31-11Q-8-26 11-12Q-10-19-29-5Z',
}
function gaze(mood, person) {
  const eyebrows = brows[mood] ?? brows.calm
  const color = person === 'father' ? '#d7ad87' : '#371b2c'
  const thickness = person === 'gideon' ? 3 : 1.5
  const lids =
    mood === 'closed'
      ? '<path stroke="none" fill="#401d27" d="M-70 6Q-59 13-49 10Q-60 19-70 6ZM-30 10Q-14 14 3 5Q-12 21-30 10Z"/>'
      : place(eyes(mood === 'shock' ? -2 : -3, mood), 0, 8)
  return `<path fill="${color}" stroke-width="${thickness}" d="${eyebrows}"/>` + lids
}

function mouth(mood) {
  if (mood === 'shock')
    return `<path fill="#46162c" stroke-width="2.5" d="M-53 53Q-36 38-18 50Q-12 55-17 69Q-38 62-52 66Z"/>
 <path fill="#fff3cd" stroke="none" d="M-50 53Q-33 42-19 52L-20 56Q-36 51-49 57Z"/>
 <path fill="#d3534e" stroke="none" d="M-45 63Q-31 56-21 66Z"/>`
  if (mood === 'speaking')
    return `<path fill="#5b1930" stroke-width="2.5" d="M-55 53Q-38 43-16 51L-20 61Q-39 56-51 60Z"/>
 <path fill="#fff6d8" stroke="none" d="M-50 52Q-33 47-20 52L-23 54L-48 54Z"/>`
  const line = mood === 'worried' ? 'M-53 57Q-36 46-18 57' : 'M-53 53Q-36 56-17 51'
  return `<path d="${line}" stroke-width="3.3" fill="none"/><path d="M-43 61L-30 62" fill="none" stroke="#a44439" stroke-width="2"/>`
}

const gideonFeatures = `<g stroke="none">
<path fill="#943f36" d="M-25 16Q-15 21-1 15Q-11 24-25 16ZM4 11L16 7L6 13ZM-66 16L-55 19L-59 20ZM12 18L-6 34L-13 34Z"/>
<path fill="#351c2f" d="M-71 34L-61 49L-57 61L-49 68Q-34 74-16 66L-9 54L-3 50L-6 55Q22 40 36 7L45 8L47 39L34 68L8 89L-16 101L-42 100L-58 88L-66 69Z"/>
<path fill="#622e3c" d="M-68 44L-60 61L-48 73L-54 71L-42 85L-42 79L-32 89L-33 79L-19 78L-26 91L-9 81L-15 93L-38 96L-55 84L-63 66ZM-9 65L14 47L10 55L33 31L26 49L31 46L9 67L14 58L-6 75Z"/>
<path fill="#ad5945" d="M-62 62L-52 77L-57 74ZM-52 81L-39 91L-46 89ZM-31 86L-25 81L-29 89ZM-13 73L-1 63L-6 71Z"/>
<path fill="#402033" d="M-64 51Q-59 40-45 39L-38 41Q-43 45-52 46L-50 44L-60 52ZM-37 41L-30 38Q-22 37-13 43L-2 49L-10 51L-20 45L-18 47Q-31 45-37 41Z"/>
</g>`

function facialDetails(person) {
  if (person === 'gideon') return gideonFeatures
  if (person === 'visitor') return ''
  const elder = person === 'father'
  const tip = elder
    ? 'Q38 101 7 125L6 115L-22 151L-39 128L-40 135L-59 106'
    : 'Q29 84 11 97L12 90L-22 113L-40 104L-39 109L-57 96'
  return `<path fill="${elder ? '#a78379' : '#321d31'}" d="M-68 48L-56 67Q-38 76-12 64L-17 72Q21 60 41 13L44 46${tip}Q-70 81-68 48Z"/>
 <path fill="${elder ? '#ffe4b2' : '#754052'}" stroke="none" d="M-61 71L-40 88L-47 75L-30 80L-18 74L-23 90L-5 75L-16 97L-32 91L-32 100ZM-3 72Q22 57 37 40L14 76L18 60Z"/>
 <path fill="${elder ? '#caa58f' : '#331a2d'}" stroke-width="2" d="M-65 53Q-57 36-39 42Q-28 35-6 47L7 48Q-3 58-26 48L-38 47L-51 46Z"/>
 ${elder ? '<path fill="#ffdeac" stroke="none" d="M-47 98L-26 113L-19 100L1 90L-22 138Z"/><path fill="none" stroke="#8c4135" stroke-width="2" d="M-28 19Q-14 24 1 14M2 19L12 15M-67 18L-58 21"/>' : ''}`
}
export function portrait(person, colors, mood = 'calm') {
  const headdress = person === 'gideon' ? curls : turban(colors)
  return hair + face + gaze(mood, person) + nose + facialDetails(person) + mouth(mood) + headdress
}
