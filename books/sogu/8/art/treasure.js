import { place, repeat, tilt } from '../../art/drawing.js'
import { glint } from '../../art/land.js'

export const crescent = `<path fill="none" stroke-width="16" d="M0 40V-34"/><path fill="none" stroke="#f3ad3d" stroke-width="8" d="M0 40V-34"/>
<path fill="url(#gold)" d="M-74-52A88 88 0 1 0 74-52A76 76 0 0 1-74-52Z"/>
<path fill="none" stroke="#fff3b0" stroke-width="6" d="M-74-20Q-66 58 0 72"/>
<circle cy="-46" r="13" fill="none" stroke-width="15"/><circle cy="-46" r="13" fill="none" stroke="#f3ad3d" stroke-width="7"/>`
export const earring = `<path fill="none" stroke="#3d1d2d" stroke-width="30" d="M-30-34A48 48 0 1 0 30-34"/>
<path fill="none" stroke="#f3ad3d" stroke-width="21" d="M-30-34A48 48 0 1 0 30-34"/>
<path fill="none" stroke="#fff0a0" stroke-width="6" d="M-42-12A46 46 0 0 0-14 40"/>`
const pendant = `<path fill="url(#gold)" d="M0-52Q46 0 0 58Q-46 0 0-52Z"/><path fill="#fff2a8" stroke="none" d="M-6-30Q-26 0-8 26Z"/>`

const letters = repeat(3, (row) =>
  repeat(
    6,
    (index) =>
      `<path d="M${-80 + index * 27 + row * 5} ${-34 + row * 27}l${index % 2 ? '10 10m-10 0l10-10' : '0 14m-6-8l12 0'}"/>`,
  ),
)
export const sherd = `<path fill="#c46f43" d="M-112-46L-34-74L84-58L118-4L86 66L-22 82L-96 48Z"/>
<path fill="#eaa364" stroke="none" d="M-100-40L-34-64L76-50L104-6L-30-2L-88 26Z"/>
<g fill="none" stroke="#3b1a2b" stroke-width="4">${letters}</g>`
export const stylus = `<path fill="#e7b465" d="M-16 28L-6 32L52-86L42-92Z"/><path d="M-16 28L-24 44L-6 32Z"/>`

const heap = repeat(26, (index) =>
  place(
    tilt(earring, index * 47, 0, 0),
    Math.sin(index * 2.4) * (150 - index * 4.4),
    Math.cos(index * 2.4) * 34 - index * 3.2,
    0.42 + (index % 3) * 0.06,
  ),
)
export const garment = `<path fill="#6d2b3f" d="M-392 34L-268-104L36-140L304-92L396 44L226 158L-88 178L-306 132Z"/>
<path fill="#c4553c" d="M-386 24L-262-110L38-146L300-98L390 34L222 144L-86 164L-300 120Z"/>
<path fill="#ec8a4b" stroke="none" d="M-350 20L-248-92L-60-116L-190-40L-222 44ZM270-78L356 28L236 90L250 10Z"/>
<path fill="none" stroke="#ffd37a" stroke-width="9" d="M-356 22L-250-94L38-128L290-84L362 30L214 124L-84 144L-286 104Z"/>`
export const collection = garment + place(heap, 0, 14)
export const falling = repeat(9, (index) =>
  place(tilt(earring, index * 61, 0, 0), 180 + ((index * 193) % 460), 250 + ((index * 127) % 330), 0.5),
)

const pan = `<path fill="none" stroke-width="5" d="M0-250L-104 0M0-250L104 0M0-250V-4"/>
<path fill="url(#gold)" d="M-122 0H122Q98 62 0 66Q-98 62-122 0Z"/>`
const weights = `<path fill="#7d7386" d="M-86 2Q-90-52-48-54Q-8-52-12 2ZM8 2Q2-66 50-68Q94-62 88 2Z"/>
<path fill="#c9bfbd" stroke="none" d="M-74-24Q-64-46-44-44L-60-30ZM22-32Q32-58 56-56L36-38Z"/>`
export const balance = `<path fill="#81432f" d="M-20 420L-13-250H13L20 420Z"/><path fill="#5b2a33" d="M-130 420H130L98 384H-98Z"/>
<path fill="#c17240" d="M-262-206L0-262L262-214L262-196L0-238L-262-188Z"/><circle cy="-250" r="22" fill="url(#gold)"/>
${place(place(heap, 0, -4, 0.56) + pan, -250, 54)}${place(weights + pan, 250, 44)}`
export const chain = repeat(9, (index) =>
  place(
    index % 2 ? place(crescent, 0, 20, 0.5) : place(pendant, 0, 0, 0.62),
    (index - 4) * 62,
    -((index - 4) ** 2) * 7,
  ),
)
export const purpleCloth = `<path fill="#5b1f54" d="M-250 60Q-210-70-90-52Q-10-98 80-52Q208-60 252 66Q120 110 0 94Q-130 116-250 60Z"/>
<path fill="#a64488" stroke="none" d="M-216 44Q-178-44-92-30L-150 48ZM-52-38Q8-74 62-34L10 58ZM104-28Q180-32 214 44L132 58Z"/>
<path fill="none" stroke="#ffcf6b" stroke-width="8" d="M-236 62Q-120 98 0 78Q120 94 238 66"/>`

export const ephod = `<path fill="#6b3037" d="M-18-330H18L24 330H-24Z"/><path fill="#4b2132" d="M-140 330H140L104 292H-104Z"/>
<path fill="#6b3037" d="M-150-300Q0-352 150-300L146-276Q0-326-146-276Z"/>
<path fill="url(#gold)" d="M-134-296L-74-314L-58-206H58L74-314L134-296L118-100Q142 40 164 214Q0 268-164 214Q-142 40-118-100Z"/>
<path fill="#b35c2b" stroke="none" d="M-104-90Q0-60 104-92L112-48Q0-20-110-46ZM-132 126Q0 172 134 124L144 176Q0 224-142 176Z"/>
<path fill="#742a4e" d="M-122-34Q0-4 122-36L126 6Q0 40-126 8Z"/>
<path fill="none" stroke="#fff1a2" stroke-width="6" d="M-96-276L-84-120M-92 40L-112 200M0 60V232M92 40L112 200M96-276L84-120"/>
${place(glint, -62, -160, 0.34)}${place(glint, 86, 90, 0.46)}`
