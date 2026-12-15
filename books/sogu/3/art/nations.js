import {
  banner,
  burst,
  city,
  dots,
  dusk,
  grain,
  hills,
  jug,
  peak,
  place,
  plane,
  repeat,
  sailboat,
  stones,
  tilt,
  trail,
} from './scenery.js'
import { crowd, ehud, figure, fist, walker, portrait } from './people.js'

const raised = `<path fill="#ba3830" d="M-83 111Q-131 75-184 116L-268-22-343 15-260 260Q-186 340-82 219Z"/>
<path fill="#6c1e39" stroke="none" d="M-200 253-226 158-159 216-97 155-102 235Z"/>
<path fill="url(#gold)" d="M-315 116-332 68-236 17-209 63Z"/>
<path fill="url(#skin)" d="M-326 67-362-14-289-50-237 22Z"/><path fill="#f16f36" stroke="none" d="M-269 143-220 102-183 159-161 131-127 169-144 218-201 173-216 189Z"/>${place(fist, -336, -59, 1.05, -1)}`
const scroll = `<path fill="#ffdfa1" d="M146 291Q430 365 659 252L680 628Q478 754 117 680Z"/><path fill="url(#etched)" d="M138 577 206 515 154 644 291 700 126 685Z" stroke="none"/><path fill="none" stroke="#cb7444" d="M164 338Q388 390 638 300L652 608Q440 697 148 654Z"/><path fill="#eda35d" stroke="none" d="M139 320Q341 409 645 293L654 248Z"/>
<path fill="url(#wall)" d="M132 249Q392 314 633 212Q709 205 681 271Q434 388 122 313Z"/>
<path fill="#b56135" d="M88 652Q416 735 652 636Q693 630 690 695Q431 798 79 718Z"/>
<ellipse cx="113" cy="279" rx="26" ry="33" fill="#803835"/><ellipse cx="84" cy="685" rx="27" ry="34" fill="#803835"/>
${repeat(6, (index) => `<path fill="none" stroke="#984539" stroke-width="10" stroke-dasharray="14 12 23 8 6 10 5 8" d="M195 ${389 + index * 42}q85 10 151 3m39-1 48-5m44-6 115-27"/>`)}`
const couple = `<path fill="#782639" d="M-169 318Q-154 83-62 30L-30-7 12 41 45 235Z"/>
<path fill="url(#skin)" d="M-52-28Q-41-80 17-64L41-44 44-18 55-2 45 3 39 22 17 30 3 26-11 60-47 41Z"/>
<path fill="#441f30" d="M-71 53Q-69-119 26-72L58-38 13-38-16 7-25 51Z"/>
<path fill="#fff4be" d="M-165 303Q-132 146-102-13Q-52-126 43-71C-7-74 0-19-24 8L-35 48Q-20 132-62 177Z"/>
<path fill="#cd8159" stroke="none" d="M-136 223-91-7-88 84-59 1-28-41-65 100-53 93ZM-10-47 28-45-3-15-13 22-10 33-27 37Z"/>
<path fill="#fff3cd" stroke-width="1.5" d="M8-12Q20-23 36-16L31-9 24-7Z"/>
<path d="M21-16Q27-23 30-12L27-7 21-9ZM4-19Q19-32 37-22L19-24ZM44 8Q22 17 18 7L31 11Z" stroke-width="1.4"/>
<path fill="none" stroke="#862f37" stroke-width="1.7" d="M36-11 38 1 43-1M17-4 29-3M31 17 37 15"/>
<path fill="url(#gold)" d="M-1 0Q20 21-2 32Q-23 19-1 0ZM-38 48 10 69 21 52 7 100Z"/>
<path fill="#ac3951" d="M-86 106Q-39 34-2 94L30 217-103 268Z"/>
<path fill="#6b223e" stroke="none" d="M-64 121-23 161-53 143-25 207-66 242-51 191-104 248Z"/>
${tilt(place(portrait('servant'), 139, -22, 0.61), -6, 139, -22)}
<path fill="url(#skin)" d="M-62 134-19 149 14 148 53 131 71 151 25 184-51 181Z"/>
<path fill="url(#skin)" d="M153 115Q182 115 176 151L53 208Q13 221-57 167L-91 160-95 151-66 144-37 153 38 163Z"/>
<path fill="#fac675" d="M-76 132-58 126-37 182-66 187ZM110 126 131 114 155 163 134 174Z"/>
<path fill="none" stroke-width="1.8" d="M-85 154-68 150-50 155M-10 174 8 179M31 167 45 169 99 146"/>`
const lashes = repeat(
  8,
  (index) => `<path d="M${index * 110} 271l-122 208" stroke="#fff299" stroke-width="6"/>`,
)
const tree = `<path d="M-83 154Q8 88-50-194L-115-242-137-292-173-323-125-302-87-248-49-259-70-318-52-361-36-312-20-289-16-389 11-343 11-261 61-293 88-356 138-367 101-333 65-230 143-257 167-301 162-239 96-206 25-151 45 85 115 148Z"/>
<path fill="#d67444" stroke="none" d="M-35-198 3-139-31 93-64 122-23-54ZM-44-217-17-188-34-254 4-185 84-307 17-155 27 33-1-76ZM-65 114-4 67 21 45 13 113 73 135-13 111Z"/>`
const load = `<path fill="#f5b963" d="M-49-51-35-97-55-133-21-150 19-128 55-144 38-105Q115-5 11 7Z"/><path fill="none" stroke="#863444" stroke-width="9" d="M-37-103H39M11-95 34-56"/>`
const child = `<circle cy="-21" r="20" fill="#df8241"/><path d="M-23-18Q-32-37-15-44L-2-42Q19-53 24-36L21-16 12-29 1-24-1-30-9-24-16-28ZM-16-21l8 1-7 3Z"/>
<path fill="url(#skin)" d="M-45 8-79-27-82-38-94-35-96-25-57 18Z"/>
<path fill="#ffcb64" d="M-16 3Q7-6 16 15L34 31 25 43 9 31 18 67-35 74-17 22-35 30-58 5-44-11-24 8Z"/>
<path fill="none" stroke-width="12" d="M-23 73-25 91-37 117-48 114M9 67 19 90 18 114 6 114"/><path fill="#b3502c" stroke="none" d="M-12 20-7 16 13 39 3 35-7 30-25 58-14 37Z"/><path fill="none" stroke-width="2.5" d="M-15-9-7-10M-1-19 4-22M-20 42 13 40"/>`
const army = repeat(4, (index) => place(banner, 70 + index * 148, 225 + index * 22, 0.5))
const parent = walker('#bc4032', 'M5 18 21 20 24 49 40 77 25 80 7 54Z')
const neighbor = walker('#23827f', 'M3 16 21 15 13 40-30 30-35 21-25 19 3 25Z')
const carrier = walker('#ae4827', 'M3 19 18 22 47-24 39-35 29-30 20-8Z')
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
    plane(
      'near',
      place(
        '<path fill="#ba5135" d="M-85 68-78 35-43-4Q-20-48 27-16L77 50H3L7 65Z"/><circle fill="#e5ad63" cx="39" cy="-8" r="21"/><path fill="#fbdb96" d="M-16-12 21-35 56-23 62-10 30-14-2 7-49 27Z"/><path d="M39 2 62 0 54 16 41 11ZM41-8l9 1-4 4Z"/><path fill="url(#skin)" d="M3 19 24 31 51 51 93 55 102 65 34 66-8 43Z"/><path fill="#772235" stroke="none" d="M-66 28-25 18-51 32-19 32-23 55-77 58Z"/>',
        372,
        671,
        1.68,
        -1,
      ),
    ) +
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
    plane('near', place(parent, 471, 485, 1.26) + place(child, 598, 616, 0.97)) +
    plane('front', grain),
}
