import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { fileURLToPath } from 'node:url'
import { drawIllustration } from '../shared/illustration.js'
import { translationLabel } from '../shared/links.js'
for (const name of ['bangers', 'lora']) {
  for (const subset of [0, 1]) {
    const path = new URL('../reader/fonts/' + name + '-' + subset + '.woff2', import.meta.url)
    GlobalFonts.registerFromPath(fileURLToPath(path), name)
  }
}
function wrapExcerpt(context, text) {
  const words = text.trim().split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? line + ' ' + word : word
    if (!line || context.measureText(next).width <= 515) {
      line = next
      continue
    }
    lines.push(line)
    if (lines.length === 4) {
      lines[3] = line.replace(/[,;:.?!]+$/, '') + '…'
      return lines
    }
    line = word
  }
  return [...lines, line]
}

function drawVeil(context) {
  const veil = context.createLinearGradient(445, 0, 822, 42)
  for (const [offset, color] of [
    [0, '#151329'],
    [0.34, '#151329'],
    [0.67, '#151329b8'],
    [1, '#15132900'],
  ])
    veil.addColorStop(offset, color)
  context.fillStyle = veil
  context.fillRect(0, 0, 1200, 630)
}
function drawFrame(context) {
  context.fillStyle = '#dd917419'
  for (let row = 0; row < 48; row++)
    for (let column = 0; column < Math.max(0, 26 - row); column++) {
      context.beginPath()
      context.arc(column * 14, row * 14, 3, 0, 2 * Math.PI)
      context.fill()
    }
  context.strokeStyle = '#ffd786ba'
  context.lineWidth = 2
  context.strokeRect(17, 17, 1166, 596)
}
function createCover() {
  const canvas = createCanvas(1200, 630)
  const context = canvas.getContext('2d')
  context.fillStyle = '#151329'
  context.fillRect(0, 0, 1200, 630)
  return context
}
function drawTitle(context, title, left, baseline, size, width) {
  context.save()
  context.translate(left, baseline)
  context.rotate(-0.05)
  context.font = size + 'px bangers'
  const scale = Math.min(1, width / context.measureText(title).width)
  context.scale(scale, scale)
  context.lineWidth = 10
  context.lineJoin = 'round'
  context.strokeStyle = '#160f20'
  context.strokeText(title, 0, 0)
  context.fillStyle = '#ae5025'
  context.fillText(title, 3, 6)
  context.fillStyle = '#fff0bb'
  context.fillText(title, 0, 0)
  context.restore()
}
function drawPanelTitle(context, title) {
  context.font = '82px bangers'
  if (context.measureText(title).width <= 565 || !title.includes(' ')) {
    return drawTitle(context, title, 63, 246, 139, 565)
  }
  const spaces = [...title.matchAll(/ /g)].map((match) => match.index)
  const balance = (index) =>
    Math.abs(
      context.measureText(title.slice(0, index)).width - context.measureText(title.slice(index + 1)).width,
    )
  const split = spaces.sort((first, second) => balance(first) - balance(second))[0]
  drawTitle(context, title.slice(0, split), 63, 186, 75, 565)
  drawTitle(context, title.slice(split + 1), 63, 280, 75, 565)
}

function encodeCover(context, format) {
  return format === 'jpg' ? context.canvas.encode('jpeg', 85) : context.canvas.encode('png')
}

export async function renderCover(chapter, { verseNumber, language }, format = 'png') {
  const { panels, verses, name, number } = chapter
  const context = createCover()
  const panel = panels[(verseNumber || 1) - 1]
  const landscape = panel.closeUp ? [480, -72, 760, 950] : [370, -115, 840, 1050]
  await drawIllustration(context, panel, chapter, landscape, [409, -38, 816, 1020])
  drawVeil(context)
  drawFrame(context)
  context.fillStyle = '#ffd786'
  context.font = '30px lora'
  const reference = verseNumber ? panel.reference : name + ' · ' + number + '. nodaļa'
  context.fillText((reference + translationLabel(language)).toLocaleUpperCase('lv'), 70, 84, 555)
  drawPanelTitle(context, verseNumber ? panel.title : chapter.title)
  context.font = '29px lora'
  context.fillStyle = '#fff5df'
  const story = verseNumber ? verses[language][verseNumber - 1] : panels[0].beats[0]
  wrapExcerpt(context, story).forEach((line, index) => context.fillText(line, 70, 335 + 44 * index, 530))
  context.fillStyle = '#e7b369'
  context.fillRect(72, 537, 67, 3)
  context.font = '22px lora'
  context.fillText('BĪBELES STĀSTI', 159, 546)
  return encodeCover(context, format)
}

export async function renderLibraryCover(chapters) {
  const context = createCover()
  const featured = chapters.slice(0, 3)
  const width = 720 / featured.length
  for (const [index, chapter] of featured.entries()) {
    const left = 540 + index * width
    const size = Math.max(520, width + 110)
    context.save()
    context.beginPath()
    context.moveTo(left, 0)
    context.lineTo(left + width - 10, 0)
    context.lineTo(left + width - 120, 630)
    context.lineTo(left - 110, 630)
    context.closePath()
    context.clip()
    await drawIllustration(context, chapter.panels[0], chapter, [
      left + (width - size) / 2 - 55,
      0,
      size,
      size * 1.25,
    ])
    context.restore()
  }
  drawFrame(context)
  drawTitle(context, 'Bībeles', 55, 244, 175, 425)
  drawTitle(context, 'stāsti', 58, 437, 187, 380)
  context.fillStyle = '#ffcb78'
  context.font = '30px lora'
  context.fillText('Lasīsim kopā!', 69, 514)
  return encodeCover(context, 'jpg')
}
