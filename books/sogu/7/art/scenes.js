import { drawScene, layers, place, repeat, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { burst, hills, palm, peak, river } from '../../art/land.js'
import { listeners } from '../../4/art/listeners.js'
import { bank, camp, slope } from '../../4/art/valley.js'
import { dawn, path, pilgrim } from '../../5/art/valley.js'
import { gideon, messenger, sower } from '../../6/art/people.js'
import { camel, caravan, moonlit, tents } from '../../6/art/valley.js'
import { companion, dreamer, drinking, flame, kneeling, purah, signal, watchman } from './people.js'
import {
  dream,
  equipment,
  march,
  morningCamp,
  provisions,
  reeds,
  ridge,
  running,
  clash,
  shattered,
  soldiers,
  spring,
  valley,
} from './valley.js'

const lookout = place(camp, 628, 576, 0.41) + place(flame, 501, 600, 0.42)
const hillside = place(ridge, 0, 45)
const torchbearers = repeat(6, (index) =>
  place(watchman, 78 + index * 130, 594 - index * 5, 1.01 + (index % 3) * 0.08),
)
const scenes = {
  harod: () =>
    layers(
      dawn + morningCamp + spring,
      place(camp, 295, 575, 0.29),
      place(gideon('', -5), 601, 449, 1.53) + reeds,
    ),
  multitude: () =>
    layers(
      hills + bank + soldiers,
      crowd(12, 36, 659, 1.05),
      place(gideon('worried', 13, 'heart'), 387, 451, 1.4, -1),
    ),
  returning: () =>
    layers(
      path + crowd(7, 435, 451, 0.72),
      march,
      place(sower, 381, 554, 1.85) + place(messenger, 132, 588, 1.88),
    ),
  selection: () =>
    layers(
      morningCamp + spring,
      place(crowd(6, 0, 0), 572, 555, 0.69),
      place(gideon('worried', -9, 'ask'), 599, 378, 1.22),
    ),
  thirst: () =>
    layers(
      hills + bank + spring,
      place(kneeling, 606, 472, 0.77),
      place(drinking, 195, 451, 1.18, -1) + reeds,
    ),
  handful: () =>
    layers(
      hills + bank + place(spring, 800, -15, 1, -1),
      place(kneeling, 132, 454, 0.58, -1),
      place(drinking, 587, 456, 1.56),
    ),
  chosen: () =>
    layers(
      burst(346, 382, '#ffb637ad') + hills + bank,
      crowd(9, 65, 568, 0.97),
      place(gideon('closed', -10, 'heart'), 609, 453, 1.22),
    ),
  supplies: () =>
    layers(
      path + place(march, 3, 118, 0.72),
      place(camp, 628, 491, 0.35) + place(crowd(4, 0, 0), 592, 553, 0.84),
      peak + provisions,
    ),
  command: () => layers(moonlit, place(camp, 559, 634, 0.77), place(gideon('shock', 11), 389, 434, 1.63, -1)),
  helper: () =>
    layers(moonlit + ridge, place(gideon('worried', -4), 657, 449, 1.06), place(purah, 197, 433, 1.39, -1)),
  descent: () =>
    layers(
      valley + place(palm, 738, 669, 1.53),
      hillside,
      place(tilt(purah, -14, 0, 0), 629, 469, 1.05) +
        place(tilt(gideon('worried', -8), -17, 0, 0), 256, 546, 1.2),
    ),
  countless: () =>
    layers(
      valley + place(tents, 13, 63),
      place(caravan, 0, 188, 0.89),
      place(camel, 226, 563, 1.18) + place(camel, 641, 655, 0.76, -1),
    ),
  dream: () =>
    layers(
      moonlit,
      place(dream, 48, -17, 0.89),
      place(dreamer, 146, 622, 1.02, -1) + place(companion, 672, 649, 0.87) + place(flame, 395, 806, 0.81),
    ),
  meaning: () =>
    layers(
      valley + place(camp, 380, 572, 0.39),
      place(companion, 166, 404, 1.24, -1),
      place(gideon('shock', 2), 618, 469, 1.57),
    ),
  worship: () =>
    layers(
      moonlit + place(camp, 107, 608, 0.56),
      place(tilt(gideon('closed', -27, 'heart'), -22, 0, 0), 488, 459, 1.66),
      hillside,
    ),
  companies: () => layers(moonlit + place(soldiers, 0, -124), ridge, equipment),
  example: () => layers(valley, place(gideon('speaking', 4, 'ask'), 369, 403, 1.17, -1), listeners),
  order: () =>
    layers(
      moonlit + place(camp, 351, 508, 0.75),
      place(soldiers, 0, 49),
      place(gideon('speaking', 8), 387, 506, 1.36),
    ),
  midnight: () => layers(valley + lookout, place(crowd(2, 0, 0), 636, 533, 0.88), ridge + shattered),
  signal: () =>
    layers(
      place(moonlit, 800, 0, 1, -1) + burst(372, 456, '#fe782661'),
      place(tents, 0, 102),
      place(signal, 404, 492, 1.01),
    ),
  stand: () =>
    layers(moonlit + place(tents, 72, 49, 0.81), place(running, 24, 58, 0.81), ridge + torchbearers),
  rout: () => layers(moonlit + place(caravan, 97, 123, 0.82), running, clash),
  pursuit: () =>
    layers(
      dawn + path + place(caravan, 143, 69, 0.79),
      place(running, 86, 121, 0.86),
      place(messenger, 206, 496, 1.82, -1) + place(sower, 440, 577, 1.58, -1),
    ),
  summons: () =>
    layers(
      hills + slope + place(crowd(5, 0, 0), 493, 459, 0.82),
      place(palm, 76, 711, 1.12),
      place(messenger, 321, 496, 1.88, -1),
    ),
  jordan: () =>
    layers(
      hills + bank + river,
      place(pilgrim, 327, 552, 1.14, -1) + place(sower, 147, 572, 1.23, -1),
      place(gideon('', -6), 627, 439, 1.18) + reeds,
    ),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
