import { place, tilt } from '../../art/drawing.js'
import { walker } from '../../art/figures.js'
import { raisedFist } from '../../art/hands.js'
import { woman } from '../../4/art/robes.js'
import { portrait } from './portraits.js'
import { robe, shirt } from './clothes.js'
import { asking, grip, handOnChest, hornArm, raised, threshingArm } from './arms.js'

const amber = ['#d48636', '#663442', '#ffda7c', '#ffc755']
const slate = ['#486283', '#302345', '#ffd68a', '#8497bd']
const green = ['#517c64', '#193646', '#f4bd69', '#8fc774']
export const mother = woman(green, 'villager', { mood: 'solemn', angle: -12 })
export const plea = woman(green, 'villager', { raised: true, angle: 8 })
export const sower = walker('#b7542a', 'M11 17L-34 40L-72 34L-83 25L-81 34L-96 30Q-98 42-77 45L-36 60L23 34Z')
export const messenger =
  walker('#992c3b', 'M-2 17L-42 45L-58 24L-70 31L-47 62L18 33Z') +
  tilt(place(raisedFist, -68, 18, 0.17), -31, -68, 18)
const linen = ['#fff0c1', '#ac674b', '#f2b34e', '#fffdea']
const red = ['#bb4430', '#5b2338', '#ffca62', '#ff8035']
const plum = ['#735087', '#371f49', '#ffcf80', '#bd86a1']

export function gideon(mood = '', angle = 0, gesture = '') {
  const expression = portrait('gideon', null, mood)
  const arm = gesture === 'ask' ? asking : gesture === 'heart' ? handOnChest : ''
  return shirt(gesture) + tilt(expression, angle, 0, 66) + arm
}
export const staff =
  '<path fill="#975039" d="M-9-360Q-21-382 9-369L12 460H-7Z"/><path stroke="#ffcb76" d="M-3-356L0 404"/>'
export const departing = tilt(gideon('', -6), -10, 0, 0)

const staffSleeve = `<path fill="#fff0c1" d="M-120 115Q-194 81-226 240Q-244 332-160 305L-97 232L-157 190L-174 201"/>
<path fill="#c17e55" stroke="none" d="M-210 222L-183 267L-136 248L-163 287L-134 264Q-220 356-223 253Z"/>
<path fill="#ffb745" d="M-176 205L-148 174L-91 217L-116 246Z"/>`
export const visitor =
  robe(linen, true) +
  portrait('visitor', linen) +
  staffSleeve +
  place(staff, -110, 131) +
  grip(-141, 205, 0.81, -27, -1)
export const prophet = robe(plum, true) + portrait('prophet', plum, 'speaking') + raised(plum)
export const father = robe(red) + portrait('father', red)
export const defence = robe(red, true) + portrait('father', red, 'speaking') + raised(red)
export const villager = robe(amber) + portrait('villager', amber, 'closed')
export const witness = robe(slate) + portrait('villager', slate, 'speaking')
export const protest = robe(slate, true) + portrait('villager', slate, 'shock') + raised(slate, true)
export const labour = threshingArm + tilt(place(staff, -85, 247, 0.6), 62, -85, 247) + grip(-39, 247, 0.84)
export const horn = `<path fill="url(#gold)" d="M-31 47Q-157 94-229-15Q-248-45-256-104L-364-46Q-301 145-38 60Z"/>
<path fill="#ab5033" stroke="none" d="M-41 58Q-274 144-352-41L-306-51Q-244 92-41 58Z"/>
<path fill="#442438" d="M-367-45Q-403-88-315-114Q-268-128-255-103Q-249-68-367-45Z"/>
<path fill="none" stroke="#ffdd84" stroke-width="6" d="M-327-27L-262-60M-314-9L-255-46M-302 9L-243-31M-279 29L-235-16M-245 45L-217 7"/>`

export const caller = tilt(gideon('closed', 0, 'horn') + horn + hornArm, 10, 0, 0)
