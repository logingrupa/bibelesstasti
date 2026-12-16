import { ground, joint, shadow } from './geometry.js'
import { createRandom, clamp } from '../engine/drawing.js'

function altar(mesh, frame) {
  shadow(mesh, frame, 2)
  for (let row = 0; row < 3; row++) {
    for (let column = -1; column <= 1; column++) {
      const tint = [0xa77556, 0xbe9778, 0x956545][(column + row + 1) % 3]
      mesh.shape(frame, [column * 0.424, row * 0.24 + 0.14, 0], [0.413, 0.23, 0.87], tint)
    }
  }
  mesh.shape(frame, [0, 0.82, 0], [1.56, 0.19, 1.08], 0xe8c59d)
  for (const sign of [-1, 1]) mesh.shape(frame, [sign * 0.67, 1, 0.41], [0.18, 0.24, 0.19], 0xdeae76, 4, 0.62)
}
function idol(mesh, frame) {
  const { shape } = mesh
  const gold = 0xf2a524
  shape(frame, [0, 0.34, 0], [0.81, 0.68, 0.8], 0x835240, 6, 0.86)
  shape(frame, [0, 0.69, 0], [0.89, 0.12, 0.87], 0xffca66, 6)
  shape(frame, [0, 1.14, 0], [0.48, 0.8, 0.44], gold, 6, 0.75)
  shape(frame, [0, 1.66, 0], [0.62, 0.46, 0.54], gold, 6, 0.86)
  shape(frame, [0, 1.56, 0.243], [0.43, 0.22, 0.21], 0xffcd46, 6)
  for (const sign of [-1, 1]) {
    const horn = joint(frame, [sign * 0.2, 1.75, 0], 0, 0, -sign * 0.62)
    shape(horn, [0, 0.19, 0], [0.166, 0.47, 0.16], 0xffce4b, 5, 0.1)
    shape(frame, [sign * 0.123, 1.725, 0.243], [0.098, 0.066, 0.059], 0x672c2d)
    shape(frame, [sign * 0.23, 1.19, 0.08], [0.125, 0.48, 0.15], 0xffcf5a)
  }
}
function flame(mesh, frame, progress) {
  const { shape } = mesh
  for (let index = 0; index < 7; index++) {
    const angle = index * 2.4
    const height = 0.43 + 0.19 * Math.sin(angle + progress * 34)
    shape(
      frame,
      [0.22 * Math.cos(angle), height / 2, 0.22 * Math.sin(angle)],
      [0.236, height, 0.22],
      index % 2 ? 0xff7722 : 0xffdc40,
      5,
      0.04,
    )
  }
  for (let index = 0; index < 6; index++) {
    const rise = (index / 6 + progress * 1.72) % 1
    shape(
      frame,
      [rise * rise * 0.65, 0.55 + rise * 1.55, 0],
      [0.09 + rise * 0.165, 0.124, 0.135],
      0x847785,
      6,
      0.63,
    )
  }
}
function bonfire(mesh, progress) {
  altar(mesh, joint(ground, [0, 0, -0.78]))
  flame(mesh, joint(ground, [0, 0.93, -0.78]), progress)
  mesh.light = [0, 1.33, -0.55, 2.4 + Math.sin(progress * 45) * 0.38]
}
function camp(mesh, progress) {
  const { shape } = mesh
  for (const sign of [-1, 1]) {
    const tent = joint(ground, [sign * 1.88, 0, -2.14], 0, -sign * 0.32)
    shape(tent, [0, 0.71, 0], [2.12, 1.42, 2.4], 0xe0a560, 4, 0.06)
    shape(tent, [0, 0.45, 0.87], [1, 0.91, 1], 0x462236, 4, 0.02)
  }
  for (let index = 0; index < 4; index++) {
    const east = (index - 1.5) * 1.23
    if (index <= progress * 4) flame(mesh, joint(ground, [east, 0, -0.42 - (index % 2)]), progress)
  }
  mesh.light = [-1.85 + progress * 3.7, 0.66, -0.3, 1.75]
}
function graves(mesh, many, progress) {
  const { shape } = mesh
  for (const east of many ? [-1.42, 0.06, 1.43] : [0]) {
    const frame = joint(ground, [east, 0, -1.62 - Math.abs(east) * 0.47], 0, east * 0.48)
    shape(frame, [0, 0.19, 0.32], [1.29, 0.35, 1.8], 0x94684e, 8, 0.79)
    shape(frame, [0, 0.74, -0.21], [0.84, 1.29, 0.33], 0xcaa789, 7, 0.82)
    shape(frame, [0, 1.334, -0.21], [0.66, 0.19, 0.29], 0xd7b790, 7, 0.69)
    for (let index = 0; index < 5; index++) {
      const angle = index * 2.2
      const fall = index === 4 ? 0.57 * (1 - clamp(progress * 2) ** 2) : 0
      shape(
        frame,
        [Math.sin(angle) * 0.34, 0.4 + fall, 0.52 + Math.cos(angle) * 0.33],
        [0.27, 0.16, 0.27],
        0xe2c098,
        6,
        0.65,
      )
    }
  }
}
function thornBush(mesh, stem, random) {
  mesh.shape(stem, [0, 0.28, 0], [0.058, 0.62, 0.054], 0x69402d, 5, 0.24)
  for (let branch = 0; branch < 5; branch++) {
    const twig = joint(stem, [0, 0.12 + branch * 0.093, 0], 0.82 + random() * 0.72, branch * 2.39)
    mesh.shape(twig, [0, 0.15, 0], [0.03, 0.32, 0.034], 0x58312e, 5, 0.12)
    for (const side of [-1, 1]) {
      const thorn = joint(twig, [0, 0.15 + side * 0.06, 0], 0, 0, side * 1.14)
      mesh.shape(thorn, [0, 0.046, 0], [0.029, 0.11, 0.029], 0xf1bd77, 5, 0.025)
      mesh.oval(twig, [0.024 * side, 0.244, 0], [0.048, 0.078, 0.018], 0x657742, 5)
    }
  }
}
function snare(mesh, progress) {
  const random = createRandom(734)
  for (const side of [-1, 1]) {
    for (let index = 0; index < 10; index++) {
      const stem = joint(
        ground,
        [side * (1.09 + random() * 0.5), 0, random() * 2.9 - 1.85],
        random() * 0.7,
        index,
        side * (random() - 0.58),
      )
      thornBush(mesh, stem, random)
    }
  }
  const radius = 0.83 - 0.64 * progress
  const center = [0.83 - radius, 0.055, -0.2]
  mesh.targets.push({ center, radius: radius + 0.07, index: -1 })
  for (let index = 0; index < 48; index++) {
    const frame = joint(ground, center, 0, (index * Math.PI) / 24)
    mesh.shape(frame, [0, 0, radius], [radius * 0.15, 0.077, 0.082], 0x563027, 7)
    mesh.shape(frame, [0, 0.027, radius], [radius * 0.145, 0.047, 0.061], index % 2 ? 0xf9c071 : 0xc87c3a, 6)
  }
  const knot = joint(ground, [0.83, 0.07, -0.2], 0, 0.16)
  mesh.shape(knot, [0.39, 0, 0], [0.81, 0.062, 0.066], 0x99512f, 6)
  for (let turn = 0; turn < 4; turn++)
    mesh.oval(knot, [turn * 0.04, 0.009, 0], [0.038, 0.077, 0.082], turn % 2 ? 0x935026 : 0xf5af52, 8)
}
function rope(mesh, progress) {
  const split = clamp((progress - 0.29) * 3.5)
  for (const sign of [-1, 1]) {
    for (let index = 0; index < 20; index++) {
      const phase = index / 19
      const frame = joint(
        ground,
        [
          sign * (phase * 1.8 + split * 0.69),
          1.27 + 0.11 * Math.cos(phase * 6) - split * (1 - phase) * 0.59,
          0,
        ],
        index * 0.85,
        0,
        sign * split * 0.3,
      )
      mesh.shape(frame, [0, 0, 0], [0.122, 0.141, 0.15], index % 2 ? 0xb56833 : 0xeab058, 6)
    }
  }
  if (split > 0 && split < 1) mesh.light = [0, 2.4, 0.4, 4 * Math.sin(split * Math.PI)]
}
function grain(mesh, progress) {
  const time = clamp((progress - 0.16) * 1.7)
  const random = createRandom(5543)
  if (time === 0) {
    mesh.shape(ground, [0, 0.425, 0], [0.55, 0.8, 0.55], 0xc95132, 8, 1.2)
    mesh.shape(ground, [0, 0.84, 0], [0.4, 0.13, 0.4], 0x993c25, 8)
  }
  for (let index = 0; index < 63; index++) {
    const angle = random() * Math.PI * 2
    const speed = 0.4 + random() * 1.53
    const elapsed = Math.min(time, (speed + Math.sqrt(speed * speed + 2 * 9.81 * 0.61)) / 9.81)
    const distance = elapsed * speed * 1.55
    const height = Math.max(0.052, 0.662 + speed * elapsed - 4.905 * elapsed ** 2)
    const frame = joint(
      ground,
      [distance * Math.sin(angle), height, distance * Math.cos(angle)],
      elapsed * angle,
      angle,
    )
    if (index < 9 && time > 0) mesh.shape(frame, [0, 0.06, 0], [0.24, 0.15, 0.19], 0xbb5434, 5, 0.6)
    else mesh.shape(frame, [0, 0, 0], [0.086, 0.042, 0.04], 0xffcc48)
  }
}
export function props(mesh, panel, progress) {
  const prop = panel.prop
  if (prop === 'altar') altar(mesh, joint(ground, [0, 0, -0.85]))
  if (prop === 'flame') bonfire(mesh, progress)
  if (prop === 'camp') camp(mesh, progress)

  if (prop === 'grave' || prop === 'tombs') graves(mesh, prop === 'tombs', progress)
  if (prop === 'idol') idol(mesh, joint(ground, [0, 0, -1.05]))
  if (prop === 'pair') {
    for (const sign of [-1, 1]) {
      idol(mesh, joint(ground, [sign * 0.66, 0, -1]))
      flame(mesh, joint(ground, [sign * 1.31, 0, -0.52]), progress)
    }
    mesh.light = [0, 1.4, 0.22, 1.97 + Math.sin(progress * 47) * 0.36]
  }
  if (prop === 'jar') grain(mesh, progress)
  if (prop === 'rope') rope(mesh, progress)
  if (prop === 'snare') snare(mesh, progress)
}
