import { place, repeat, tilt } from '../../art/drawing.js'
import { glint } from '../../art/land.js'
import { grip } from './arms.js'

const curl = `<path fill="#ffe5ae" stroke-width="2.6" d="M-50 13Q-63-14-38-27Q-7-51 11-27Q43-32 44-4Q63 20 24 31Q7 51-9 29Q-47 41-50 13Z"/>
<path fill="#d08e6b" stroke="none" d="M-44 4Q-25 30-7 12Q18 34 37 2L38 19L19 26L11 36L-11 24L-32 26Z"/>
<path fill="none" stroke="#fff9db" stroke-width="10" d="M-36-8Q-29-24-11-18Q2-31 16-17"/>`
export const fleece =
  `<path fill="#f3c593" d="M-257-31Q-117-148 124-82L273-16L176 103L-127 90Z"/>` +
  repeat(4, (row) =>
    repeat(7 + row, (column) =>
      place(
        curl,
        (column - 3 - row * 0.5) * 54,
        -74 + row * 49 + Math.sin(column * 5) * 13,
        0.91 + ((row + column) % 3) * 0.16,
      ),
    ),
  )
const drop = `<path fill="#66d0da" stroke="#305674" stroke-width="2" d="M0-23Q25 4 9 12Q-4 22-12 9Q-19 0 0-23Z"/><circle fill="#fff" stroke="none" r="5" cx="-5" cy="1"/>`
export const dew =
  repeat(51, (index) =>
    place(drop, (index * 173) % 792, 547 + ((index * 97) % 295), 0.44 + (index % 8) * 0.087),
  ) +
  repeat(12, (index) => place(glint, (index * 137) % 800, 561 + ((index * 41) % 241), 0.12 + index * 0.024))
const bowl = `<path fill="#a34631" d="M-208-13Q-165 132-82 129L-73 150H73L80 130Q180 91 208-13Z"/>
<path fill="#ffb553" stroke="none" d="M-171 31Q-96 81 129 41Q50 81-83 70L-41 111Q-111 111-171 31Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="10" d="M-135 93Q0 141 140 87"/>
<ellipse cy="-9" rx="211" ry="62" fill="#ffdf91"/>
<ellipse cy="-8" rx="193" ry="49" fill="#2f91ac"/>
<path fill="#7ee0d9" stroke="none" d="M-181-9Q-78 3 114-41L37-14L169 0Q133 34-28 34L56 9L-148 16Z"/>
<ellipse cy="-7" rx="85" ry="22" fill="none" stroke-width="6" stroke="#fffbd7"/>`
const squeeze =
  `<path fill="#ed985e" d="M-4-23L138-74L165-4L3 25"/>
<path fill="#ffd197" stroke="none" d="M2-20L108-59L77-41L4-12Z"/>
<path fill="#a34037" stroke="none" d="M0 13L135-35L140-5L0 24Z"/>
<path fill="#158a90" d="M110-74L302-154L319-5L141 14Z"/>
<path fill="#18405a" stroke="none" d="M144-66L197-51L179-78L270-47L152 4Z"/>
<path fill="#ffbe56" d="M111-75L129-83L160 12L141 14Z"/>` + grip(0, 0, 1.05)
export const wringing =
  place(bowl, 400, 666) +
  `<path fill="#74d2de" stroke="#296392" d="M354 398Q387 460 367 518L396 590L393 665L423 674L404 562L427 440Z"/>
<path fill="none" stroke="#fffbd9" stroke-width="7" d="M392 489L388 531L401 579M404 618L406 653M353 661Q403 683 450 648"/>` +
  repeat(12, (index) =>
    place(drop, 280 + ((index * 113) % 228), 464 + index * 15, 0.54 + (index % 4) * 0.11),
  ) +
  place(tilt(fleece, 12, 0, 0), 408, 363, 0.81) +
  place(tilt(squeeze, -11, 0, 0), 133, 312, 1.5, -1) +
  place(tilt(squeeze, 8, 0, 0), 674, 397, 1.5) +
  place(glint, 473, 661, 0.62)
