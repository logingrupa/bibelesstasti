import { drawScene, place, plane, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { burst, city, dots, hills, palm, peak } from '../../art/land.js'
import { listeners } from '../../4/art/listeners.js'
import { bank, camp, oak, slope, wheat } from '../../4/art/valley.js'
import { dawn, flock, path, pilgrim } from '../../5/art/valley.js'
import { dew, fleece, wringing } from './fleece.js'
import { altar, bull, burntOffering, gift, ignition, meal, post, pouring, rock, ruin } from './offering.js'
import {
  camel,
  caravan,
  doorway,
  field,
  grove,
  moonlit,
  press,
  rays,
  refuge,
  seeds,
  tents,
  threshingFloor,
} from './valley.js'
import {
  caller,
  defence,
  departing,
  father,
  gideon,
  labour,
  messenger,
  mother,
  plea,
  witness,
  prophet,
  protest,
  sower,
  villager,
  visitor,
} from './people.js'

function layers(distance, middle, front) {
  return plane('middle', distance) + plane('near', middle) + plane('front', front)
}
const scenes = {
  oppression: () =>
    layers(
      dawn + dots + place(hills, 0, 158),
      place(camel, 300, 535, 0.53, -1) + place(camel, 139, 589, 0.68, -1),
      place(tilt(gideon('worried'), 6, 0, 0), 601, 438, 1.59) + place(wheat, 30, 935, 0.98),
    ),
  refuge: () =>
    layers(hills + refuge, place(pilgrim, 525, 479, 1.12, -1) + place(sower, 342, 520, 0.93, -1), peak),
  sowing: () => layers(field + place(caravan, 108, 116, 0.64), place(sower, 619, 413, 1.94), seeds),
  harvest: () =>
    layers(place(hills, 0, 103) + bank, place(flock, 99, 47, 0.88) + place(camel, 661, 485, 0.67), peak),
  swarm: () => layers(hills + bank + tents, caravan, place(camel, 442, 558, 1.57, -1)),
  cry: () =>
    layers(
      burst(313, 342, '#ffc450bb') + hills,
      crowd(8, 38, 558, 0.92),
      place(tilt(villager, 9, 0, 0), 128, 541, 1.03, -1) + place(plea, 606, 461, 1.12),
    ),
  prayer: () => layers(city, place(mother, 391, 428, 1.53), listeners),
  prophet: () => layers(hills + bank, place(prophet, 492, 410, 1.21), listeners),
  freedom: () =>
    layers(
      dawn + path,
      crowd(6, 231, 574, 0.91),
      place(pilgrim, 445, 505, 1.54, -1) + place(messenger, 248, 573, 1.27, -1),
    ),
  warning: () =>
    layers(city, place(prophet, 625, 441, 1.06), place(tilt(villager, -12, 0, 0), 175, 511, 1.31, -1)),
  winepress: () =>
    layers(
      grove + place(visitor, 194, 413, 0.62, -1),
      press + place(gideon('closed', -22, 'labour') + labour, 566, 449, 0.88),
      place(tilt(wheat, 53, 0, 0), 278, 762, 0.76) + place(peak, 0, 42),
    ),
  greeting: () =>
    layers(grove, place(visitor, 188, 430, 1.06, -1), place(gideon('shock', 8), 625, 470, 1.26)),
  question: () =>
    layers(hills + bank, place(oak, 91, 717, 1.22), place(gideon('speaking', 9, 'ask'), 553, 402, 1.38)),
  sent: () => layers(grove, place(visitor, 222, 427, 1.38, -1), place(gideon('worried'), 707, 546, 1.06)),
  least: () =>
    layers(grove + press, place(wheat, 45, 701, 1.05), place(gideon('closed', -19, 'heart'), 543, 433, 1.61)),
  promise: () =>
    layers(
      burst(386, 391, '#ffb32688') + grove + rays,
      place(visitor, 583, 384, 1.06),
      place(gideon('', 3), 198, 497, 1.21, -1),
    ),
  sign: () =>
    layers(
      dots + hills,
      place(visitor, 692, 463, 0.8),
      place(gideon('worried', 1, 'ask'), 176, 428, 1.1, -1),
    ),
  return: () =>
    layers(
      path + place(oak, 723, 605, 0.86),
      place(departing, 168, 503, 1.02),
      place(visitor, 674, 458, 1.12),
    ),
  gift: () => layers(grove, rays, place(gideon('', -8, 'gift') + gift, 413, 359, 1.07)),
  broth: () =>
    layers(grove + place(visitor, 132, 352, 0.71, -1), place(rock + meal, 340, 671, 1.09), pouring),
  flame: () => layers(grove + burst(385, 562, '#ff762699'), place(rock + meal, 388, 679, 1.17), ignition),
  fear: () =>
    layers(
      burst(390, 454, '#fff78a99') + dots + hills,
      place(gideon('shock', 16, 'heart'), 452, 405, 1.57),
      place(rock, 88, 857, 0.9),
    ),
  peace: () =>
    layers(
      burst(276, 324, '#ffd965aa') + grove,
      place(rock, 148, 702, 0.68),
      place(gideon('closed', 8), 584, 514, 1.21) + rays,
    ),
  memorial: () => layers(grove, place(gideon('', -9), 667, 414, 0.89), place(altar, 307, 675, 1.32)),
  bulls: () =>
    layers(
      moonlit +
        '<path fill="#412749" d="M-25 371Q45 313 168 324L246 406L-25 509Z"/>' +
        place(altar, 109, 325, 0.34) +
        place(post, 109, 275, 0.24),
      place(bull, 624, 493, 0.69, -1),
      place(bull, 141, 580, 1.04),
    ),
  hilltop: () =>
    layers(
      moonlit + slope,
      place(altar, 450, 460, 0.61) + place(post, 450, 360, 0.4),
      place(gideon('', 17), 152, 567, 1.25, -1),
    ),
  servants: () =>
    layers(
      moonlit + place(altar, 511, 529, 0.87) + place(tilt(post, -28, 0, 0), 531, 411, 0.54),
      crowd(10, 233, 628, 1.04),
      place(gideon('worried', -7), 103, 562, 0.91, -1),
    ),
  morning: () =>
    layers(
      dawn + slope + place(burntOffering, 566, 485, 0.81),
      ruin,
      place(crowd(3, 0, 644, 1.53), 246, 0, 1, -1),
    ),
  search: () =>
    layers(
      hills + bank + ruin,
      place(tilt(villager, -8, 0, 0), 687, 494, 0.83),
      place(witness, 129, 473, 1.17, -1),
    ),
  demand: () => layers(doorway, place(father, 602, 396, 0.99), place(protest, 130, 513, 1.13, -1)),
  reply: () => layers(doorway, place(defence, 483, 437, 1.32), listeners),
  name: () =>
    layers(
      city + crowd(7, 198, 550, 0.85),
      place(father, 647, 444, 1.08),
      place(gideon('', 6), 274, 476, 1.36, -1),
    ),
  camp: () =>
    layers(
      hills + bank + tents,
      place(camp, 353, 671, 0.68),
      place(camel, 685, 620, 0.88, -1) + place(palm, 28, 745, 1.27),
    ),
  trumpet: () =>
    layers(
      burst(543, 410, '#ffcf4499') + dots + hills,
      crowd(8, 33, 632, 0.91),
      place(caller, 616, 444, 1.31),
    ),
  messengers: () =>
    layers(
      path + place(pilgrim, 395, 472, 0.55, -1),
      place(pilgrim, 298, 508, 1.02, -1),
      place(messenger, 546, 490, 1.85, -1),
    ),
  appeal: () =>
    layers(moonlit, place(oak, 88, 677, 0.91), place(gideon('speaking', 14, 'heart'), 411, 471, 1.41)),
  wool: () => layers(moonlit, place(gideon('', -14), 546, 368, 1.07), place(fleece, 341, 642, 1.12)),
  water: () => layers(dawn + threshingFloor, place(wheat, 62, 847, 0.72), wringing),
  again: () =>
    layers(moonlit, place(gideon('worried', 14, 'ask'), 282, 439, 1.12, -1), place(fleece, 553, 735, 0.74)),
  dew: () => layers(dawn + threshingFloor, dew, place(fleece, 392, 582, 0.88)),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
