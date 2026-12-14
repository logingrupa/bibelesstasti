export function plane(depth, body) {
  return `<g data-plane="${depth}">${body}</g>`
}

export function place(body, left, top, scale = 1, flip = 1) {
  return `<g transform="translate(${left} ${top}) scale(${scale * flip} ${scale})">${body}</g>`
}

export const repeat = (count, paint) =>
  Array.from({ length: count }, (unused, index) => paint(index)).join('')
export const colors = `<defs>
<linearGradient id="gold" x2=".95" y2=".35"><stop stop-color="#b35825"/><stop offset=".26" stop-color="#ffed95"/><stop offset=".5" stop-color="#e79739"/><stop offset=".82" stop-color="#ffe794"/><stop offset="1" stop-color="#8f3820"/></linearGradient>
<linearGradient id="wall" x2=".4" y2="1"><stop stop-color="#f8d195"/><stop offset=".52" stop-color="#ba6745"/><stop offset="1" stop-color="#55314a"/></linearGradient>
<linearGradient id="sea" x2=".1" y2="1"><stop stop-color="#ffe3a2"/><stop offset=".13" stop-color="#68bfcb"/><stop offset="1" stop-color="#224469"/></linearGradient>
<radialGradient id="fire"><stop stop-color="#fff5a4"/><stop offset="1" stop-color="#ff8426" stop-opacity="0"/></radialGradient>
<pattern id="bricks" width="160" height="90" patternUnits="userSpaceOnUse"><path d="M0 0H160M0 45H160M80 0V45M0 45V90" fill="none" stroke="#632d30" stroke-width="4" opacity=".48"/></pattern>
<pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="6" cy="6" r="3.1" fill="#260f37" opacity=".23"/></pattern>
</defs>`
export const peak =
  '<path fill="#713747" d="M-25 1000 2 793 216 692 326 737 474 669 811 808 829 1000Z"/><path fill="#c56c42" d="M0 825 200 693 341 724 494 661 800 806 569 764 404 816 250 783Z"/>'
export const palm = `<path fill="url(#wall)" d="M-29 5Q15-177-15-319L6-340Q62-194 14 8Z"/>
${repeat(10, (index) => `<path fill="none" stroke-width="4" d="M${-17 + 15 * Math.sin(index * 0.3)} ${-index * 28}l36-14"/>`)}
${repeat(8, (index) => `<path transform="translate(0 -320) rotate(${index * 38 - 136})" fill="${index % 2 ? '#347359' : '#789044'}" d="M0 0Q122-120 196 8L155-10 153 1 98-18 77-6 69-17Z"/>`)}`
const gate = `<path fill="url(#wall)" d="M0 850V448H800V850Z"/>
<path fill="url(#bricks)" d="M0 850V448H800V850Z"/>
${repeat(9, (index) => `<path fill="#edb478" d="M${index * 95} 450v-52h50v52Z"/>`)}
<path d="M291 801V629Q394 425 507 629V801Z" fill="#341e32" stroke="#e5a56d" stroke-width="21"/>
<path d="M309 779V646Q370 528 400 592V777Z" fill="#8f4735"/>
<path fill="url(#wall)" d="M0 1000V796L311 745H500L800 783V1000Z"/>`
export const city = gate + place(palm, 110, 789, 1.35) + place(palm, 677, 797, 1.7, -1)
export const river = `<path fill="url(#sea)" d="M493 412Q-10 527 378 588T150 731L-80 812V1050H900V660Q707 645 512 561T493 412Z"/>
${repeat(35, (index) => `<path fill="none" stroke="#fff1bc" stroke-width="4" d="M${(index * 137) % 746} ${692 + ((index * 37) % 279)}l64-3"/>`)}`
export const stones = `<path fill="url(#wall)" d="M-59 0-40-218-18-254 33-244 59-194 55 3Z"/>
<path fill="#743948" d="M32-242 61-195 55 2 8-2Z"/>
<path fill="#f3b779" d="M-44-188 8-197 4-151-40-150ZM-37-131 1-130-14-75Z"/>`
export const jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`
export const table = `<path fill="url(#wall)" d="M-20 558H820V1020H-20Z"/>
<path fill="#8d3038" d="M216 558H544L662 1000H67Z"/>
<path fill="none" stroke="#fbb34e" stroke-width="17" d="M226 574 110 1000M520 567 626 1000"/>`
export const grain = repeat(
  21,
  (index) =>
    `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-77-44-39-135L0-85 28-166Q67-48 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56" stroke-width="3" fill="none"/></g>`,
)
export const sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>`
export const curtains = `<path fill="#712b42" d="M0 0H331Q339 282 135 495L310 999H0ZM800 0H592Q502 202 648 512L540 1000H800Z"/>
<path fill="#c24b42" d="M18 7H236Q225 221 95 450ZM798 57 668 84 712 447ZM54 540 156 940 20 932Z"/>
<path fill="url(#gold)" d="M0 483H149V530H0ZM632 490H800V528H632Z"/>`
export const banner = `<path stroke-width="14" d="M525 821V155"/><path fill="#8d3038" d="M514 166C375 92 299 260 107 176L203 309 110 415Q331 451 519 346Z"/>
<circle fill="url(#gold)" cx="367" cy="276" r="65"/><path fill="#762543" d="M362 225 408 310 317 302Z"/>`
export const horn = `<path fill="url(#gold)" d="M143 591Q558 827 602 240L747 329Q554 876 137 630Z"/>
<ellipse cx="675" cy="275" rx="101" ry="42" transform="rotate(32 675 275)" fill="#6a3237" stroke="#ffe08a" stroke-width="14"/>
<path fill="none" stroke-width="14" stroke="#8c4135" d="M467 585l61 55M517 526l93 44M564 434l95 41"/>
`

export function burst(left, top, shade, count = 32) {
  return place(
    `<g stroke="none" fill="${shade}">${repeat(count, (index) => `<path transform="rotate(${(index * 360) / count})" d="M-39-1050 0-${100 + ((index * 83) % 372)} 67-1050Z"/>`)}</g>`,
    left,
    top,
  )
}
export const glint = '<path fill="white" stroke="none" d="M0-100 7-11 60 0 7 9 0 96-7 9-63 0-7-10Z"/>'
export const dusk = '<path fill="url(#wall)" stroke="none" d="M0 0H800V1000H0Z"/>'
export const dots = '<path fill="url(#dots)" stroke="none" d="M0 0H800V1000H0Z"/>'
export const trail =
  '<path fill="#edb86a" d="M306 497Q604 543 319 610T64 1000H818Q413 824 509 710T306 497Z"/><path fill="#a24e3d" stroke="none" d="M271 679 387 641 240 754 503 911 105 893Z"/>'
export const hills =
  '<path fill="#72334a" d="M0 600 0 357 79 286 286 398 384 297 570 397 723 265 800 283V721Z"/><path fill="#dd6b40" stroke="none" d="M0 357 79 286 211 368 55 334 165 433ZM280 452 384 297 570 397 365 359 408 390ZM620 375 723 265 800 283 688 329Z"/>'
export function tilt(body, angle, left = 400, top = 500) {
  return `<g transform="rotate(${angle} ${left} ${top})">${body}</g>`
}
