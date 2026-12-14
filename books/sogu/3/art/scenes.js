import { figure, place } from './people.js'

const repeat = (count, paint) => Array.from({ length: count }, (unused, index) => paint(index)).join('')
const colors = `<defs>
<linearGradient id="gold" x2=".95" y2=".35"><stop stop-color="#b35825"/><stop offset=".26" stop-color="#ffed95"/><stop offset=".5" stop-color="#e79739"/><stop offset=".82" stop-color="#ffe794"/><stop offset="1" stop-color="#8f3820"/></linearGradient>
<linearGradient id="wall" x2=".4" y2="1"><stop stop-color="#f8d195"/><stop offset=".52" stop-color="#ba6745"/><stop offset="1" stop-color="#55314a"/></linearGradient>
<linearGradient id="sea" x2=".1" y2="1"><stop stop-color="#ffe3a2"/><stop offset=".13" stop-color="#68bfcb"/><stop offset="1" stop-color="#224469"/></linearGradient>
<radialGradient id="fire"><stop stop-color="#fff5a4"/><stop offset="1" stop-color="#ff8426" stop-opacity="0"/></radialGradient>
<pattern id="bricks" width="160" height="90" patternUnits="userSpaceOnUse"><path d="M0 0H160M0 45H160M80 0V45M0 45V90" fill="none" stroke="#632d30" stroke-width="4" opacity=".48"/></pattern>
</defs>`
const peak =
  '<path fill="#713747" d="M-25 1000 2 793 216 692 326 737 474 669 811 808 829 1000Z"/><path fill="#c56c42" d="M0 825 200 693 341 724 494 661 800 806 569 764 404 816 250 783Z"/>'
const palm = `<path fill="url(#wall)" d="M-29 5Q15-177-15-319L6-340Q62-194 14 8Z"/>
${repeat(10, (index) => `<path fill="none" stroke-width="4" d="M${-17 + 15 * Math.sin(index * 0.3)} ${-index * 28}l36-14"/>`)}
${repeat(8, (index) => `<path transform="translate(0 -320) rotate(${index * 38 - 136})" fill="${index % 2 ? '#347359' : '#789044'}" d="M0 0Q122-120 196 8L155-10 153 1 98-18 77-6 69-17Z"/>`)}`
const gate = `<path fill="url(#wall)" d="M0 850V448H800V850Z"/>
<path fill="url(#bricks)" d="M0 850V448H800V850Z"/>
${repeat(9, (index) => `<path fill="#edb478" d="M${index * 95} 450v-52h50v52Z"/>`)}
<path d="M291 801V629Q394 425 507 629V801Z" fill="#341e32" stroke="#e5a56d" stroke-width="21"/>
<path d="M309 779V646Q370 528 400 592V777Z" fill="#8f4735"/>
<path fill="url(#wall)" d="M0 1000V796L311 745H500L800 783V1000Z"/>`
const city = gate + place(palm, 110, 789, 1.35) + place(palm, 677, 797, 1.7, -1)
const river = `<path fill="url(#sea)" d="M493 412Q-10 527 378 588T150 731L-80 812V1050H900V660Q707 645 512 561T493 412Z"/>
${repeat(35, (index) => `<path fill="none" stroke="#fff1bc" stroke-width="4" d="M${(index * 137) % 746} ${692 + ((index * 37) % 279)}l64-3"/>`)}`
const stones = `<path fill="url(#wall)" d="M-59 0-40-218-18-254 33-244 59-194 55 3Z"/>
<path fill="#743948" d="M32-242 61-195 55 2 8-2Z"/>
<path fill="#f3b779" d="M-44-188 8-197 4-151-40-150ZM-37-131 1-130-14-75Z"/>`
const jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`
const table = `<path fill="url(#wall)" d="M-20 558H820V1020H-20Z"/>
<path fill="#8d3038" d="M216 558H544L662 1000H67Z"/>
<path fill="none" stroke="#fbb34e" stroke-width="17" d="M226 574 110 1000M520 567 626 1000"/>`
const fruit =
  place(jug, 554, 526, 1.45) +
  repeat(
    18,
    (index) =>
      `<circle cx="${230 + index * 11}" cy="${610 + 32 * Math.sin(index * 7)}" r="24" fill="${index % 2 ? '#642859' : '#9d3463'}"/>`,
  ) +
  '<path fill="url(#gold)" d="M144 599Q51 554 171 486Q290 454 357 572Z"/><path d="M154 508l37 28m17-35 47 31" fill="none" stroke="#af572f" stroke-width="12"/>'
const grain = repeat(
  21,
  (index) =>
    `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-77-44-39-135L0-85 28-166Q67-48 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56" stroke-width="3" fill="none"/></g>`,
)
const sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>`
const door = `<path fill="url(#wall)" d="M0 0H800V1000H0Z"/><path fill="url(#bricks)" d="M0 0H800V1000H0Z"/>
<path fill="#321932" d="M110 823V300Q390-32 690 300V823Z"/>
${repeat(8, (index) => `<path fill="${index % 2 ? '#853c31' : '#713031'}" d="M${128 + 68 * index} 792V312h66V792Z"/>`)}
${[395, 645].map((top) => `<path fill="#402337" d="M119 ${top}h561v42H119Z"/>${repeat(6, (index) => `<circle fill="url(#gold)" cx="${170 + index * 91}" cy="${top + 21}" r="11"/>`)}`).join('')}
<path fill="#fff2a4" d="M134 794H664L833 924 0 877Z"/><circle fill="url(#gold)" cx="537" cy="544" r="46"/><path d="M516 573L535 521 551 572Z"/>`
const curtains = `<path fill="#712b42" d="M0 0H331Q339 282 135 495L310 999H0ZM800 0H592Q502 202 648 512L540 1000H800Z"/>
<path fill="#c24b42" d="M18 7H236Q225 221 95 450ZM798 57 668 84 712 447ZM54 540 156 940 20 932Z"/>
<path fill="url(#gold)" d="M0 483H149V530H0ZM632 490H800V528H632Z"/>`
const banner = `<path stroke-width="14" d="M525 821V155"/><path fill="#8d3038" d="M514 166C375 92 299 260 107 176L203 309 110 415Q331 451 519 346Z"/>
<circle fill="url(#gold)" cx="367" cy="276" r="65"/><path fill="#762543" d="M362 225 408 310 317 302Z"/>`
const horn = `<path fill="url(#gold)" d="M143 591Q558 827 602 240L747 329Q554 876 137 630Z"/>
<ellipse cx="675" cy="275" rx="101" ry="42" transform="rotate(32 675 275)" fill="#6a3237" stroke="#ffe08a" stroke-width="14"/>
<path fill="none" stroke-width="14" stroke="#8c4135" d="M467 585l61 55M517 526l93 44M564 434l95 41"/>
<path fill="none" stroke-width="12" stroke="#ffebb2" d="M102 440Q-7 609 107 776M184 476Q83 587 155 722"/>`
const scenes = {
  three: () =>
    peak +
    figure('othniel', 255, 545, 1.28) +
    figure('shamgar', 638, 404, 1.32, -1) +
    figure('ehud', 490, 553, 1.7),
  road: () => peak + figure('servant', 250, 541, 0.68) + figure('shamgar', 490, 422, 1.1, -1),
  coast: () =>
    '<path fill="url(#sea)" d="M0 382H800V990H0Z"/>' +
    place(sailboat, 493, 494, 1.2) +
    place(sailboat, 134, 441, 0.6) +
    place(gate, 0, 320, 1),
  tablets: () => place(stones, 291, 758, 1.73) + place(stones, 510, 758, 1.73, -1),
  village: () => gate + place(jug, 215, 665, 1.65) + place(jug, 515, 702, 1.19),
  feast: () =>
    '<path fill="#ad3948" d="M0 235Q401 479 800 226L750 369 623 322 565 427 434 359 350 450 227 332 156 390Z"/>' +
    table +
    fruit,
  grove: () => place(stones, 218, 662, 1.19) + place(stones, 451, 791, 2.1) + place(stones, 675, 650, 1.15),
  tribute: () => banner + figure('servant', 274, 502, 0.9) + figure('servant', 649, 435, 1.24),
  othniel: () => figure('othniel', 487, 401, 2.15),
  dawn: () =>
    peak +
    repeat(6, (index) => figure('servant', 60 + index * 133, 664, 0.39)) +
    figure('othniel', 495, 331, 1.16),
  peace: () => place(gate, 185, 211, 0.57) + grain,
  moab: () =>
    '<path fill="url(#wall)" d="M0 681V400L196 308 311 424 540 261 744 361 800 348V715Z"/><path fill="url(#sea)" d="M0 540H800V960H0Z"/>' +
    peak,
  palms: () => city,
  years: () =>
    door +
    repeat(
      18,
      (index) =>
        `<path stroke="#ffdb8d" stroke-width="10" d="M${188 + (index % 9) * 47} ${464 + Math.floor(index / 9) * 83}l-9 49"/>`,
    ),
  ehud: () => figure('ehud', 466, 373, 2.15),
  lamp: () =>
    table +
    '<circle cx="366" cy="415" r="312" stroke="none" fill="url(#fire)"/><path fill="url(#gold)" d="M174 557H606Q545 737 292 683Z"/><path fill="#ffad3d" d="M250 551Q148 480 267 300Q241 379 301 452T250 551Z"/><path fill="#fffcca" d="M253 545Q205 497 267 436L275 519Z"/>',
  king: () => curtains + figure('king', 410, 407, 1.65) + place(jug, 170, 659, 1.48),
  return: () =>
    place(city, 197, 58, 0.51) + figure('servant', 225, 545, 0.86) + figure('servant', 440, 506, 1.05),
  stones: () =>
    place(stones, 196, 682, 1.46) + place(stones, 640, 710, 1.63) + figure('ehud', 403, 472, 1.05, -1),
  roof: () => curtains + place(jug, 534, 711, 1.33),
  shadow: () =>
    curtains + table + '<path opacity=".7" d="M116 544 268 547 734 990H525ZM424 554H516L855 903V1000Z"/>',
  fallen: () =>
    table +
    '<g transform="translate(405 548) rotate(67)"><path fill="url(#gold)" d="M-109-113H109L18 21V147L90 169V191H-90V169L-18 147V21Z"/><ellipse cy="-114" rx="111" ry="34" fill="#552334"/></g>',
  locked: () => door,
  waiting: () => door + figure('servant', 104, 511, 1.12, -1) + figure('servant', 671, 466, 1.23),
  key: () =>
    door +
    '<g transform="translate(252 385) rotate(-33)"><path fill="url(#gold)" d="M-23 74H23V294H98V344H54V377H95V430H-23Z"/><circle r="99" fill="none" stroke="#412334" stroke-width="58"/><circle r="99" fill="none" stroke="url(#gold)" stroke-width="44"/></g>',
  escape: () => peak + figure('ehud', 369, 412, 0.83),
  horn: () => peak + horn,
  fords: () =>
    river +
    repeat(
      8,
      (index) =>
        `<ellipse cx="${130 + index * 82}" cy="${687 - 10 * index + 24 * Math.sin(index)}" rx="49" ry="22" fill="url(#wall)"/>`,
    ),
  empty: () => river + place(palm, 120, 750, 1.32),
  harvest: () => table + fruit + grain,
  shamgar: () => figure('shamgar', 418, 373, 1.8, -1) + grain,
}

export function renderScene(scene) {
  if (!Object.hasOwn(scenes, scene)) return ''
  return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${colors}<g stroke="#321d30" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="#291a2b">${scenes[scene]()}</g></svg>`
}
