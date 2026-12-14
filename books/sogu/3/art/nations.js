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
import { crowd, ehud, figure, fist, walker } from './people.js'

const raised = `<path fill="#ba3830" d="M-83 111Q-131 75-184 116L-268-22-343 15-260 260Q-186 340-82 219Z"/>
<path fill="#6c1e39" stroke="none" d="M-200 253-226 158-159 216-97 155-102 235Z"/>
<path fill="url(#gold)" d="M-315 116-332 68-236 17-209 63Z"/>
<path fill="#f3a55a" d="M-326 67-362-14-289-50-237 22Z"/>${place(fist, -336, -59, 1.05, -1)}`
const scroll = `<path fill="#ffdfa1" d="M146 291Q430 365 659 252L680 628Q478 754 117 680Z"/>
<path fill="url(#wall)" d="M132 249Q392 314 633 212Q709 205 681 271Q434 388 122 313Z"/>
<path fill="#b56135" d="M88 652Q416 735 652 636Q693 630 690 695Q431 798 79 718Z"/>
<ellipse cx="113" cy="279" rx="26" ry="33" fill="#803835"/><ellipse cx="84" cy="685" rx="27" ry="34" fill="#803835"/>
${repeat(6, (index) => `<path fill="none" stroke="#984539" stroke-width="11" d="M195 ${389 + index * 42}q85 10 151 3m39-1 48-5m44-6 115-27"/>`)}`
const couple = `<path fill="#732641" d="M-141 299Q-139 42-62 30L-30-7 12 41 45 235Z"/>
<circle cy="-12" r="52" fill="#dd8248"/>
<path d="M-71 53Q-69-119 26-72L58-38 13-38-16 7-25 51Z"/>
<path fill="#fff4be" d="M-140 237Q-94 141-85-7Q-52-126 43-71Q-7-74-17-12L-17 153Z"/>
<path d="M23-16 43-19 31-10Z"/><path fill="#ed813e" d="M-59-32Q-16-26-6-75L-44-63Z"/>
<path fill="#d35537" d="M228 285 185 63 137 24 72 24 55 133 1 232Z"/>
<circle cx="106" cy="-19" r="53" fill="#f2a462"/>
<path d="M46-10 63 13 113 3 133-51 170-9 152 39 85 61Z"/>
<path fill="#e98338" d="M43-32Q74-130 167-67L172-22Z"/>
<path d="M65-15 87-10 76-5Z"/>
<path fill="#e57941" d="M-62 129 25 168 131 103 166 152 26 215-85 177Z"/>
<path fill="#ffd491" d="M-50 150-3 131 61 146 55 176 8 179Z"/>`
const lashes = repeat(
  8,
  (index) => `<path d="M${index * 110} 271l-122 208" stroke="#fff299" stroke-width="6"/>`,
)
const tree = `<path d="M-83 154Q-8-46-50-194L-144-313-49-259-16-389 11-261 138-367 65-230 143-257 25-151 45 85 115 148Z"/>
<path fill="#d67444" stroke="none" d="M-35-198 3-139-31 93-64 122-23-54Z"/>`
const load = `<path fill="#f5b963" d="M-49-51-35-97-55-133-21-150 19-128 55-144 38-105Q115-5 11 7Z"/><path fill="none" stroke="#863444" stroke-width="9" d="M-37-103H39M11-95 34-56"/>`
const child = `<circle cy="-21" r="20" fill="#df8241"/><path d="M-24-21Q-20-64 24-36L21-16 12-29 1-24-1-30ZM-16-21l8 1-7 3Z"/>
<path fill="#ffcb64" d="M-16 3 7-4 35 41 6 59-3 38-23 74-46 65-17 22-49 14-99-31-76-42Z"/>
<path stroke-width="15" d="M-23 69-49 105M13 57 34 85"/>`
const army = repeat(4, (index) => place(banner, 70 + index * 148, 225 + index * 22, 0.5))
const parent = walker('#bc4032', 'M5 18 21 20 24 49 40 77 25 80 7 54Z')
const neighbor = walker('#23827f', 'M3 16 21 15 13 40-30 30-35 21-25 19 3 25Z')
const carrier = walker('#ae4827', 'M3 19 18 22 47-24 39-35 29-30 20-8Z')
export const nations = {
  three: () =>
    burst(510, 480, '#ffb23b', 17) +
    plane('middle', figure('othniel', 142, 645, 1.22) + figure('shamgar', 672, 401, 1.22, -1)) +
    plane('near', place(ehud(''), 453, 587, 1.29)),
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
        '<path fill="#ba5135" d="M-65 62-33-4Q-7-40 27-16L77 50H3L7 65Z"/><circle fill="#e5ad63" cx="29" cy="-8" r="21"/><path fill="#fbdb96" d="M-16-12 21-35 51-17 16-8-49 27Z"/>',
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
    burst(431, 430, '#ffca4f') + dots + plane('near', tilt(figure('othniel', 547, 417, 1.34, 1, raised), -9)),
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
