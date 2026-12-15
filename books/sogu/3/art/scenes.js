import { drawScene } from '../../art/drawing.js'
import { nations } from './nations.js'
import { palace } from './palace.js'
import { escape } from './escape.js'

const scenes = { ...nations, ...palace, ...escape }

export function renderScene(scene) {
  return drawScene(scenes, scene)
}
