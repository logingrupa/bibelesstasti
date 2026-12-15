import { place, repeat } from '../../art/drawing.js'
export const stones = `<path fill="url(#wall)" d="M-59 0-40-218-18-254 33-244 59-194 55 3Z"/>
<path fill="#743948" d="M32-242 61-195 55 2 8-2Z"/>
<path fill="#f3b779" d="M-44-188 8-197 4-151-40-150ZM-37-131 1-130-14-75Z"/><path fill="url(#etched)" d="M25-229 58-194 54-13 18-21Z"/><path fill="none" stroke="#ffc37e" stroke-width="3" d="M-34-215-18-244 27-237M-48-141-52-43M-36-175-1-182M-30-160-2-163"/><path d="M-41-57-17-48-23-33-4-7M42-144 27-122 32-107 21-91" fill="none" stroke-width="2"/>`
export const table = `<path fill="url(#wall)" d="M-20 558H820V1020H-20Z"/>
<path fill="#8d3038" d="M216 558H544L662 1000H67Z"/>
<path fill="none" stroke="#fbb34e" stroke-width="17" d="M226 574 110 1000M520 567 626 1000"/>`
export const grain = repeat(
  21,
  (index) =>
    `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-39-15-30-55L-21-50Q-48-81-39-135L0-85 28-166Q44-94 24-70L37-84Q33-16 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56M0-51 26-173M-5-51-26-144M0-78-4-157M-22-92-54-152M21-82 40-155M-10-65-43-139" stroke-width="3" fill="none"/></g>`,
)
export const sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>
<path fill="#d28a4b" stroke="none" d="M-13-175Q-44-78-119-26L-62-22-21-46-12-139ZM18-145Q29-53 104-42L19-30Z"/>
<path fill="none" stroke-width="2" d="M-137 6-1-207 152-29M-119 25Q-31 31 130-4M-79-20-10-172M-36-16-9-147M16-153Q65-96 77-34"/>
<path fill="#bf3c2b" stroke-width="2" d="M-3-207Q-29-229-79-221L-60-210-74-205-4-191Z"/>
${repeat(8, (index) => place('<circle fill="url(#gold)" r="5" stroke-width="2"/>', index * 27 - 93, 17 - index * index * 0.36))}`
export const curtains = `<path fill="#712b42" d="M0 0H331Q339 282 135 495L310 999H0ZM800 0H592Q502 202 648 512L540 1000H800Z"/>
<path fill="#c24b42" d="M18 7H236Q225 221 95 450ZM798 57 668 84 712 447ZM54 540 156 940 20 932Z"/>
<path fill="url(#gold)" d="M0 483H149V530H0ZM632 490H800V528H632Z"/><path d="M241 11Q240 210 84 474M281 6Q222 275 134 408M604 99Q565 325 665 474M761 89 737 463M83 554 182 891" fill="none" stroke="#ec8652" stroke-width="7"/><path fill="url(#etched)" d="M0 151 66 431 0 493ZM712 480 797 178V473Z"/>`
export const banner = `<path stroke-width="14" d="M525 821V155"/><path fill="#8d3038" d="M514 166C375 92 299 260 107 176L203 309 110 415Q331 451 519 346Z"/>
<circle fill="url(#gold)" cx="367" cy="276" r="65"/><path fill="#762543" d="M362 225 408 310 317 302Z"/>`
export const horn = `<path fill="url(#gold)" d="M143 591Q558 827 602 240L747 329Q554 876 137 630Z"/>
<ellipse cx="675" cy="275" rx="101" ry="42" transform="rotate(32 675 275)" fill="#6a3237" stroke="#ffe08a" stroke-width="14"/>
<path fill="none" stroke-width="14" stroke="#8c4135" d="M467 585l61 55M517 526l93 44M564 434l95 41"/>
`

export const dusk = '<path fill="url(#wall)" stroke="none" d="M0 0H800V1000H0Z"/>'
