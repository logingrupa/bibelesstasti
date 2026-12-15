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
import { crowd, figure, fist, oxHead, wind, robes } from './people.js'

import { head } from './faces.js'

const fallenSoldier = `<ellipse cx="0" cy="12" rx="165" ry="15" opacity=".52"/>
<path fill="#482636" d="M-78-20Q-21-76 21-45L55-37 84-59 114-48 141-17 163-11 156 2 115-4 86-27 56 1-4 7-96-1Z"/>
<path fill="#bb5033" d="M-74-26Q-1-76 50-37L27 2-17-1Z"/>
<path fill="#6a293c" stroke="none" d="M-34-35 42-38 7-25 29-20-9-13Z"/>
<path fill="url(#skin)" d="M-99-9-73-13-41-22-15 4 57 11 63 17-28 21-58 0-98 5Z"/>
<path fill="#b63532" d="M-109-26Q-77-43-67-11L-81 5-134 3-113-5Z"/>
<path fill="url(#gold)" d="M-51-40-29-50-8-16-29-8ZM6-49 14-50 12-6 2-6Z"/>
<path d="M-111-21-78-17M57-31 86-52 103-44M-31 6 7 11" fill="none" stroke="#f8a354" stroke-width="3"/>`
const runner = `<path fill="#221b37" d="M-20 62Q-47 86-54 132Q-79 128-106 145L-163 158-176 203-159 211-117 204-139 184Q-39 186-4 178L23 119Q69 153 105 145Q82 167 93 204L89 251 158 235 156 219 123 217Q129 179 158 143Q169 123 147 111L36 53Z"/>
<path fill="#f2a259" stroke="none" d="M-146 173-59 151-50 166-91 166-98 179ZM112 150 139 143 122 173 116 214 99 209Z"/>
<path fill="none" stroke="#ffe49a" stroke-width="4" d="M-141 163-133 184M-126 161-118 181M95 203 123 207M94 192 127 200M96 175 132 190"/>${place(wind, 89, -47, 0.83)}
<path fill="#f3a156" d="M-116 177-12 144-29 170-96 182Z"/><path fill="#ba5740" stroke="none" d="M62 105 148 116 156 135 118 136 132 126 86 119-16 154 12 106Z"/><path fill="#fcb16a" stroke="none" d="M52 96 130 112 86 111 57 104 20 124 31 109Z"/><path fill="#673447" d="M94 221Q114 231 127 218L157 222 162 231 96 241ZM-160 170-155 193-135 201-171 201Z"/>
<path fill="#107ba4" d="M-11-40 68-18 17 45 42 100-87 134-45 60Z"/>
<path fill="#5edfee" d="M-30 30 33 8 21 24-43 56Z"/>
<path fill="#ee9659" d="M18-13-83-24-145 52-125 71-71 17-11 20ZM25-10 56 50Q74 73 96 53L147-5 124-19 82 21 49-25Z"/>
<path fill="#215084" d="M-5-42-66-29-47 32-19 24-56 79 15 73 60-12Z"/>
<path fill="#125582" d="M-12 33-50 18-72 49-64 32-121 71-99 31-156 39-66-25Z"/>
<path fill="#4dccd6" stroke="none" d="M-5-23-61-12-97 17-75-20ZM-4 36-73 90-36 71-68 100-4 94Z"/>
<path fill="url(#etched)" stroke="none" d="M-102 21-4 4-44 24ZM-35 141 0 157-113 187ZM110 147 141 136 101 220Z"/>
${tilt(place(head('ehud', robes.ehud), 58, -67, 0.48, -1), 17, 58, -67)}
<path fill="#5edfee" d="M25-35-11 38 6 36 40-25Z"/>
<path fill="url(#gold)" d="M-39 49 15 37 19 54-45 67Z"/>
<path stroke-width="3" stroke="#fff1ab" d="M2 96-36 129-92 148M93 35 122 9"/>
${place(fist, 139, -16, 0.4)}${place(fist, -139, 65, 0.4, -1)}
`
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
    plane('near', tilt(place(runner, 411, 450, 1.27), -11)),
  horn: () =>
    burst(623, 356, '#ffd56d') +
    peak +
    plane('middle', crowd(7, 375, 711, 1.01)) +
    plane(
      'near',
      figure('ehud', 137, 429, 1.28, -1) +
        place(horn, 81, 26, 0.81) +
        '<path fill="url(#skin)" d="M113 725Q107 658 177 639L279 540 329 566 247 740Q209 809 113 725Z"/><path fill="#9a4438" stroke="none" d="M193 726 292 602 249 729 211 764 164 746Z"/><path fill="url(#gold)" d="M237 583 292 620 274 649 215 610Z"/>' +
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
    '<path fill="url(#wall)" d="M-40 579Q206 504 424 595L794 856 590 1040H-40Z"/><path fill="url(#etched)" d="M0 617 344 591 708 846 0 932Z"/>' +
    plane(
      'middle',
      tilt(place(banner, 0, 310, 0.69), 65, 362, 611) +
        place(fallenSoldier, 193, 591, 0.68) +
        place(fallenSoldier, 478, 659, 0.83, -1),
    ) +
    plane('near', tilt(place(fallenSoldier, 355, 738, 1.36), 4, 355, 773)) +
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
    peak +
    plane('middle', place(oxHead, 117, 535, 1.12) + place(oxHead, 685, 485, 1.13)) +
    plane('near', tilt(figure('shamgar', 363, 403, 1.23, 1, grip), 7)) +
    plane(
      'front',
      '<path d="M-65 806 865 584V1160H-65Z" fill="#6b3041" stroke="#ffe590" stroke-width="14"/><path fill="#d47541" stroke="none" d="M-65 829 865 607V766L451 828 305 949-81 965Z"/>' +
        place(fallenSoldier, 643, 702, 0.9, -1) +
        place(fallenSoldier, 318, 796, 1.26) +
        place(grain, 0, 274),
    ),
}
