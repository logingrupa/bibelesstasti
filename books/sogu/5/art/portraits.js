import { turban } from '../../art/faces.js'
import { mantle } from '../../art/figures.js'

const diadem = `<path fill="url(#gold)" d="M-91-22L-95-71Q-65-57-52-87L-28-67L-8-112L17-71L48-85L58-61L93-80L89-17Q-6-44-91-22Z"/>
<path fill="#732838" d="M-88-51Q-4-73 86-47L84-31Q-12-53-88-36Z"/>
<path fill="none" stroke="#ffe494" stroke-width="3" d="M-84-30Q-3-50 80-25M-76-63L-54-76M39-69L46-76"/>
<ellipse cx="-11" cy="-54" rx="23" ry="29" fill="url(#gold)"/>
<ellipse cx="-11" cy="-54" rx="14" ry="20" fill="#12616c" stroke-width="2.5"/>
<path fill="#57e5ce" stroke="none" d="M-22-53Q-20-72-9-71L-2-65L-13-61L-18-48Z"/>
<g fill="#ffde7f" stroke-width="2"><circle cx="-56" cy="-48" r="5"/><circle cx="40" cy="-47" r="5"/><circle cx="69" cy="-42" r="5"/></g>`

const silverBeard = `<path fill="#917b79" d="M-73 46Q-72 74-43 72Q13 85 47 16L49-28L81-25L69 11Q57 3 55 31Q56 74 31 97L37 82Q34 116 5 131L7 121L-20 153L-30 137L-36 143Q-64 123-66 94L-74 104Q-82 72-73 46Z"/>
<path fill="#f3d9b6" stroke="none" d="M-70 67Q-51 93-4 77L-21 94Q15 79 31 58Q18 89-11 110L3 105L-20 144L-25 115L-31 125L-50 95L-42 117Q-63 95-70 67ZM49 7L55-25L70-22L55-4Z"/>
<path fill="none" stroke="#594051" stroke-width="2.5" d="M-59 80Q-53 109-36 121M-38 85L-32 99M-14 120Q11 105 18 85M6 82Q30 66 40 42M22 96L14 111M-22 130L-25 118"/>
<path fill="#c6ad99" stroke-width="3" d="M-49 42Q-66 38-79 67Q-65 66-48 54Q-20 74 6 55Q-11 58-26 46Q-35 39-49 42Z"/>
<path fill="none" stroke="#fff1ce" stroke-width="3" d="M-68 56L-58 48M-39 46Q-29 55-17 55M-52 82L-41 98M-18 113L-7 100"/>`

export const elderKing = `<path fill="#574052" d="M-84-15Q-94-80-9-82Q115-101 89 9L93 59L52 76L22 72Z"/>
<path fill="url(#skin)" d="M-70-44Q-86-13-70 20L-73 52Q-58 92-26 93L47 63L56 40Q94 39 82 6Q77-4 59 4L43-48Z"/>
<path fill="#9c4640" stroke="none" d="M-76-18L39-32L51 13L16 43L-11 42L11 21L-34 25L-44 11L-69 24L-62 4Z"/>
<path fill="#ffd28a" stroke="none" d="M-73-14L26-22L-29-8L-38 4L-53-6L-66 6ZM-35 26L2 20L-14 32L-30 34Z"/>
<path fill="none" stroke-width="2.6" d="M60 16Q85-6 69 25L62 30M-36 21Q-13 30 1 17M-27 31L-8 29M-68 20L-60 24M4 13L16 9M-66-9L-48-13M-32-14L-5-16"/>
<path fill="#fff3cc" stroke-width="3" d="M-70 11Q-62 3-54 12Q-62 19-70 11ZM-38 12Q-20-1 0 10Q-18 24-38 12Z"/>
<circle cx="-63" cy="11" r="4"/><circle cx="-26" cy="11" r="6"/>
<path stroke="#fff6ca" stroke-width="2" d="M-28 9h1M-65 10h1"/>
<path fill="#f5d8b7" stroke-width="3" d="M-76 6Q-68-10-53-3L-50 6Q-60 0-76 6ZM-40 5Q-16-18 14 2Q-8-4-30 8Z"/>
<path fill="url(#skin)" stroke-width="3" d="M-47 8L-58 29Q-74 42-49 46L-40 42Q-22 45-34 32"/>
<path fill="#ffdb91" stroke="none" d="M-47 15L-57 34L-50 38L-43 33Z"/>
<path fill="#67313c" d="M-61 62Q-41 52-20 66Q-43 78-61 62Z"/>
${silverBeard}${diadem}`

const ivory = ['#fff5cd', '#bb7747', '#ffe99a', '#ffffff']
const messenger = `<path fill="#472338" d="M-70-38Q-22-104 72-57Q94-31 83 21L102 83L46 66L25 90L-32 83Z"/>
<path fill="url(#skin)" d="M-68-40Q-81-11-71 15L-67 51Q-65 67-42 88Q-29 100-11 92Q35 72 49 39Q75 43 79 12Q77-4 59 6L43-45Z"/>
<path fill="#a34438" stroke="none" d="M-72-12Q-17-37 47-15L53 15L33 41L39 20L8 16L-6 7L-42 15L-52 6L-72 15ZM-53 73Q-28 98 37 42Q23 70-12 88Q-33 102-53 73Z"/>
<path fill="#ffce88" stroke="none" d="M-68-9Q-41-22 18-17L-8-9L-40 0L-49-5L-65-2ZM-30 23L13 14L-5 30L-25 33ZM-65 21L-56 24L-65 31ZM-49 73L-20 75L-34 80Z"/>
<path fill="none" stroke-width="2.5" d="M56 18Q71 1 72 15L65 26L59 25M-33 18Q-19 25-6 16"/>
<path fill="#422332" stroke-width="2" d="M-73-6Q-58-9-50 0L-52 5Q-62-3-73-2ZM-40 1Q-9-16 17-6Q-9-8-35 6Z"/>
<path fill="#fff6d5" stroke-width="3" d="M-69 10Q-62 4-53 12Q-61 17-69 10ZM-37 12Q-17-2 2 7Q-17 21-37 12Z"/>
<circle cx="-62" cy="11" r="3.7"/><circle cx="-24" cy="10" r="5.6"/>
<path stroke="#fff6db" stroke-width="2" d="M-64 10h1M-26 8h1"/>
<path fill="none" stroke="#813734" stroke-width="3" d="M-46 9L-55 32Q-55 37-45 38L-39 35L-34 36"/>
<path fill="#ffe3a3" stroke="none" d="M-44 13L-52 31L-45 33L-40 30Z"/>
<path fill="#44182b" stroke-width="2.6" d="M-53 54Q-37 45-16 53Q-23 68-43 65Z"/>
<path fill="#ffebce" stroke="none" d="M-48 54Q-37 49-20 54L-27 56L-44 56Z"/>
<path fill="#dc7364" stroke="none" d="M-44 62Q-38 58-27 61Q-33 65-44 62Z"/>`
export const angel =
  '<circle r="150" fill="#ffe983" stroke="#ffaf32" stroke-width="8"/><circle r="137" fill="none" stroke="#fff9cc" stroke-width="7"/>' +
  mantle(ivory) +
  messenger +
  turban(ivory)
