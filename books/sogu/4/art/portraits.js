import { place } from '../../art/drawing.js'

export const iris = `<circle r="6.3" fill="#351c26"/><path fill="#98512d" d="M-5 1Q0 6 5 0Q1 10-5 1Z"/><circle r="3.6" fill="#211626"/><circle cx="-2" cy="-2" r="1.8" fill="#fff9dc"/>`

export function eyes(look, style) {
  const wide = style === 'shock'
  const lashes = style === 'lashes'
  return `<g stroke="none">
<path fill="#fff0d6" d="${wide ? 'M-69 1Q-61-13-49 2Q-58 13-69 1M-29 1Q-13-16 0 0Q-14 15-29 1' : 'M-69 1Q-60-9-49 2Q-60 10-69 1M-29 1Q-16-11 0-1Q-13 10-29 1'}"/>
${place(iris, -59 + look, 0.6, 0.8)}${place(iris, -14 + look, 0, wide ? 1 : 0.93)}
<path fill="#301828" d="${wide ? 'M-70 2Q-63-16-48 2Q-61-10-70 2M-31 2Q-15-20 3 2Q-14-12-31 2' : 'M-70 2Q-61-12-48 2Q-58-6-70 2ZM-30 2Q-17-13 2 0Q-14-8-30 2'}"/>
${lashes ? '<path fill="#301828" d="M-72-4Q-69-2-65-5L-61-4L-67 3ZM-16-5Q1-3 5-7Q3-2-2 1Z"/>' : ''}
<path fill="none" stroke="#7e3731" stroke-width="1.3" d="M-67 3Q-62 7-55 5M-24 4Q-11 10-2 0"/>
</g>`
}

const deborahBrows = `<path d="M-72-16Q-65-24-49-16Q-46-14-49-11Q-63-18-72-16M-32-12C-27-19-4-27 9-15C-10-21-19-12-29-10Q-33-9-32-12"/>
<path fill="none" stroke="#9d4d40" stroke-width="1.3" d="M-24 10Q-13 14-6 10M2 5L9 4M2 7L7 9M-65 9L-60 10M-22-29Q-10-32-3-30"/>`
const jaelBrows = `<path d="M-72-12Q-69-24-49-14L-47-10Q-66-18-72-12M-31-9Q-14-27 11-13Q-5-17-19-10Q-29-5-31-9"/>`
function lips(mood) {
  if (mood === 'solemn')
    return '<path fill="#9d3638" d="M-54 49Q-43 41-36 45Q-29 41-15 49Q-32 58-54 49"/><path fill="#532032" d="M-54 49Q-36 44-15 49Q-36 48-54 49"/>'
  const speaking = mood === 'speaking'
  const mouth = speaking
    ? 'M-53 47Q-46 44-39 44L-35 45Q-29 42-16 47Q-37 68-53 47'
    : 'M-54 45Q-48 46-40 44L-36 45Q-31 42-23 45L-14 44Q-35 62-54 45'
  return `<path fill="#a6373b" d="${mouth}"/>
<path fill="#ed7660" d="M-49 48Q-37 52-20 47Q-36 59-49 48"/>
<path fill="#562030" d="${speaking ? 'M-52 47Q-34 44-17 47Q-35 57-52 47' : 'M-55 44Q-44 47-37 46Q-24 46-14 43Q-29 52-49 47Z'}"/>
${speaking ? '<path fill="#ffe7c0" d="M-48 47Q-35 45-22 47Q-34 50-48 47"/>' : ''}
<path fill="#ffc28e" d="M-42 50L-32 51Q-39 53-42 50"/>
`
}
function expression(deborah, mood) {
  return `<g stroke="none">
${deborah ? deborahBrows : jaelBrows}
<path fill="#9a4438" d="M-69-7Q-57-16-48-1Q-58-10-69-7M-31 0Q-18-17 3-8Q-15-13-31 0M-37-4Q-38 12-45 21Q-51 26-44 27L-34 28Q-28 25-27 22Q-24 29-34 31Q-40 34-48 28Q-52 26-48 21Q-42 14-37-4"/>
<path fill="#ffe5ae" d="M-40 4Q-42 18-40 22L-48 24Q-43 18-40 4M-23 15Q-2 13 9 8Q1 17-23 15M-43 60Q-35 59-26 60Q-34 66-43 60"/>
<path fill="#5c2430" d="M-39 30Q-34 25-30 28L-35 29L-39 31M-48 26L-43 29Q-49 29-48 26"/>
${eyes(mood === 'solemn' ? -4 : -3, 'lashes')}
${lips(mood)}
</g>`
}
export function portrait(deborah, mood) {
  const jaw = deborah
    ? 'C-74 32-64 50-57 63C-44 88-31 88-13 79Q20 64 30 30'
    : 'C-74 28-68 45-57 58C-35 87-29 88-6 72Q24 52 30 30'
  return `<defs>
<radialGradient id="complexion" cx=".28" cy=".41" r=".73"><stop stop-color="#ffdc9d"/><stop offset=".48" stop-color="${deborah ? '#efa066' : '#db885c'}"/><stop offset=".83" stop-color="#ad4e3d"/><stop offset="1" stop-color="#77323b"/></radialGradient>
<radialGradient id="blush"><stop stop-color="#de5845" stop-opacity=".6"/><stop offset="1" stop-color="#d64538" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#skin)" d="M-23 54Q-12 104-64 115L-22 158L82 104Q24 92 37 24Z"/>
<path fill="#802d33" stroke="none" d="M-22 61L32 32Q28 69-22 97Z"/>
<path fill="url(#complexion)" stroke-width="3.2" d="M-68-51Q-76-28-73-14Q-70-8-73 6${jaw}C48 39 61-16 37-6L28-56Q-14-93-68-51Z"/>
<g stroke="none">
<ellipse fill="url(#blush)" cx="-5" cy="24" rx="29" ry="17"/>
<path fill="#8a3440" opacity=".53" d="M-72-29Q-32-39-21-56Q-6-31 15-23L29 6L34-33L-10-75L-62-57Z M-34 79Q6 63 18 28Q14 39-2 43Q18 32 28 7L30 28Q17 64-34 79"/>
<path fill="#ffe9ad" opacity=".72" d="M-67-25Q-41-32-27-46Q-26-35-43-23Q-56-26-67-25M-68 14Q-61 16-57 14L-66 20Z"/>
<path fill="#9a3937" d="M34 12C38-8 53-6 41 16Q44-2 34 12M33 16Q42 11 36 23Z"/>
</g>
${expression(deborah, mood)}
<path fill="#321b29" stroke-width="2" d="M-76-16C-91-52-54-98-6-90C64-93 73-43 44-9Q34-8 29 9Q27-13 10-23Q-8-31-20-56Q-29-37-59-34Q-75-31-76-16Z"/>
<path fill="#6c3540" stroke="none" d="M-76-32Q-64-60-28-65Q-45-48-62-45L-44-48Q-69-40-76-32M-10-62Q-1-36 25-30Q9-39 8-47Q18-36 35-33Q16-57-10-62"/>
<path fill="none" stroke="#a2513a" stroke-width="1.8" d="M-74-37Q-57-44-42-55M-6-55Q9-33 25-30"/>
<path fill="none" stroke="#42202b" stroke-width="2" d="M-19-58Q-25-37-53-33M11-29Q32-16 24 6Q22 15 26 19"/>`
}
