import { drawScene, place, plane, tilt } from '../../art/drawing.js'
import { head } from '../../art/faces.js'
import { openPalm, restingHand } from '../../art/hands.js'
import { crowd, mantle } from '../../art/figures.js'
import { burst, city, dots, hills, jug, palm, peak, river, trail } from '../../art/land.js'
import { barak, deborah, jael, sisera } from '../../4/art/characters.js'
import { listeners } from '../../4/art/listeners.js'
import { bank, camp, chariot, doorway, mount, oak, slope, wheel } from '../../4/art/valley.js'
import { angel, elderKing } from './portraits.js'
import {
  cup,
  embroidery,
  floor,
  hammer,
  ladies,
  lattice,
  mother,
  peg,
  sleeping,
  windowFrame,
} from './tent.js'
import {
  column,
  dawn,
  donkey,
  fire,
  flock,
  grain,
  highway,
  mist,
  night,
  path,
  pilgrim,
  rampart,
  ship,
  sideRoad,
  spray,
  summit,
  thunder,
  waves,
  well,
} from './valley.js'

function layers(distance, middle, front) {
  return plane('middle', distance) + plane('near', middle) + plane('front', front)
}

const teal = ['#166583', '#2a2145', '#e7ba6c', '#45bbc6']
const clay = ['#ae482e', '#54223e', '#ffbd5b', '#ee7e3f']
const king = mantle(teal) + head('king', teal)
const elder = mantle(clay) + elderKing
const shepherd = mantle(teal) + head('othniel', teal)
const singing = barak('singing')
const call = deborah({ raised: true, angle: -8 })
const quiet = jael({ mood: 'solemn', angle: -13 })
const travellers = place(pilgrim, 422, 523, 0.58) + place(pilgrim, 298, 600, 1.14, -1)
const shore = '<path fill="url(#sea)" d="M-50 463H850V1020H-50Z"/>'
const hillside = place(oak, 769, 679, 1.09) + place(oak, 63, 680, 0.8)
const gathering = crowd(10, 96, 603, 1.14)
const court = place(mother, 575, 414, 1.25)
const raisedArm = `${tilt(place(openPalm, -206, -86, 0.77), -16, -206, -86)}
<path fill="#d75029" d="M-103 119Q-138 108-152 64L-160-39L-231-21C-230 52-240 157-181 201Q-151 226-112 221Z"/>
<path fill="#692139" stroke="none" d="M-164-20Q-182 66-162 103L-194 76Q-181 117-143 134L-188 122Q-149 160-136 154L-147 214Q-212 196-219 73Q-196 146-167 156Q-222 92-210 30L-192 61Z"/>
<path fill="#ff9745" stroke="none" d="M-225-9Q-236 117-189 170Q-215 126-213 65L-223 85L-209 3Z"/>
<path fill="#692139" d="M-232-26L-157-47L-153-16L-230 4Z"/>
<path fill="none" stroke="#ffce58" d="M-229-19L-159-39M-227-4L-157-23"/>`
const handOnHeart = `${tilt(place(restingHand, -16, 188, 0.91), 24, -16, 188)}
<path fill="#126c8d" d="M64 177C99 199 173 189 205 234Q236 281 196 327C151 360 70 274 23 244Z"/>
<path fill="#132744" stroke="none" d="M40 232Q106 279 150 264L114 249Q183 261 213 236Q190 273 151 279L186 287Q165 297 124 285L169 315Q191 320 210 299Q188 370 40 242Z"/>
<path fill="#23aec4" stroke="none" d="M69 188Q102 201 172 214L132 215L176 229Q113 222 69 188Z"/>
<path fill="#132744" d="M45 163Q14 194 12 239L42 258Q49 210 77 179Z"/>
<path fill="none" stroke="#69edd8" d="M51 169Q23 199 19 241M69 178Q41 209 36 250"/>
<path fill="none" stroke="#ffe5ab" stroke-width="2.8" d="M92 195Q158 202 186 222M38 211L32 228"/>`
const scenes = {
  anthem: () =>
    layers(
      dawn + dots + place(hills, 0, 144),
      place(singing + handOnHeart, 263, 497, 1, -1),
      place(raisedArm + deborah({ mood: 'speaking', angle: 16 }), 650, 475, 1.18),
    ),
  praise: () =>
    layers(
      path + crowd(7, 157, 490, 0.65),
      place(singing, 132, 445, 1, -1) + place(call, 649, 428, 1.03),
      listeners,
    ),
  kings: () => layers(city, place(king, 561, 425, 1.36), place(tilt(elder, 6, 0, 0), 186, 517, 1.63, -1)),
  seir: () => layers(summit, thunder, peak),
  sinai: () => layers(burst(421, 298, '#ffb142aa') + summit, mist, place(peak, 800, 48, 1, -1)),
  detour: () =>
    layers(hills + place(trail, -101, 80, 0.92), sideRoad + place(pilgrim, 579, 546, 0.94, -1), hillside),
  mother: () => layers(city, place(deborah(), 506, 410, 1.56), listeners),
  gates: () =>
    layers(city, bank + gathering, place(pilgrim, 330, 545, 1.74) + place(pilgrim, 586, 585, 1.64, -1)),
  willing: () =>
    layers(
      mount + gathering,
      place(barak('forward'), 598, 451, 1.03),
      place(deborah({ mood: 'speaking' }), 242, 473, 1.35, -1),
    ),
  donkey: () =>
    layers(
      hills + highway + place(palm, 680, 683, 1.16),
      place(pilgrim, 658, 587, 1.24),
      place(donkey, 328, 586, 1.38),
    ),
  well: () => layers(city + gathering, place(well, 388, 581, 1.19), place(jug, 495, 562, 1.26) + listeners),
  awake: () =>
    layers(
      burst(391, 469, '#ffdb6c99') + dots + mount,
      place(singing, 147, 557, 1.41, -1),
      place(call, 665, 393, 1.05),
    ),
  descent: () => layers(hills + slope, tilt(gathering, -16), place(deborah({ angle: -14 }), 633, 415, 1.24)),
  staffs: () => layers(mount, slope + column(false), place(shepherd, 154, 527, 1.19, -1)),
  brooks: () =>
    layers(
      mount + crowd(9, 172, 411, 0.65) + river,
      bank + place(fire, 211, 704, 0.95),
      place(shepherd, 606, 489, 1.1),
    ),
  flocks: () =>
    layers(
      hills + place(trail, 800, 0, 1, -1) + flock,
      tilt(place(shepherd, 625, 462, 1.38), -15, 625, 462),
      place(fire, 206, 742, 1.24),
    ),
  harbour: () => layers(city + shore, ship, place(waves, 0, 651, 0.97) + place(palm, 754, 839, 1.3, -1)),
  spears: () => layers(burst(648, 354, '#ffac3399') + hills, slope + column(true), grain),
  battle: () => layers(city + bank, place(chariot, 591, 476, 0.73), place(chariot, 256, 647, 1.13, -1)),
  stars: () =>
    layers(
      night + place(hills, 0, 161),
      place(chariot, 620, 633, 0.6),
      place(sisera({ expression: 'shock' }), 201, 541, 1.32, -1),
    ),
  flood: () =>
    layers(
      hills + river,
      tilt(place(chariot, 497, 506, 1.06), -21),
      place(waves, 0, 503) + place(wheel, 71, 676, 0.91) + spray,
    ),
  hooves: () => layers(mount + bank, place(chariot, 453, 469, 1.39), spray),
  curse: () =>
    layers(
      burst(410, 362, '#ffbd4599') + '<circle cx="410" cy="362" r="209" fill="url(#fire)" stroke="none"/>',
      place(angel, 410, 382, 1.19),
      rampart,
    ),
  blessing: () =>
    layers(bank + place(oak, 270, 712, 1.09), place(camp, 305, 702, 0.79), place(jael(), 600, 483, 1.44)),
  goblet: () =>
    layers(
      doorway + place(sisera({ helmeted: false }), 117, 451, 0.94, -1),
      place(jael({ angle: -8 }), 585, 410, 1.29),
      cup,
    ),
  tools: () => layers(doorway, place(quiet, 539, 374, 1.08), floor + place(hammer, 179, 646, 1.07) + peg),
  stillness: () => layers(doorway, place(quiet, 615, 362, 1.13), sleeping),
  lattice: () => layers(path + windowFrame, place(mother, 517, 457, 1.7), lattice),
  court: () => layers(windowFrame, ladies, court),
  cloth: () => layers(windowFrame, court, tilt(embroidery, -7)),
  sunrise: () =>
    layers(dawn + place(hills, 0, 96), place(trail, 0, 49) + travellers, grain + place(palm, 102, 823, 1.12)),
}
export function renderScene(scene) {
  return drawScene(scenes, scene)
}
