import {
  banner,
  burst,
  dots,
  dusk,
  grain,
  hills,
  horn,
  palm,
  peak,
  place,
  plane,
  repeat,
  river,
  stones,
  tilt,
  trail,
} from './scenery.js'
import { crowd, figure, fist, oxHead, wind } from './people.js'

const runner = `<path fill="#221b37" d="M-20 62-35 137-161 169-159 211-113 212-136 190-4 178 23 119 105 145 89 251 158 235 156 219 123 217 159 126 36 53Z"/>
<path fill="#f3a156" d="M-116 177-12 144-29 170-96 182ZM117 150 102 221 118 216 141 140Z"/>
<path fill="#107ba4" d="M-11-40 68-18 17 45 42 100-87 134-45 60Z"/>
<path fill="#5edfee" d="M-30 30 33 8 21 24-43 56Z"/>
<path fill="#ee9659" d="M18-13-83-24-145 52-125 71-71 17-11 20ZM25-10 56 50 89 58 147-5 124-19 82 21 49-25Z"/>
<path fill="#215084" d="M-5-42-66-29-47 32-19 24-56 79 15 73 60-12Z"/>
<path fill="#faab57" d="M26-24 31-87 89-92 103-45 84-45 73-25Z"/>
<path d="M22-73 54-73 68-34 90-37 74-11 32-27ZM72-64 91-63 81-54Z"/>
<path fill="#278ab6" d="M17-64Q-4-130 67-121L103-86Z"/>
<path fill="#3fdad4" d="M12-78Q52-111 100-94L106-82Q50-93 14-63Z"/>
<path fill="#5edfee" d="M25-35-11 38 6 36 40-25Z"/>
<path fill="url(#gold)" d="M-39 49 15 37 19 54-45 67Z"/>
<path stroke-width="3" fill="#ffffdd" d="M70-66 89-66 80-59Z"/>
<path stroke-width="3" stroke="#fff1ab" d="M79-32 89-31M2 96-36 129-92 148M93 35 122 9"/>
${place(fist, 139, -16, 0.4)}${place(fist, -139, 65, 0.4, -1)}
${place(wind, 42, -55, 0.76)}`
const ripples = repeat(
  19,
  (index) =>
    `<path fill="none" stroke="#ffe8b1" stroke-width="5" d="M${((index * 119) % 806) - 43} ${602 + ((index * 47) % 283)}q32 13 80-3"/>`,
)
const flood = '<path fill="url(#sea)" d="M0 520Q331 427 800 513V1000H0Z"/>'
const grip = `<path fill="#314e3a" d="M112 108Q191 83 234 276L156 328 57 202Z"/>
<path fill="#b95a36" d="M225 229Q250 337 158 323L-49 241-10 160Z"/>
<path fill="#ffbf70" stroke="none" d="M210 258 104 244 140 261-12 201 27 188Z"/>
<path fill="url(#gold)" d="M-4 262 36 174 72 187 38 281Z"/>
<path fill="#a34929" d="M-315 451 314-172 334-150-298 470Z"/>
<path fill="none" stroke="#ffc36d" stroke-width="6" d="M-299 449 315-158"/>
${tilt(place(fist, -43, 193, 1.08), 45, -43, 193)}`
export const escape = {
  escape: () =>
    hills +
    trail +
    plane('middle', place(stones, 126, 687, 1.72) + place(stones, 282, 585, 1.06)) +
    plane(
      'front',
      repeat(
        13,
        (index) =>
          `<path stroke="none" fill="#ffda91" d="M0 ${330 + index * 39}l${103 + index * 24}-40-420 71Z"/>`,
      ),
    ) +
    plane('near', tilt(place(runner, 434, 414, 1.27), -11)),
  horn: () =>
    burst(623, 356, '#ffd56d') +
    peak +
    plane('middle', crowd(7, 375, 711, 1.01)) +
    plane(
      'near',
      figure('ehud', 137, 429, 1.28, -1) +
        place(horn, 108, 32, 0.81) +
        '<path fill="#ce6c45" d="M118 718 279 540 329 566 211 776Z"/><path fill="url(#gold)" d="M237 583 292 620 274 649 215 610Z"/>' +
        tilt(place(fist, 314, 558, 0.88), -75, 314, 558) +
        '<path fill="none" stroke="#fff7a4" stroke-width="10" d="M588 319Q692 353 758 430M563 360Q667 396 713 466"/>',
    ),
  fords: () =>
    hills +
    flood +
    place(palm, 28, 604, 0.91) +
    plane('middle', crowd(10, 52, 492, 1.43)) +
    plane(
      'near',
      repeat(
        8,
        (index) =>
          `<ellipse cx="${720 - index * 104}" cy="${556 + index * 35}" rx="71" ry="25" fill="url(#wall)"/>`,
      ) + ripples,
    ) +
    plane('front', figure('ehud', 173, 592, 0.92, -1)),
  empty: () =>
    river +
    plane('middle', tilt(place(banner, 0, 310, 0.69), 65, 362, 611) + ripples) +
    plane('front', place(palm, 41, 860, 1.12)),
  harvest: () =>
    dusk +
    burst(409, 403, '#f99340') +
    place('<circle stroke="none" fill="#ffec9d" r="172"/>', 409, 411) +
    hills +
    trail +
    plane('middle', place(grain, 0, -94)) +
    plane('front', place(grain, -80, 33, 1.24)),
  shamgar: () =>
    burst(316, 438, '#ffb037', 41) +
    dots +
    plane('middle', place(oxHead, 127, 566, 1.31) + place(oxHead, 672, 497, 1.23)) +
    plane('near', tilt(figure('shamgar', 363, 403, 1.23, 1, grip), 7)) +
    plane('front', place(grain, 0, 158)),
}
