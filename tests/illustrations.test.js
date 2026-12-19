import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { gift } from '../books/sogu/6/art/offering.js'
import { gideon } from '../books/sogu/6/art/people.js'

const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/6/'))
const reference = new URL('./fixtures/sogu-6.png', import.meta.url)
const width = 180
const height = 150
const columns = 4
const details = [
  [1, 600, 440],
  [11, 505, 666],
  [12, 234, 504],
  [12, 615, 460],
  [13, 188, 550],
  [15, 565, 681],
  [17, 470, 544],
  [19, 204, 630],
  [19, 629, 600],
  [20, 632, 384],
  [22, 460, 410],
  [30, 405, 490],
  [31, 480, 425],
  [34, 489, 488],
  [38, 196, 329],
  [38, 588, 409],
]

function bounds(index) {
  return [(index % columns) * width, Math.floor(index / columns) * height, width, height]
}

async function renderDetails() {
  const canvas = createCanvas(columns * width, Math.ceil(details.length / columns) * height)
  const context = canvas.getContext('2d')
  for (const [index, [verseNumber, centerX, centerY]] of details.entries()) {
    const { scene } = chapter.panels[verseNumber - 1]
    const svg = chapter
      .renderScene(scene)
      .replace(
        'viewBox="0 0 800 1000"',
        `width="${width}" height="${height}" viewBox="${centerX - width} ${centerY - height} ${width * 2} ${height * 2}"`,
      )
    const image = await loadImage(Buffer.from(svg))
    context.drawImage(image, ...bounds(index))
  }
  return canvas
}

function pixelChanged(current, expected, offset) {
  for (let channel = offset; channel < offset + 4; channel++) {
    if (Math.abs(current[channel] - expected[channel]) > 32) return true
  }
  return false
}

function countChanges(current, expected) {
  let changed = 0
  for (let offset = 0; offset < current.length; offset += 4) {
    if (pixelChanged(current, expected, offset)) changed++
  }
  return changed
}

if (process.argv[2] === '--preview') {
  const sheet = await renderDetails()
  writeFileSync(process.argv[3], sheet.toBuffer('image/png'), { flag: 'wx' })
} else {
  test('Judges 6 keeps reviewed faces, wrists and grips', async () => {
    const actual = await renderDetails()
    const expected = await loadImage(readFileSync(reference))
    assert.deepEqual([actual.width, actual.height], [expected.width, expected.height])
    const approved = createCanvas(expected.width, expected.height).getContext('2d')
    approved.drawImage(expected, 0, 0)
    const changed = []
    for (const [index, [verseNumber]] of details.entries()) {
      const crop = bounds(index)
      const current = actual.getContext('2d').getImageData(...crop).data
      const baseline = approved.getImageData(...crop).data
      if (countChanges(current, baseline) > width * height * 0.005) changed.push(verseNumber)
    }
    assert.deepEqual(
      changed,
      [],
      'Review changed illustrations in Soģu 6: ' + [...new Set(changed)].join(', '),
    )
  })
  test('Gideon carries the offering on the same depth plane as his hands', () => {
    const scene = chapter.renderScene('gift')
    const planes = scene.split('<g data-plane=').slice(1)
    assert(planes.some((plane) => plane.includes(gideon('', -8, 'gift')) && plane.includes(gift)))
  })
}
