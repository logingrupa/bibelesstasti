import { place } from '../../art/drawing.js'
import { turban } from '../../art/faces.js'
import { eyes, iris } from './portraits.js'

const beard = `<path fill="#35202b" d="M-70 31Q-63 56-55 54Q-36 71-9 58Q23 50 38-3L52-10C46 39 40 77 17 89L19 83Q5 103-13 107L-10 102Q-29 114-46 108Q-58 105-62 87Q-70 79-70 31Z"/>
<path fill="#653239" stroke="none" d="M-64 61Q-53 79-40 77L-48 83Q-22 90-7 67L-12 82Q21 60 34 31Q27 65 4 76L12 74Q-5 91-25 91L-23 95Q-52 102-64 61Z"/>
<path fill="none" stroke="#985042" stroke-width="1.8" d="M-61 80Q-59 92-47 97M-47 89Q-41 98-30 98M-19 97Q1 90 6 81M7 86Q24 78 30 55M18 61Q27 53 33 37M-26 80Q-20 78-17 73"/>`
const shortBeard = `<path fill="#4a2029" d="M-71 41C-61 76-5 66 8 51Q29 36 38-9L51-4Q46 60 21 73Q-18 105-44 97Q-66 89-71 41Z"/>
<path fill="#823735" stroke="none" d="M-61 68Q-45 82-23 75L-30 83Q17 69 36 29Q23 72-21 88Q-51 96-61 68"/>
<path stroke="#b65c42" stroke-width="1.6" d="M-55 80L-51 85M-45 84L-39 90M-32 84L-29 89M-20 81L-18 86M-10 77L-8 82M1 73L4 76M9 65L12 68M16 59L20 62M25 51L28 53"/>`
const silverBeard = `<path fill="#64505a" d="M-72 38Q-61 69-22 64Q21 60 37-3L52-8Q51 56 34 81L34 71Q25 99 9 111L12 102Q-3 125-27 139L-26 131Q-41 141-51 119L-48 131Q-65 118-63 96Q-75 79-72 38Z"/>
<path fill="#bd9680" stroke="none" d="M-67 63Q-54 78-42 77L-53 81L-37 107Q-40 89-21 82L-28 97Q12 65 21 54L12 75L38 38Q33 74 9 88L15 77Q2 97-13 107L-13 98Q-31 114-30 127Q-41 124-48 109L-44 119Q-63 99-67 63"/>
<path stroke="#fdd398" fill="none" stroke-width="2.3" d="M-64 71Q-62 90-55 96M-56 81L-46 98M-39 96L-35 111M-22 97Q-21 93-7 82M-28 111Q-25 104-17 99M-19 113Q-9 103-5 94M-6 97Q4 86 8 75M14 69L26 51"/>`
const sleep =
  '<path fill="#361c25" stroke="none" d="M-71 5Q-59 11-50 6Q-61 15-71 5M-31 7Q-16 11 2 3Q-12 17-31 7"/>'
function gaze(king, expression) {
  const anxious = expression === 'shock'
  const brows = anxious
    ? 'M-75-6Q-69-12-52-16L-48-11Q-65-6-75-6M-32-14Q-14-13 7-5Q-17-9-28-7Z'
    : 'M-74-7Q-68-11-48-4L-47 2Q-53 1-60-2L-74-4ZM-32-2C-16-7-8-15 12-6Q0-8-10-3Q-31 7-32-2Z'
  return `<path fill="#8b3c39" stroke="none" d="M-73-9Q-53-5-43-11Q-42 12-63 15L-73 7ZM-35-9Q-9-22 19-9L6 10L-21 16Q-32 13-35-9Z"/>
<path fill="${king ? '#715158' : '#311b28'}" stroke-width="1.5" d="${brows}"/>
${expression === 'closed' ? sleep : place(eyes(anxious ? -1 : -3, expression), 0, 6)}
<path stroke="#833839" stroke-width="1.8" fill="none" d="M-25 16Q-12 20-3 13M-65 15L-59 16M-28 38Q-20 39-16 48M5 8L13 6M5 11L11 12"/>
${king ? '<path stroke="#853a37" stroke-width="1.7" fill="none" d="M-26 20Q-11 25-2 17M-46-10L-42-5M-32-13L-35-7M3 15L16 20M-24 30Q-10 41-8 55M-66 19L-60 20"/>' : ''}`
}

function mouth(king, expression) {
  if (expression === 'singing')
    return `<path fill="#381925" d="M-59 51Q-39 49-13 48Q-36 92-59 51Z"/>
<path fill="#ffebce" stroke="none" d="M-55 53Q-36 53-19 51L-25 57Q-38 61-52 56Z"/>
<path fill="#c06554" stroke="none" d="M-46 64Q-39 60-29 63Q-37 70-46 64"/>
<path fill="#37202b" d="M-40 41Q-53 34-65 56L-40 47Q-26 51-9 49Q-29 34-40 41Z"/>`
  return `<path fill="#281625" stroke-width="2" d="M-59 55Q-44 38-14 54Q-28 78-54 68Z"/>
<path fill="#d47a57" stroke="none" d="${expression === 'shock' ? 'M-55 54Q-37 46-22 55L-17 62Q-35 51-55 54M-49 67Q-34 61-23 67Q-39 74-49 67' : 'M-53 56Q-36 52-21 57Q-40 57-53 56M-51 59Q-41 61-23 59Q-38 70-51 59'}"/>
<path fill="${king ? '#987568' : '#37202b'}" stroke-width="2" d="M-39 41Q-48 36-57 46L-67 60Q-55 56-39 47Q-30 53-4 60Q-21 37-39 41Z"/>
<path fill="none" stroke="${king ? '#eed29b' : '#884237'}" stroke-width="2" d="M-57 51L-46 44M-34 44Q-22 46-15 53"/>`
}

function forward(colors) {
  const side = `<path fill="#9e4339" stroke="none" d="M8-7Q40-24 62-4L42 15L17 13L7 28Z"/>
<path fill="#341f28" stroke-width="2" d="M9-4Q32-16 51-6Q32-8 17 1Q10 3 9-4Z"/>
<path fill="#ffefcd" stroke-width="2.5" d="M12 7Q28-5 43 6Q29 15 12 7Z"/>
<path stroke="#803438" fill="none" stroke-width="2" d="M18 15Q30 19 42 13M46 8L53 10M13 34Q22 35 26 44"/>
<path fill="#62303a" stroke="none" d="M14 79Q55 58 63 18Q59 75 28 85L37 73Q20 91 5 93Z"/>`
  return `<path d="M-75-41Q-90 82-45 95Q-22 115 0 112Q50 108 70 48L78-37Z"/>
<path fill="url(#skin)" d="M-62-49L-66 1C-88-12-85 39-63 35Q-57 43-57 13Q-44 66 0 72Q43 69 57 13Q57 44 63 35C85 38 85-9 65 1L58-50Z"/>
${side}${place(side, 0, 0, 1, -1)}
<g stroke="none">${place(iris, -29, 6, 0.9)}${place(iris, 26, 6, 0.9)}</g>
<path fill="#f3a268" stroke-width="2" stroke="#743132" d="M-6 10L-13 30Q-15 35-8 34Q0 41 8 34Q17 36 13 29L9 24"/>
<path fill="#ffda91" stroke="none" d="M-5 15L-3 29L-11 30Z"/>
<path fill="#40202b" d="M-39 61Q-25 37 0 41Q28 37 39 61Q20 55 0 47Q-22 58-39 61Z"/>
<path fill="#2c1a28" d="M-25 57Q0 44 24 57Q0 81-25 57Z"/>
<path fill="#df8556" stroke="none" d="M-20 57Q-2 51 20 57ZM-17 60Q0 63 16 60Q0 70-17 60"/>
<path stroke="#9e5341" stroke-width="2" fill="none" d="M-45 60Q-34 82-14 87M-30 88L-17 95M-13 83L-4 94M15 83L6 98M20 92Q42 82 48 69"/>
${turban(colors)}`
}
export function man(person, colors, expression = '') {
  if (expression === 'forward') return forward(colors)
  const king = person === 'jabin'
  const hair = king ? silverBeard : person === 'sisera' ? shortBeard : beard
  return `<path d="M-80-17Q-81-103 6-84Q100-92 83 21Q78 55 95 78L68 69Q67 96 23 89L-41 85Z"/>
<path fill="url(#skin)" d="M-71-41Q-80-17-73 2Q-77 16-70 42Q-66 91-38 93Q29 80 46 39C77 39 83-16 55-2L44-50Z"/>
<path fill="#853439" stroke="none" d="M-75-12L0-17L36-4L25 25L3 28L-10 50L-3 58L39 37L53-19L34-50L-71-41Z"/>
<path fill="#ffcc84" stroke="none" d="M-69-11Q-38-22-17-16L-39-8ZM-23 21L17 11Q1 24-19 30Z"/>
<path fill="none" stroke="#712d36" stroke-width="2.6" d="M53 15Q71-6 66 14L60 23Q63 10 54 28"/>
${gaze(king, expression)}
<path fill="#e49057" stroke="#713032" stroke-width="2" d="M-40 3Q-43 15-55 29Q-60 33-54 36L-44 40Q-38 40-33 36Q-24 38-29 29"/>
<path stroke="none" fill="#ffe2a1" d="M-43 16L-44 31L-54 32Z"/>
<path fill="#582533" stroke="none" d="M-44 39Q-36 31-31 36Q-38 36-44 39"/>
${hair}${mouth(king, expression)}
${turban(colors)}`
}
