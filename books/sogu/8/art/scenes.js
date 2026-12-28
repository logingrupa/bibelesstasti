import { drawScene, layers, place, tilt } from '../../art/drawing.js'
import { crowd } from '../../art/figures.js'
import { burst, glint, hills, river } from '../../art/land.js'
import { listeners } from '../../4/art/listeners.js'
import { bank, oak, wheat } from '../../4/art/valley.js'
import { dawn, flock, path } from '../../5/art/valley.js'
import { altar } from '../../6/art/offering.js'
import { gideon, horn, messenger, mother } from '../../6/art/people.js'
import { moonlit } from '../../6/art/valley.js'
import { running } from '../../7/art/valley.js'
import {
  adornedCamel,
  bread,
  caravanRoad,
  desert,
  evening,
  fugitiveKings,
  grapes,
  idol,
  lookoutRidge,
  memory,
  mourners,
  ofra,
  overgrown,
  scatteredThorns,
  tabor,
  thorns,
  tomb,
  weary,
  wideCamp,
} from './land.js'
import {
  accuser,
  appeased,
  brothers,
  elder,
  household,
  jether,
  kinsman,
  official,
  petitioner,
  scribe,
  shechemite,
  townsman,
  zalmunna,
  zebah,
} from './people.js'
import {
  climb,
  distantTower,
  dust,
  entrance,
  homestead,
  ledge,
  penuel,
  rubble,
  shechem,
  street,
  stump,
  town,
} from './town.js'
import {
  balance,
  chain,
  collection,
  crescent,
  earring,
  ephod,
  falling,
  garment,
  purpleCloth,
} from './treasure.js'

const plain = hills + bank
const scenes = {
  quarrel: () =>
    layers(
      dawn + bank,
      place(kinsman('speaking'), 92, 604, 0.86, -1) + place(accuser, 318, 566, 1.02, -1),
      place(gideon('worried', -5), 640, 530, 1.32),
    ),
  harvest: () =>
    layers(plain, place(gideon('speaking', 7, 'heart'), 574, 450, 1.3), place(grapes, 170, 610, 1.24)),
  peaceable: () =>
    layers(
      plain + crowd(5, 300, 560, 0.8),
      place(gideon('closed', -6, 'heart'), 628, 472, 1.2),
      place(appeased, 190, 480, 1.24, -1),
    ),
  crossing: () => layers(plain + river, weary, place(gideon('closed', -14), 556, 600, 1.02)),
  plea: () =>
    layers(town + street, place(weary, 250, 132, 0.68), place(gideon('worried', -8, 'ask'), 540, 500, 1.24)),
  refusal: () =>
    layers(
      entrance,
      place(townsman(''), 690, 520, 0.9) + place(official, 392, 470, 1.12),
      place(bread, 180, 752),
    ),
  threat: () => layers(desert, place(gideon('speaking', 9), 420, 400, 1.36), place(thorns, 0, -78)),
  ascent: () => layers(hills + distantTower, climb, place(messenger, 566, 640, 1.9, -1)),
  tower: () =>
    layers(
      plain + place(penuel, 268, 690, 1.06),
      crowd(5, 40, 790, 1.1),
      place(gideon('speaking', 11, 'ask'), 616, 560, 1.06),
    ),
  karkor: () => layers(wideCamp, place(zebah(''), 236, 520, 1.08, -1), place(zalmunna(''), 590, 548, 1.12)),
  unguarded: () => layers(wideCamp, place(lookoutRidge, 0, 40), crowd(8, 40, 806, 1.5)),
  flight: () => layers(caravanRoad + place(running, -40, 262, 0.5), fugitiveKings, ''),
  homeward: () => layers(dawn + path, crowd(9, 250, 560, 0.86), place(gideon('', -8), 250, 566, 1.16, -1)),
  names: () =>
    layers(town + street, place(gideon('', 9), 640, 432, 0.98), place(scribe, 268, 430, 1.16) + ledge),
  captives: () =>
    layers(
      entrance,
      place(zalmunna('closed'), 336, 452, 0.68) + place(zebah('closed'), 476, 440, 0.7),
      place(elder('shock'), 116, 580, 1.02, -1) + place(gideon('speaking', -5, 'ask'), 640, 548, 1.12),
    ),
  reckoning: () =>
    layers(
      town + street,
      place(elder('closed'), 180, 500, 0.98, -1) + place(tilt(townsman('closed'), -8, 0, 0), 470, 516, 0.94),
      scatteredThorns,
    ),
  ruin: () => layers(plain + place(stump, 330, 660, 1.12), dust, rubble),
  question: () =>
    layers(
      memory(tabor),
      place(zebah(''), 128, 640, 0.86, -1) + place(zalmunna('speaking'), 350, 682, 0.84, -1),
      place(gideon('worried', -6), 592, 574, 1.1),
    ),
  brothers: () =>
    layers(
      memory(place(brothers, 206, 306, 0.86)) + bank,
      '',
      place(gideon('closed', -12, 'heart'), 420, 640, 1.06),
    ),
  boy: () =>
    layers(
      desert + crowd(4, 40, 560, 0.8),
      place(gideon('speaking', 6), 640, 400, 1.02),
      place(jether, 262, 476, 1.12, -1),
    ),
  crescents: () =>
    layers(desert, place(gideon('closed', -10), 142, 470, 1.02, -1), place(adornedCamel, 440, 660, 1.66)),
  request: () =>
    layers(
      plain + crowd(8, 300, 560, 0.8),
      place(gideon('worried', 5), 634, 440, 1.16),
      place(petitioner, 196, 548, 1.06, -1),
    ),
  answer: () =>
    layers(
      burst(400, 380, '#ffc84aa8') + plain,
      place(gideon('speaking', -4, 'ask'), 520, 420, 1.26),
      place(listeners, -40, 150, 0.86),
    ),
  spoil: () =>
    layers(
      plain + crowd(7, 40, 580, 0.8),
      place(gideon('speaking', 4, 'heart'), 560, 452, 1.22),
      place(garment, 190, 800, 0.66) + place(earring, 186, 742, 1.2) + place(glint, 146, 716, 0.6),
    ),
  cloak: () => layers(plain, falling, place(collection, 400, 720, 0.98)),
  weight: () =>
    layers(
      plain,
      place(balance, 400, 474, 0.96),
      place(purpleCloth, 196, 764, 0.84) + place(chain, 594, 772, 0.68),
    ),
  ephod: () =>
    layers(
      burst(400, 430, '#ffbe3a99') + ofra,
      place(ephod, 400, 536, 0.92),
      crowd(4, 20, 800, 1.3) + crowd(4, 560, 806, 1.3),
    ),
  rest: () =>
    layers(
      dawn + bank,
      place(flock, 70, 60, 0.84) + place(mother, 560, 470, 1.06),
      place(wheat, 40, 930, 1.2) + place(wheat, 470, 960, 1.1),
    ),
  home: () => layers(ofra + homestead, '', place(gideon('', -4), 250, 560, 1.14, -1)),
  sons: () => layers(ofra + homestead, '', household),
  shechem: () => layers(shechem, '', place(shechemite, 428, 404, 1.2)),
  burial: () => layers(evening + tomb, place(oak, 742, 700, 0.8), mourners),
  idols: () => layers(moonlit + bank, place(idol, 410, 600, 1.05), crowd(12, 40, 780, 1.24)),
  forgotten: () => layers(evening, place(altar, 400, 690, 1.24), overgrown),
  remembrance: () =>
    layers(
      evening + homestead,
      place(tilt(horn, -8, 0, 0), 610, 690, 1.16),
      place(crescent, 190, 716, 0.8) + place(earring, 92, 730, 0.72),
    ),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
