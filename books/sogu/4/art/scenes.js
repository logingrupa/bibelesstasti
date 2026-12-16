import { drawScene, place, plane, tilt, repeat } from '../../art/drawing.js'
import { burst, city, dots, glint, hills, jug, palm, peak, river, trail } from '../../art/land.js'
import { crowd } from '../../art/figures.js'
import { crown } from '../../art/faces.js'
import { listeners } from './listeners.js'
import { barak, deborah, jabin, jael, offering, runner, sisera, sleepingHead } from './characters.js'
import { camp, chariot, column, doorway, mount, oak, wheel } from './valley.js'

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
    plane('front', place(wheel, 43, 780, 1.61)),
  prophet: () =>
    plane('middle', place(palm, 138, 941, 1.81) + sunburst) +
    plane('near', place(deborah(), 473, 466, 2.01)) +
    plane('front', place(bee, 173, 413, 1.2)),
  palm: () =>
    plane('middle', place(palm, 537, 902, 1.75)) +
    plane(
      'near',
      place(crowd(5, 0, 0, 0.69), 330, 544, 1, -1) + place(deborah({ angle: -9 }), 574, 450, 1.14),
    ) +
    plane('front', listeners),
  summoned: () =>
    plane('middle', mount) +
    plane('near', place(barak(), 141, 530, 1.2, -1)) +
    plane('front', place(deborah({ raised: true }), 624, 394, 0.95)),
  torrent: () =>
    plane('middle', mount + place(river, 0, 126)) +
    plane('front', place(glint, 421, 623, 0.47) + place(glint, 532, 699, 0.35) + place(palm, 98, 888, 1.17)),
  answer: () =>
    plane('middle', place(palm, 655, 997, 2)) +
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
    plane('middle', river + column) +
    plane('near', place(chariot, 488, 525, 0.85, -1) + place(chariot, 195, 656, 0.93, -1)),
  rise: () =>
    plane('middle', sunburst + peak) +
    plane('near', place(deborah({ raised: true }), 633, 364, 1.02)) +
    plane('front', place(barak(), 170, 607, 1.38)),
  confusion: () =>
    plane('middle', river + tilt(place(chariot, 325, 496, 0.8, -1), -13)) +
    plane('near', place(runner, 422, 477, 1.93)) +
    plane('front', place(wheel, 746, 766, 1.72)),
  pursuit: () =>
    plane('middle', hills + trail + crowd(7, 202, 563, 0.93)) +
    plane('near', place(barak(), 225, 493, 1.6, -1)) +
    plane('front', place(wheel, 758, 872, 1.28)),
  refuge: () =>
    plane('middle', place(oak, 518, 717, 1.2) + place(camp, 542, 683, 0.65)) +
    plane('near', place(runner, 211, 530, 2.02, -1)),
  welcome: () =>
    plane('middle', doorway) +
    plane('near', place(sisera('shock'), 171, 545, 1.14, -1)) +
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
    plane('near', place(sisera('shock'), 226, 536, 1.38, -1)) +
    plane('front', blanket),
  silence: () =>
    plane('middle', doorway + place(jael({ angle: -18, mood: 'solemn' }), 583, 364, 1.15)) +
    plane('near', tilt(place(sleepingHead, 220, 608, 1.27), 66, 220, 608)) +
    plane('front', place(blanket, 0, -30)),
  shown: () =>
    plane('middle', doorway) +
    plane('near', place(barak(), 465, 419, 1.22)) +
    plane('front', place(jael({ angle: 3, mood: 'speaking' }), 138, 527, 1.47, -1) + place(blanket, 99, 51)),
  humbled: () =>
    plane('middle', city) +
    plane('near', place(jabin(true), 515, 463, 1.63)) +
    plane('front', tilt(place(crown, 217, 693, 1.53), -26, 217, 693)),
  freedom: () =>
    plane('middle', mount + sunburst + river) +
    plane('near', crowd(9, 203, 619, 0.87)) +
    plane('front', place(palm, 98, 970, 1.8) + place(palm, 769, 952, 1.17, -1)),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
