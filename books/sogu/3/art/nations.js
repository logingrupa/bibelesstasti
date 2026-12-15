import { banner, dusk, grain, sailboat, stones } from './scenery.js'
import { burst, city, dots, hills, jug, peak, trail } from '../../art/land.js'
import { place, plane, repeat, tilt } from '../../art/drawing.js'
import { head } from '../../art/faces.js'
import { robes, ehud, figure, portrait } from './people.js'
import { crowd, walker } from '../../art/figures.js'
import { raisedFist, restingHand, curvedFingers } from '../../art/hands.js'

const raised = `<path fill="#ae3729" d="M-89 126Q-155 73-192 142C-208 111-212 87-232 56L-304 98C-292 172-283 241-255 256Q-194 307-97 215Z"/>
<path fill="#631e35" stroke="none" d="M-299 109Q-268 171-247 177L-275 165C-258 207-223 196-194 147L-206 208Q-165 206-110 144Q-165 242-223 230L-194 240Q-260 286-274 213Z"/>
<path fill="#ed6b34" stroke="none" d="M-257 122L-226 86Q-220 126-200 149Q-233 138-233 115L-246 160ZM-177 146Q-146 99-102 129Q-135 123-162 166L-152 142-192 184Z"/>
<path fill="url(#skin)" d="M-330 18Q-325 57-298 114L-219 76Q-231 42-275-9Z"/>
<path fill="#ffd389" stroke="none" d="M-322 27L-299 46-289 83-308 78Z"/>
${tilt(place(raisedFist, -328, -54, 1.05), -22, -328, -54)}
<path fill="#633038" d="M-333 23Q-286 24-265-9L-226 48Q-255 88-310 84Z"/>
<path fill="url(#gold)" d="M-336 16Q-293 20-265-13L-258-2Q-284 31-331 29ZM-316 71Q-261 70-231 35L-221 51Q-246 88-311 89Z"/>
<path stroke="#ffbf5b" fill="none" stroke-width="2.6" d="M-323 39Q-283 41-255 10M-317 59Q-275 61-244 26M-302 48L-290 39-277 45-287 54ZM-271 36L-262 24-251 27"/>
<path stroke="#f59d58" stroke-width="3" fill="none" d="M-292 112Q-239 111-210 65M-250 115L-230 105M-168 125Q-138 98-106 115M-263 205Q-238 234-200 211"/>`
const scroll = `<path fill="#ffdfa1" d="M146 291Q430 365 659 252L680 628Q478 754 117 680Z"/><path fill="url(#etched)" d="M138 577 206 515 154 644 291 700 126 685Z" stroke="none"/><path fill="none" stroke="#cb7444" d="M164 338Q388 390 638 300L652 608Q440 697 148 654Z"/><path fill="#eda35d" stroke="none" d="M139 320Q341 409 645 293L654 248Z"/>
<path fill="url(#wall)" d="M132 249Q392 314 633 212Q709 205 681 271Q434 388 122 313Z"/>
<path fill="#b56135" d="M88 652Q416 735 652 636Q693 630 690 695Q431 798 79 718Z"/>
<ellipse cx="113" cy="279" rx="26" ry="33" fill="#803835"/><ellipse cx="84" cy="685" rx="27" ry="34" fill="#803835"/>
${repeat(6, (index) => `<path fill="none" stroke="#984539" stroke-width="10" stroke-dasharray="14 12 23 8 6 10 5 8" d="M195 ${389 + index * 42}q85 10 151 3m39-1 48-5m44-6 115-27"/>`)}`
const couple = `<path fill="#782639" d="M-220 494Q-154 83-62 30L-30-7 12 41Q28 298 97 430Z"/>
<path fill="url(#skin)" d="M-52-28Q-41-80 17-64Q47-52 44-18L54-4Q56 0 46 2Q45 33 12 29L3 26-11 60-47 41Z"/>
<path fill="#441f30" d="M-71 53Q-69-119 26-72Q54-59 52-32Q37-32 19-43Q22-35 33-33Q3-29-16 7L-25 51Z"/>
<path fill="#fff4be" d="M-165 303Q-132 146-102-13Q-52-126 43-71C-7-74 0-19-24 8L-35 48Q-20 132-62 177Z"/>
<path fill="#cd8159" stroke="none" d="M-144 231C-114 155-121-9-56-48Q-96 0-96 114Q-85 29-34-28Q-73 63-60 94L-44 69Q-59 140-144 231ZM-10-47 28-45-3-15-13 22-10 33-27 37Z"/>
<path stroke="url(#gold)" stroke-width="3" fill="none" d="M-144 252C-105 175-40 133-46 60S-20-64 18-68M-103 91Q-96-52-28-64"/><path stroke="#cc7c45" stroke-width="3" stroke-dasharray="2 6" fill="none" d="M-132 251C-92 173-30 129-39 60S-15-57 25-66"/>
<path fill="#fff3cd" stroke-width="1.5" d="M8-12Q20-23 36-16L31-9 24-7Z"/>
<path d="M21-16Q27-23 30-12L27-7 21-9ZM4-19Q19-32 37-22L19-24ZM44 8Q22 17 18 7L31 11Z" stroke-width="1.4"/>
<path fill="none" stroke="#862f37" stroke-width="1.7" d="M36-11 38 1 43-1M17-4 29-3M31 17 37 15"/>
<path fill="url(#gold)" d="M-1 0Q20 21-2 32Q-23 19-1 0ZM-38 48 10 69 21 52 7 100Z"/>
<path fill="#ac3951" d="M-86 106Q-39 34-2 94C1 183 49 270 41 422L-164 411Q-94 254-86 106Z"/>
<path fill="#6b223e" stroke="none" d="M-76 134Q-45 178-9 141Q-9 194-81 197L-27 192Q-69 228-131 351Q-98 277-90 191ZM-73 386Q-46 233-10 202Q-29 282-20 369Z"/><path fill="none" stroke="#f88f69" stroke-width="3" d="M-104 347Q-94 266-53 226M-9 233Q-18 278-9 319M-72 206Q-45 206-22 190"/><path fill="none" stroke="#ffe0a6" stroke-width="2" d="M12-3Q21 6 28 1M-22 28Q-14 40-2 40"/>
${tilt(place(portrait('servant'), 139, -22, 0.61), -6, 139, -22)}
<path fill="#ac3951" d="M-85 107Q-121 132-91 169C-74 191-45 195-9 174L-18 126Q-54 144-44 100Z"/>
<path fill="#74203f" stroke="none" d="M-82 116Q-88 159-30 137Q-52 166-82 149L-63 170-96 158Z"/>
<path fill="#b55635" d="M179 84Q219 123 172 162L99 182 80 135Q159 128 153 89"/>
<path fill="#793040" stroke="none" d="M160 107Q157 138 104 146L149 146 117 168Q183 156 177 102Z"/>
<path fill="url(#skin)" d="M-36 139Q-4 144 25 122L57 143Q36 172 14 166L-36 177Z"/>
${tilt(place(restingHand, 56, 151, 0.65), -8, 56, 151)}
${tilt(place(curvedFingers, 14, 146, 0.59), 27, 14, 146)}
<path fill="url(#gold)" d="M-44 134Q-28 151-38 182L-15 177Q-10 153-24 131ZM84 128Q101 150 94 185L118 180Q120 139 104 123Z"/>
<path stroke="#ffdd89" stroke-width="2" fill="none" d="M-72 109Q-72 129-48 131M-97 145Q-90 168-57 173M130 131Q160 125 165 93M124 170Q178 161 187 130"/>`
const lashes = repeat(
  8,
  (index) => `<path d="M${index * 110} 271l-122 208" stroke="#fff299" stroke-width="6"/>`,
)
const tree = `<path d="M-83 154Q8 88-50-194L-115-242-137-292-173-323-125-302-87-248-49-259-70-318-52-361-36-312-20-289-16-389 11-343 11-261 61-293 88-356 138-367 101-333 65-230 143-257 167-301 162-239 96-206 25-151 45 85 115 148Z"/>
<path fill="#d67444" stroke="none" d="M-35-198 3-139-31 93-64 122-23-54ZM-44-217-17-188-34-254 4-185 84-307 17-155 27 33-1-76ZM-65 114-4 67 21 45 13 113 73 135-13 111Z"/>`
const load = `<path fill="#f5b963" d="M-35-97Q-66-123-55-133L-21-150Q21-117 55-144L38-105C118-6 35 15-24 3Q-81-7-35-97Z"/><path fill="none" stroke="#863444" stroke-width="9" d="M-37-103Q4-98 39-106M11-95Q30-82 34-56M-20-93L-41-46"/>`
const child = `<path fill="url(#skin)" stroke-width="3" d="M-20-26C-13-50 23-39 21-20L15-1Q8 11 1 4L-6 13-18 6-14-2Q-22-5-21-13L-26-16Z"/>
<path d="M-21-22Q-33-36-16-40Q-11-54 2-47Q18-51 21-38Q35-31 18-11L10-21Q0-25-5-31Q-5-23-21-22Z"/>
<path stroke-width="2" stroke="#cf7944" fill="none" d="M-21-33Q-18-39-11-36Q-7-46 3-42M-12-29Q-4-38 7-34"/>
<path fill="#fff5c3" stroke-width="1.5" d="M-17-19Q-10-24-4-17Q-12-13-17-19Z"/><circle cx="-13" cy="-19" r="2.7" stroke="none"/>
<path stroke-width="2" fill="none" d="M-19-9Q-14-6-9-10M-18-23Q-12-28-4-23M9-15Q18-20 13-11"/>
<path fill="url(#skin)" stroke-width="3" d="M-45 8Q-63-7-79-27L-81-34Q-86-45-94-36L-96-25Q-81-1-57 18ZM19 36Q40 51 32 76Q26 82 32 83L31 90Q39 98 44 87Q53 51 31 27Z"/><path stroke-width="1.5" fill="none" d="M36 83L34 90M40 84L38 91M-85-27L-91-25"/>
<path fill="#ffcb64" stroke-width="3" d="M-16 3Q7-6 16 15L37 29Q30 42 21 43L9 31Q12 50 21 67Q-6 80-35 74Q-20 42-17 22L-35 30-58 5-44-11-24 8Z"/>
<path fill="#b3502c" stroke="none" d="M-16 14Q-2 31 11 27L9 39Q-13 36-16 14ZM-14 43Q-16 59-31 70Q-10 69-2 53L8 64 4 43Z"/>
<path fill="#9d513b" stroke-width="3" d="M-27 73L-16 73Q-18 91-35 118L-46 111Q-30 98-27 73ZM3 73L14 71Q26 87 22 113L10 112Q14 91 3 73Z"/>
<path fill="none" stroke-width="7" d="M-33 118L-51 111M23 114L6 114"/>
<path fill="none" stroke-width="2.5" d="M-20 42L13 40M-52 3L-32 24M17 37L31 26"/>`
const kneeling = `<path fill="#672039" d="M-94 64Q-97 15-53 2Q-4-48 38-17L76 46H14Q7 67-14 68Z"/>
<path fill="#b34b33" d="M-87 53Q-104 23-58 5L-9-24Q13-33 35-20L15 25Q-26 13-38 39L-26 55Z"/>
<path fill="#733044" stroke="none" d="M-73 28Q-50 13-29 12L-48 25Q-5 4 22 17L-8-7Q-44 0-73 28Z"/>
<path fill="none" stroke="#f59d63" stroke-width="2.5" d="M-84 30Q-73 10-53 10M-76 43Q-55 35-46 40M-52 4Q-20 1-13 22M-46 0Q-16-3-7 19"/>
${tilt(place(head('servant', robes.servant), 46, -7, 0.27, -1), 48, 46, -7)}
<path fill="#fad78e" d="M65-26Q44-57 8-29Q-17-10-60 2Q-29 9-8 3Q13-4 38-26Z"/>
<path fill="#ac5841" stroke="none" d="M-37 3Q-6-2 19-24L1-5Z"/>
<path fill="url(#skin)" d="M3 19L24 25Q35 41 51 51Q65 49 85 56L79 69Q46 73 32 67Q8 58-8 43Z"/>
${place(restingHand, 91, 62, 0.18, -1)}
<path fill="#a43532" d="M-12 30Q-7-11 20 1Q35 7 39 30L15 56Q4 54-12 30Z"/>
<path stroke="#ffb76d" stroke-width="2.8" fill="none" d="M-2 26Q-1 6 13 5M10 50Q21 27 37 26M6 44Q14 28 35 21"/>`
const army = repeat(4, (index) => place(banner, 70 + index * 148, 225 + index * 22, 0.5))
const parent =
  walker('#bc4032', 'M5 18L21 20Q20 47 35 67L25 77Q2 54 5 18Z') +
  tilt(place(curvedFingers, 33, 77, 0.23), -34, 33, 77)
const neighbor = walker('#23827f', 'M3 16L21 15Q22 51-22 31L-20 21 3 25Z') + place(restingHand, -27, 25, 0.13)
const carrier =
  walker('#ae4827', 'M3 19Q13 38 29 10L45-22 31-28 18-5Z') +
  tilt(place(curvedFingers, 41, -29, 0.2), 17, 41, -29)
export const nations = {
  three: () =>
    burst(510, 480, '#ffb23b', 17) +
    plane('middle', figure('othniel', 142, 645, 1.22) + figure('shamgar', 672, 401, 1.22, -1)) +
    plane('near', place(ehud(), 453, 587, 1.29)),
  road: () =>
    peak +
    trail +
    plane('middle', crowd(6, 140, 453, 0.64)) +
    plane('near', place(parent, 611, 422, 2.4) + place(child, 551, 664, 1.51, -1)),
  coast: () =>
    '<path fill="url(#sea)" d="M0 377H800V1000H0Z"/>' +
    plane(
      'middle',
      repeat(5, (index) => place(sailboat, 65 + index * 137, 417 + Math.sin(index * 3) * 25, 0.38)),
    ) +
    plane('near', tilt(place(sailboat, 432, 695, 1.78), -10)) +
    plane(
      'front',
      repeat(
        8,
        (index) =>
          `<path fill="none" stroke="#fffccc" stroke-width="6" d="M${index * 112 - 45} ${762 - index * 11}q57 28 120-7"/>`,
      ),
    ),
  tablets: () => burst(386, 471, '#ffe381') + dots + plane('near', tilt(scroll, -9)),
  village: () =>
    place(city, 100, 130, 0.72) +
    plane('middle', place(neighbor, 295, 549, 1.55, -1) + place(parent, 515, 514, 1.7)) +
    plane('near', place(jug, 411, 610, 1.04)) +
    plane('front', place(jug, 114, 740, 1.77)),
  feast: () =>
    dusk +
    burst(413, 490, '#f9a046') +
    dots +
    plane('near', place(couple, 318, 455, 1.69)) +
    plane(
      'front',
      repeat(
        21,
        (index) =>
          `<path fill="${index % 2 ? '#ffcd58' : '#c72f3c'}" d="M${(index * 47) % 800} ${172 + ((index * 83) % 496)}q13-31 35-19-3 26-35 19Z"/>`,
      ),
    ),
  grove: () =>
    peak +
    plane('middle', place(tree, 525, 650, 1.27) + place(stones, 225, 700, 1.48)) +
    plane('near', place(kneeling, 372, 671, 1.68, -1)) +
    plane('front', lashes),
  tribute: () =>
    hills +
    trail +
    plane('middle', army) +
    plane(
      'near',
      repeat(4, (index) =>
        place(place(load, 55, 18, 0.63) + carrier, 95 + index * 167, 520 + index * 48, 0.86 + index * 0.38),
      ),
    ),
  othniel: () =>
    burst(431, 430, '#ffca4f') + dots + plane('near', tilt(figure('othniel', 547, 417, 1.24, 1, raised), -9)),
  dawn: () =>
    hills +
    plane('middle', army + crowd(14, 2, 557, 1.16)) +
    peak +
    plane('near', tilt(place(banner, 291, 633, 0.64), 71, 506, 731)) +
    plane('front', tilt(figure('othniel', 199, 530, 0.94, -1), 12)),
  peace: () =>
    place(city, 208, 198, 0.56) +
    plane('near', place(child, 598, 612, 0.97) + place(parent, 471, 485, 1.26)) +
    plane('front', grain),
}
