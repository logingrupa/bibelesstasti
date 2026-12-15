import { banner, dusk, grain, horn, stones } from './scenery.js'
import { burst, dots, hills, palm, peak, river, trail } from '../../art/land.js'
import { place, plane, repeat, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { figure, oxHead, wind, robes } from './people.js'
import { grasp, raisedFist, curvedFingers, restingHand } from '../../art/hands.js'
import { head } from '../../art/faces.js'

const fallenSoldier = `<ellipse cx="0" cy="12" rx="165" ry="15" opacity=".52"/>
<path fill="#482636" d="M-78-20Q-21-76 21-45L55-37Q83-80 114-48L141-17Q174-12 156 2L115-4 86-27Q70 5 42 5L-96 2Z"/>
<path fill="#bb5033" d="M-74-26Q-1-76 50-37Q43-8 27 2L-17-1Z"/>
<path fill="#6a293c" stroke="none" d="M-34-35Q4-27 44-40L7-25 29-20-9-13Z"/>
<path fill="#d87843" d="M55-30Q80-66 100-50L136-13 119-8Q95-29 87-33L68-14Z"/>
<path fill="none" stroke="#ffb069" stroke-width="2.5" d="M110-12L131-22M116-7L135-16M23-34L12-17M80-46Q90-53 96-45"/>
<path fill="url(#skin)" d="M-99-9Q-67-11-41-22L-15 4Q6 5 31 12L27 22Q-27 28-58 0L-98 5Z"/>
${place(restingHand, 38, 16, 0.16, -1)}<path fill="#913a3c" d="M-58-32Q-37-39-15-9L-32 13-65-5Z"/><path fill="none" stroke="#fdbe6a" stroke-width="2" d="M-47 4L-27-15M-39 7L-22-11"/>
${tilt(place(head('servant', robes.servant, 'closed'), -88, -14, 0.25), -96, -88, -14)}
<path fill="url(#gold)" d="M-51-40-29-50-8-16-29-8ZM6-49 14-50 12-6 2-6Z"/>
<path d="M-28 4Q-17 12 7 11" fill="none" stroke="#f8a354" stroke-width="3"/>`
const runner = `<path fill="#221b37" d="M-20 62Q-47 86-54 132Q-79 128-106 145L-163 158-176 203-159 211-117 204-139 184Q-39 186-4 178L23 119Q69 153 105 145Q82 167 93 204L89 251 158 235 156 219 123 217Q129 179 158 143Q169 123 147 111L36 53Z"/>
<path fill="#f2a259" stroke="none" d="M-146 173-59 151-50 166-91 166-98 179ZM112 150 139 143 122 173 116 214 99 209Z"/>
<path fill="none" stroke="#ffe49a" stroke-width="4" d="M-141 163-133 184M-126 161-118 181M95 203 123 207M94 192 127 200M96 175 132 190"/>${place(wind, 89, -47, 0.83)}
<path fill="#f3a156" d="M-116 177-12 144-29 170-96 182Z"/><path fill="#ba5740" stroke="none" d="M62 105 148 116 156 135 118 136 132 126 86 119-16 154 12 106Z"/><path fill="#fcb16a" stroke="none" d="M52 96 130 112 86 111 57 104 20 124 31 109Z"/><path fill="#673447" d="M94 221Q114 231 127 218L157 222 162 231 96 241ZM-160 170-155 193-135 201-171 201Z"/>
<path fill="#107ba4" d="M-11-40L68-18Q29 19 17 45L42 100Q-18 129-87 134Q-49 90-45 60Z"/>
<path fill="#5edfee" d="M-30 30 33 8 21 24-43 56Z"/>
<path fill="#ee9659" d="M18-13Q-68-46-93-11L-133 41-117 58Q-90 42-71 17L-11 20ZM25-10Q57 102 101 49L136 6 115-11 82 21 49-25Z"/>
<path fill="#215084" d="M-5-42Q-35-45-72-25L-47 32-19 24Q-43 50-56 79L15 73Q25 37 60-12Z"/>
<path fill="#125582" d="M-12 33Q-36 11-68 44L-65 25Q-99 33-134 20Q-101 13-86-8L-110-4Q-70-53-16-26Z"/>
<path fill="#4dccd6" stroke="none" d="M-5-23Q-46-27-97 17Q-77-20-45-23ZM-14 65Q-41 74-73 110L-36 93-68 120Q-13 108 7 75Z"/><path stroke="#f7be63" stroke-dasharray="3 5" stroke-width="2.4" fill="none" d="M-58 121Q-19 118 36 95M-8 34Q14 10 30-28"/>
<path fill="url(#etched)" stroke="none" d="M-102 21-4 4-44 24ZM-35 141 0 157-113 187ZM110 147 141 136 101 220Z"/>
${tilt(place(head('ehud', robes.ehud), 58, -67, 0.48, -1), 17, 58, -67)}
<path fill="#5edfee" d="M25-35Q12 1-22 41L-1 36Q18 20 40-25Z"/>
<path fill="url(#gold)" d="M-39 49 15 37 19 54-45 67Z"/>
<path stroke-width="3" stroke="#fff1ab" d="M2 96-36 129-92 148M93 35 122 9"/>
${tilt(place(raisedFist, 139, -16, 0.38), 43, 139, -16)}
${tilt(place(raisedFist, -139, 65, 0.37, -1), -136, -139, 65)}
<path fill="url(#gold)" stroke-width="3" d="M107-7Q113 5 131 15L123 25Q105 18 98 0ZM-134 39L-124 27-102 48-114 60Z"/>
<path fill="#1e6e91" stroke-width="3" d="M27-11Q54-39 79 7L48 35Z"/><path stroke="#78e4d7" fill="none" stroke-width="3" d="M47 24L72 4M-75-11Q-54-23-33-22"/>`
const ripples = repeat(
  19,
  (index) =>
    `<path fill="none" stroke="#ffe8b1" stroke-width="5" d="M${((index * 119) % 806) - 43} ${602 + ((index * 47) % 283)}q32 13 80-3"/>`,
)
const flood = '<path fill="url(#sea)" d="M0 520Q331 427 800 513V1000H0Z"/>'
const grip = `<path fill="#38654d" d="M116 101C196 77 219 184 234 260L144 313 71 195Z"/>
<path fill="#739160" stroke="none" d="M131 106Q194 97 215 210Q181 131 124 120L156 123Z"/>
<path fill="#1a3540" stroke="none" d="M150 128Q187 168 177 212L193 188 214 252 143 270 114 184Z"/>
<path fill="url(#skin)" d="M215 228C264 313 211 353 141 320Q75 278-32 224L-2 176Q49 210 105 213Q182 219 215 228Z"/>
<path fill="#8f3839" stroke="none" d="M9 235Q113 258 145 295L131 275Q175 312 216 280Q211 337 158 322Z"/>
<path fill="#ffc579" stroke="none" d="M33 200C83 232 130 207 182 243L136 235 146 245Q109 231 75 235Z"/>
<path fill="#245045" d="M148 197Q210 214 224 173L242 232Q217 269 139 237Z"/>
<path fill="none" stroke="#ecc778" stroke-width="4" d="M148 229Q216 257 238 225M146 215Q213 237 231 203M165 265Q191 278 218 265"/>
<path fill="#a34929" d="M-315 451 314-172 334-150-298 470Z"/>
<path fill="none" stroke="#ffc36d" stroke-width="6" d="M-299 449 315-158"/>
${tilt(place(grasp, -43, 193, 1.08, -1), 39, -43, 193)}
<path fill="#4a2835" d="M-24 250Q10 229 15 177L69 204Q64 253 36 281Z"/>
<path fill="url(#gold)" d="M-24 248Q8 222 10 174L25 182Q20 234-10 257ZM24 272Q53 235 54 196L71 202Q69 248 38 282Z"/>
<path fill="none" stroke="#ffc070" stroke-width="3" d="M3 252Q29 223 33 193M16 258Q39 231 45 199"/>`
const hornArm = `<path fill="#1d5e80" d="M43 634Q86 565 151 604Q204 630 209 706L132 769Q44 737 43 634Z"/>
<path fill="#3892a8" stroke="none" d="M53 654Q106 570 172 632Q131 610 92 643L121 635Z"/>
<path fill="url(#skin)" d="M114 719C107 658 177 639 214 620L275 549 324 585C294 643 277 695 242 739Q185 812 114 719Z"/>
<path fill="#9a4438" stroke="none" d="M160 742Q214 746 262 650L259 680 279 656Q240 779 160 742Z"/>
<path fill="#ffcf82" stroke="none" d="M134 683Q157 647 216 633L239 643 193 655 208 644Z"/>
${place(curvedFingers, 314, 553, 1.05)}
<path fill="#193659" d="M254 558Q284 593 318 596L289 650Q244 647 211 613Z"/>
<path fill="url(#gold)" d="M256 556Q278 584 320 589L313 604Q272 599 247 566ZM218 599Q259 634 297 634L289 651Q241 647 208 612Z"/>
<path fill="none" stroke="#ffca7e" stroke-width="3" d="M245 577Q261 599 301 610M234 593Q261 615 296 621"/>`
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
        hornArm +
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
