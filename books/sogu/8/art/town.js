import { place, repeat, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'

function house(width, height) {
  const beams = repeat(
    5,
    (index) => `<circle cx="${width * (0.13 + index * 0.185)}" cy="${-height + 14}" r="4.5" fill="#54273a"/>`,
  )
  return `<path fill="url(#wall)" d="M0 0L6 ${-height}H${width - 5}L${width} 0Z"/>
<path fill="#7b3b3f" stroke="none" opacity=".7" d="M${width * 0.72} 0L${width * 0.76} ${-height + 12}H${width - 6}L${width - 2} 0Z"/>
<path fill="#efbd7c" d="M-8 ${-height}H${width + 8}L${width} ${-height - 17}H0Z"/>${beams}
<path fill="#371b2e" d="M${width * 0.36} 0V${-height * 0.52}H${width * 0.6}V0Z"/>
<path fill="#3c1d30" d="M${width * 0.12} ${-height * 0.55}h${width * 0.13}v${-height * 0.16}h${-width * 0.13}Z"/>`
}
const homes = [
  [-70, 560, 178, 118],
  [116, 538, 142, 142],
  [260, 520, 176, 118],
  [436, 526, 150, 150],
  [588, 548, 170, 124],
  [738, 566, 158, 112],
  [22, 640, 176, 118],
  [226, 626, 158, 104],
  [548, 632, 186, 122],
]
const mound = `<path fill="#9c5139" d="M-60 588Q180 470 408 486T860 580V1100H-60Z"/>
<path fill="#e6a55f" stroke="none" d="M-60 610Q170 512 408 520T860 606V640Q600 560 400 566T-60 664Z"/>`
const houses = homes.map(([left, top, width, height]) => place(house(width, height), left, top)).join('')
export const town = mound + houses
export const street = `<path fill="#c67a48" d="M-50 700Q220 640 450 662T860 690V1100H-50Z"/>
<path fill="#f0b870" stroke="none" d="M-50 716Q210 662 450 682T860 712L560 716L238 712L-50 768Z"/>
<path fill="#7d3b40" stroke="none" opacity=".6" d="M40 830L330 792L240 822L620 806L180 872ZM470 760L800 742V758L610 776Z"/>`
export const entrance =
  town +
  street +
  `<path fill="url(#wall)" d="M-40 760V420H92V760ZM704 760V400H850V760Z"/>
<path fill="url(#bricks)" d="M-40 760V420H92V760ZM704 760V400H850V760Z"/>
<path fill="#efbd7c" d="M-50 424H104L92 398H-40ZM692 404H860V378H704Z"/>`

const courses = repeat(
  6,
  (row) =>
    `<path fill="none" stroke="#6a3036" stroke-width="3" opacity=".66" d="M${-146 + row * 2} ${-row * 56}H${146 - row * 2}M${row % 2 ? -76 : -22} ${-row * 56}v-54M${row % 2 ? 40 : 88} ${-row * 56}v-54"/>`,
)
export const tower = `<path fill="url(#wall)" d="M-150 4L-136-336H136L150 4Z"/>
<path fill="#6f3140" stroke="none" opacity=".72" d="M62 4L58-334H134L148 4Z"/>${courses}
<path fill="#f2c284" d="M-152-336H152L144-366H-144Z"/>
<path fill="#331a2d" d="M-36 4V-96H36V4ZM-84-196V-244H-52V-196ZM30-196V-244H62V-196Z"/>`
export const penuel = place(house(210, 168), -330, 0) + place(house(186, 160), 128, 8) + place(tower, -40, 6)
const block = `<path fill="#7a3a40" d="M-58-22L-14-46L56-34L62 20L12 46L-52 28Z"/>
<path fill="#e9ab69" d="M-58-22L-14-46L56-34L10-10Z"/><path fill="#bd6b46" d="M-58-22L10-10L12 46L-52 28Z"/>
<path fill="none" stroke="#ffe0a0" d="M-46-22L-12-39L38-31"/>`
export const rubble = repeat(34, (index) => {
  const row = Math.floor(index / 9)
  const left = 30 + (index % 9) * 92 + ((index * 29) % 41) + row * 9
  const pile = Math.max(0, 92 - Math.abs(left - 380) * 0.42)
  return place(
    tilt(block, ((index * 47) % 58) - 29, 0, 0),
    left,
    656 - pile + row * 62 + ((index * 37) % 23),
    0.68 + ((index * 7) % 5) * 0.12,
  )
})
export const stump = `<path fill="url(#wall)" d="M-130 4L-116-206L-70-176L-52-248L-6-196L30-232L62-150L112-176L130 4Z"/>
<path fill="#6f3140" stroke="none" opacity=".72" d="M44 4L40-206L62-150L110-172L128 4Z"/>
<path fill="none" stroke="#6a3036" stroke-width="3" d="M-124-56H124M-120-112H118M-60-4V-54M20-58V-110"/>`
export const dust = repeat(9, (index) =>
  place(
    '<ellipse rx="120" ry="58" fill="#f3cf9a" opacity=".5" stroke="none"/>',
    20 + ((index * 211) % 780),
    560 + ((index * 67) % 170),
    0.8 + (index % 3) * 0.28,
  ),
)
export const distantTower = place(
  `<path fill="#74384a" d="M-40 640L180 520L372 452L506 300L690 268L860 330V900H-40Z"/>
<path fill="#d88b4c" stroke="none" d="M-40 640L180 520L372 452L506 300L690 268L640 330L540 372L470 500L230 566L40 660Z"/>` +
    place(penuel, 640, 292, 0.46),
  0,
  150,
)
export const climb = crowd(9, 40, 690, 0.8)

export const homestead =
  `<path fill="#b8683f" d="M-50 640Q260 586 860 628V1100H-50Z"/>
<path fill="#f0b66c" stroke="none" d="M-50 654Q260 604 860 646L420 660L-50 706Z"/>` +
  place(house(420, 330), 208, 662)
export const shechem =
  `<path fill="#6f8149" d="M-60 640L60 420L176 306L286 380L420 566L540 420L664 286L786 356L870 520V1100H-60Z"/>
<path fill="#b8b45c" stroke="none" d="M-20 590L70 432L172 318L150 420L80 520ZM470 540L560 414L660 300L640 400L560 500Z"/>` +
  place(houses, 210, 250, 0.62) +
  `<path fill="#b8683f" d="M-50 660Q200 612 420 622T860 652V1100H-50Z"/>
<path fill="#f0b66c" stroke="none" d="M-50 676Q200 628 420 638T860 668L470 676L-50 730Z"/>`
export const ledge = `<path fill="url(#wall)" d="M20 872L96 836H470L520 868V1100H20Z"/>
<path fill="#efbd7c" d="M20 872L96 836H470L520 868L440 888H92Z"/>`
