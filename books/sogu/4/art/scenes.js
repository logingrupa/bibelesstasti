import { drawScene, place, plane, tilt, repeat } from '../../art/drawing.js'
import { burst, city, dots, glint, hills, jug, palm, river, trail } from '../../art/land.js'
import { crowd } from '../../art/figures.js'
import { crown } from '../../art/faces.js'
import { listeners } from './listeners.js'
import { barak, deborah, jabin, jael, offering, runner, sisera, sleepingHead } from './characters.js'
import { bank, camp, chariot, column, doorway, mount, oak, slope, wheat, wheel } from './valley.js'

const lightning =
  '<path fill="#fff5aa" stroke="#fd9f39" stroke-width="8" d="M621-24L352 327L438 295L273 561L539 230L452 258Z"/>'
const bee = `<path fill="#d0ffff" d="M-19 0C-85-89-6-94 2-17C25-101 89-58 20-5Z"/>
<ellipse rx="47" ry="28" fill="#ffb632"/><path d="M-13-25Q-24 0-12 25H-27Q-42 0-25-23ZM14-25Q0 0 15 25H0Q-13 0 1-27ZM47 3L69-5L42 15Z"/>
<circle cx="-43" cy="-5" r="20"/><circle fill="white" cx="-51" cy="-10" r="6"/>`
const blanket = `<path fill="#793043" d="M-36 846Q138 564 557 662L853 686V1102H-36Z"/>
${repeat(5, (index) => place('<path fill="none" stroke="#f8bc6c" stroke-width="14" d="M-60 151Q237-35 806 52"/>', 0, 646 + index * 33))}
<path fill="url(#etched)" stroke="none" d="M109 803L460 746L295 846L654 777L722 1014H0Z"/>`
const march = repeat(3, (index) =>
  crowd(10 + index * 2, 123 - index * 47, 466 + index * 82, 1 + index * 0.17),
)
const sunburst = burst(440, 421, '#ffb33f99')
const moving = (name, art) => `<g class="${name}">${art}</g>`
const rollingWheel = moving('rolling-wheel', wheel)
const fugitive = sisera({ expression: 'shock', helmeted: false })
const descent = repeat(3, (index) => tilt(crowd(10, 4, 521 + index * 43, 0.55 + index * 0.12), -19, 4, 521))
const harvest = moving('harvest', wheat)
const hoveringBee = moving('hovering-bee', bee)
const cover = () =>
  plane('middle', sunburst + lightning + dots) +
  plane('near', place(barak(), 595, 430, 1.38)) +
  plane(
    'front',
    place(deborah({ angle: 5 }), 254, 562, 1.34, -1) + place(tilt(bee, -14, 0, 0), 398, 392, 0.8),
  )
const scenes = {
  thunder: cover,
  hazor: () =>
    plane('middle', city) +
    plane('near', place(jabin(), 268, 470, 1.34, -1)) +
    plane('front', place(sisera(), 628, 537, 1.41)),
  iron: () =>
    plane('middle', column) +
    plane('near', place(chariot, 481, 554, 1.02)) +
    plane('front', place(rollingWheel, 43, 780, 1.61)),
  prophet: () =>
    plane('middle', place(palm, 138, 941, 1.81) + sunburst) +
    plane('near', place(deborah(), 473, 466, 2.01)) +
    plane('front', place(hoveringBee, 173, 413, 1.2)),
  palm: () =>
    plane('middle', place(palm, 341, 902, 1.95)) +
    plane(
      'near',
      place(crowd(5, 0, 0, 0.69), 330, 544, 1, -1) + place(deborah({ angle: -9 }), 574, 450, 1.14),
    ) +
    plane('front', listeners),
  summoned: () =>
    plane('middle', hills + place(palm, 322, 924, 1.94)) +
    plane('near', place(barak(), 141, 530, 1.2, -1)) +
    plane('front', place(deborah({ mood: 'speaking', angle: -9 }), 600, 427, 1.23)),
  torrent: () =>
    plane('middle', mount + place(river, 0, 126)) +
    plane(
      'front',
      moving('reflections', place(glint, 421, 623, 0.47) + place(glint, 532, 699, 0.35)) +
        place(palm, 98, 888, 1.17),
    ),
  answer: () =>
    plane('middle', place(palm, 437, 972, 2)) +
    plane('near', place(deborah(), 681, 491, 1.35)) +
    plane('front', place(barak(), 237, 456, 2.09, -1)),
  together: () =>
    plane('middle', hills + trail) +
    plane('near', place(barak(), 547, 486, 1.14, -1)) +
    plane('front', place(deborah(), 273, 536, 1.48, -1)),
  muster: () =>
    plane('middle', city + march) +
    plane('near', place(deborah(), 604, 525, 1.05)) +
    plane('front', place(barak('forward'), 294, 484, 1.64)),
  oak: () => plane('middle', trail + place(oak, 289, 727, 1.2)) + plane('near', place(camp, 504, 737, 0.8)),
  message: () =>
    plane('middle', mount + crowd(7, 304, 272, 0.49)) + plane('near', place(sisera(), 587, 492, 1.91)),
  gathered: () =>
    plane('middle', river + bank + place(column, 800, 0, 1, -1)) +
    plane('near', place(chariot, 488, 525, 0.85, -1) + place(chariot, 195, 656, 0.93, -1)),
  rise: () =>
    plane('middle', sunburst + slope + descent) +
    plane('near', place(deborah({ raised: true, angle: -11 }), 638, 399, 0.98)) +
    plane('front', tilt(place(barak(), 206, 638, 1.27), -10, 206, 638)),
  confusion: () =>
    plane('middle', river + bank + tilt(place(chariot, 376, 475, 0.8, -1), -9)) +
    plane('near', place(runner, 366, 478, 1.81)) +
    plane('front', place(rollingWheel, 765, 761, 1.62)),
  pursuit: () =>
    plane('middle', hills + trail + crowd(8, 384, 561, 0.94)) +
    plane('near', place(barak(), 225, 493, 1.6, -1)) +
    plane('front', place(rollingWheel, 758, 788, 1.28)),
  refuge: () =>
    plane('middle', bank + place(oak, 518, 717, 1.2) + place(camp, 542, 683, 0.65)) +
    plane('near', place(runner, 223, 498, 1.78, -1)),
  welcome: () =>
    plane('middle', doorway) +
    plane('near', place(fugitive, 171, 545, 1.14, -1)) +
    plane('front', place(jael({ raised: true }), 618, 423, 0.93)),
  milk: () =>
    plane('middle', doorway + place(jael({ angle: -12 }), 546, 400, 1.5)) +
    plane(
      'front',
      place(jug, 321, 586, 2.1) +
        place('<ellipse cy="-63" rx="33" ry="7" fill="#fff6d5" stroke="none"/>', 321, 586, 2.1) +
        offering,
    ),
  guard: () =>
    plane('middle', doorway + place(jael({ mood: 'solemn' }), 460, 398, 0.9)) +
    plane('near', place(fugitive, 226, 536, 1.38, -1)) +
    plane('front', blanket),
  silence: () =>
    plane('middle', doorway + place(jael({ angle: -18, mood: 'solemn' }), 583, 364, 1.15)) +
    plane('near', tilt(place(sleepingHead, 220, 608, 1.27), 66, 220, 608)) +
    plane('front', place(blanket, 0, -30)),
  shown: () =>
    plane('middle', doorway) +
    plane('near', place(barak(), 465, 419, 1.22)) +
    plane('front', place(jael({ angle: 10, mood: 'solemn' }), 151, 509, 1.38, -1) + place(blanket, 99, 9)),
  humbled: () =>
    plane('middle', city) +
    plane('near', place(jabin(true), 515, 463, 1.63)) +
    plane('front', moving('falling-crown', tilt(place(crown, 217, 660, 1.53), -26, 217, 660))),
  freedom: () =>
    plane('middle', sunburst + place(hills, 0, 94) + trail + crowd(7, 328, 584, 0.49)) +
    plane(
      'near',
      place(barak('singing'), 631, 481, 1.12) +
        place(deborah({ mood: 'speaking', angle: 9 }), 164, 474, 1.31, -1),
    ) +
    plane(
      'front',
      place(hoveringBee, 407, 374, 0.77) + place(harvest, 7, 936, 0.89) + place(harvest, 803, 940, 0.91, -1),
    ),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
