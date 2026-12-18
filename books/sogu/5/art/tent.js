import { place, repeat, tilt } from '../../art/drawing.js'
import { head } from '../../art/faces.js'
import { mantle } from '../../art/figures.js'
import { glint } from '../../art/land.js'
import { woman } from '../../4/art/robes.js'
import { sleepingHead, offering } from '../../4/art/characters.js'

export const cup = `<path fill="url(#gold)" d="M206 556Q228 670 312 671L296 719H378L356 671Q432 661 448 556Z"/>
<ellipse cx="327" cy="556" rx="121" ry="38" fill="#ffca59"/>
<ellipse cx="327" cy="560" rx="106" ry="26" fill="#fff9cd"/>
<path fill="none" stroke="#81273b" stroke-width="8" d="M224 595Q330 644 430 593"/>
${offering}${place(glint, 238, 558, 0.36)}`
export const floor = `<path fill="#713349" d="M-50 711H850V1090H-50Z"/>
<path stroke="#e6a25f" stroke-width="12" d="M-50 743H850"/>`
export const hammer = tilt(
  '<path fill="#d68236" d="M-21-83H22L17 272H-18Z"/><path fill="#6c5862" d="M-113-103H112V-5H-113Z"/><path fill="#bbc3b2" d="M-113-103L-76-131H131L112-103ZM112-103L131-131V-26L112-5Z"/><path fill="url(#etched)" d="M-106-66H110V-8H-106Z"/>',
  -63,
  0,
  0,
)
export const peg = `<path fill="#d78a44" d="M378 779L667 585 690 623 646 641 659 658Z"/><path fill="#ffd47f" stroke="none" d="M411 759L660 597 676 615Z"/>`
export const sleeping =
  tilt(place(sleepingHead, 226, 581, 1.3), 67, 226, 581) +
  `<path fill="#813448" d="M-29 980Q35 579 451 642L865 705V1070H-29Z"/>
${repeat(5, (index) => place('<path fill="none" stroke="#f6af66" stroke-width="12" d="M-20 174Q144-28 422 14L844 69"/>', 0, 668 + index * 29))}
<path fill="url(#etched)" stroke="none" d="M90 834L445 673 278 798 617 699 826 844V1020H-55Z"/>`
const wine = ['#a42451', '#471635', '#f2ca67', '#da5a5d']
const jade = ['#178c89', '#1e384a', '#9be1bb', '#60cea3']
export const mother =
  woman(wine, 'mother', { mood: 'solemn', angle: -12 }) +
  `<path fill="none" stroke="#913e36" stroke-width="1.8" d="M-69 17Q-63 23-58 21M-25 8Q-15 13-5 7M-31-30L-52-28"/>
<path fill="#d8c6b0" stroke="none" d="M-71-17Q-65-57-25-57L-50-46ZM-22-58Q19-51 26-11L5-35Z"/>`
export const ladies = place(
  woman(jade, 'lady', { mood: 'speaking' })
    .replaceAll('silk', 'jade')
    .replaceAll('blush', 'rose')
    .replaceAll('complexion', 'face'),
  155,
  493,
  1.12,
  -1,
)
export const windowFrame = `<path fill="#43203c" fill-rule="evenodd" d="M-35-20H850V1040H-35Z M100 717V312Q398-5 700 312V717Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="22" d="M83 716V303Q398-36 717 303V716"/>
<path fill="url(#wall)" d="M-40 706H844V804H-40Z"/>
<path fill="url(#etched)" d="M-40 737H844V786H-40Z"/>`
export const lattice = `<g stroke="#57283d" stroke-width="17">
${repeat(4, (index) => place('<path fill="none" d="M0 220L295 705M295 220L0 705"/>', index * 87 - 193, 0))}
<path d="M358 177V705" stroke="url(#gold)" stroke-width="28"/></g>`
export const embroidery = repeat(3, (index) =>
  place(
    `<path fill="${['#b33a46', '#1e9e9a', '#763486'][index]}" d="M0 8Q121-29 239 12V406L172 387 114 410 0 386Z"/>
<path fill="url(#etched)" d="M15 15L99 13 54 380 31 375Z"/>
${repeat(3, (row) => place('<path stroke="#ffce69" stroke-width="9" fill="none" d="M8 3H228M8 18H228M8 117H228M0 69L59 29 119 69 174 29 234 69 174 103 119 69 60 103Z"/><circle fill="#ffdc72" cx="59" cy="65" r="13"/><circle fill="#ffdc72" cx="174" cy="65" r="13"/>', 0, 24 + row * 118))}`,
    index * 236 + 48,
    548 + index * 43,
  ),
)
const ivory = ['#fff5cd', '#bb7747', '#ffe99a', '#ffffff']
export const angel =
  '<circle r="150" fill="#ffe983" stroke="#ffaf32" stroke-width="8"/><circle r="137" fill="none" stroke="#fff9cc" stroke-width="7"/>' +
  mantle(ivory) +
  head('attendant', ivory)
