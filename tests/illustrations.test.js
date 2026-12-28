import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { gift } from '../books/sogu/6/art/offering.js'
import { gideon } from '../books/sogu/6/art/people.js'
import { signal, drinking } from '../books/sogu/7/art/people.js'
const catalog = readCatalog()
function judges(number) {
  return loadChapter(catalog.find((entry) => entry.path === 'sogu/' + number + '/'))
}
const width = 180
const height = 150
const columns = 4
const crops = {
  6: [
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
  ],
  7: [
    [1, 601, 449],
    [4, 273, 465],
    [5, 312, 526],
    [5, 483, 522],
    [6, 399, 555],
    [6, 536, 479],
    [10, 197, 433],
    [11, 244, 568],
    [13, 145, 622],
    [14, 618, 469],
    [15, 460, 521],
    [17, 676, 480],
    [20, 242, 560],
    [20, 368, 538],
    [20, 682, 537],
    [21, 382, 529],
  ],
  8: [
    [1, 640, 540],
    [1, 318, 590],
    [2, 560, 560],
    [3, 190, 500],
    [5, 330, 540],
    [6, 180, 520],
    [6, 560, 500],
    [10, 236, 560],
    [10, 590, 560],
    [12, 350, 480],
    [14, 250, 700],
    [15, 440, 560],
    [19, 400, 340],
    [20, 262, 476],
    [20, 200, 740],
    [22, 420, 500],
    [24, 540, 560],
    [26, 190, 460],
    [27, 400, 420],
    [31, 380, 620],
  ],
}

function bounds(index) {
  return [(index % columns) * width, Math.floor(index / columns) * height, width, height]
}

async function renderDetails(number) {
  const chapter = await judges(number)
  const details = crops[number]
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

async function compareDetails(number) {
  const actual = await renderDetails(number)
  const reference = new URL('./fixtures/sogu-' + number + '.png', import.meta.url)
  const details = crops[number]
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
    'Review changed illustrations in Soģu ' + number + ': ' + [...new Set(changed)].join(', '),
  )
}

if (process.argv[2] === '--preview') {
  const number = Number(process.argv[4] ?? 6)
  assert(Object.hasOwn(crops, number), 'Unknown Judges chapter')
  const sheet = await renderDetails(number)
  writeFileSync(process.argv[3], sheet.toBuffer('image/png'), { flag: 'wx' })
} else {
  for (const number of Object.keys(crops)) {
    test('Judges ' + number + ' keeps reviewed faces, wrists and grips', () => compareDetails(number))
  }
  test('Gideon carries the offering on the same depth plane as his hands', async () => {
    const chapter = await judges(6)
    const scene = chapter.renderScene('gift')
    const planes = scene.split('<g data-plane=').slice(1)
    assert(planes.some((plane) => plane.includes(gideon('', -8, 'gift')) && plane.includes(gift)))
  })
  test('The drinking hand, horn and torch move with their owners', async () => {
    const chapter = await judges(7)
    for (const [scene, figure] of [
      ['thirst', drinking],
      ['handful', drinking],
      ['signal', signal],
    ]) {
      const planes = chapter.renderScene(scene).split('<g data-plane=').slice(1)
      assert(
        planes.some((plane) => plane.includes(figure)),
        scene,
      )
    }
  })
}
