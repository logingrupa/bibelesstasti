import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas'
import { fileURLToPath } from 'node:url'
import { renderLandscape } from '../reader/engine/landscape.js'
for (const name of ['bangers', 'lora']) {
  for (const subset of [0, 1]) {
    const path = new URL('../reader/fonts/' + name + '-' + subset + '.woff2', import.meta.url)
    GlobalFonts.registerFromPath(fileURLToPath(path), name)
  }
}
function wrapExcerpt(context, text) {
  const words = text.split(/\s+/)
  const lines = []
  let line = ''
  for (const word of words) {
    const next = line ? line + ' ' + word : word
    if (context.measureText(next).width <= 515) {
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

async function drawIllustration(context, panel, { portraits, renderScene }) {
  const { scene, hour, weather, closeUp } = panel
  const sky = createCanvas(800, 1000),
    air = createCanvas(800, 1000)
  const animate = renderLandscape(
    sky.getContext('2d'),
    air.getContext('2d'),
    { setAttribute() {} },
    panel,
    hour,
    'summer',
    weather,
  )
  animate(1.7)
  const landscape = closeUp ? [480, -72, 760, 950] : [370, -115, 840, 1050]
  context.drawImage(sky, ...landscape)
  const portrait = portraits[panel.actor]
  const illustration =
    portrait || renderScene(scene).replace('<illustration ', '<illustration width="800" height="1000" ')
  const art = await loadImage(Buffer.from(illustration))
  if (portrait) context.drawImage(art, 409, -38, 816, 1020)
  else context.drawImage(art, ...landscape)
  context.drawImage(air, ...landscape)
}
function drawFrame(context) {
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
export async function renderCover(chapter, { verseNumber, language }) {
  const { panels, verses, name, number } = chapter
  const canvas = createCanvas(1200, 630)
  const context = canvas.getContext('2d')
  context.fillStyle = '#151329'
  context.fillRect(0, 0, 1200, 630)
  await drawIllustration(context, panels[(verseNumber || 1) - 1], chapter)
  drawFrame(context)
  context.fillStyle = '#f0bd6d'
  context.font = '25px lora'
  const reference = verseNumber ? number + ':' + verseNumber : number + '. NODAĻA'
  context.fillText(name.toLocaleUpperCase('lv') + '   /   ' + reference, 70, 84)
  context.save()
  context.translate(63, 246)
  context.rotate(-0.05)
  context.font = '139px bangers'
  const title = verseNumber ? panels[verseNumber - 1].title : chapter.title
  const scale = Math.min(1, 565 / context.measureText(title).width)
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
  context.font = '29px lora'
  context.fillStyle = '#fff5df'
  const story = verseNumber ? verses[language][verseNumber - 1] : panels[0].beats[0]
  wrapExcerpt(context, story).forEach((line, index) => context.fillText(line, 70, 335 + 44 * index, 530))
  context.fillStyle = '#e7b369'
  context.fillRect(72, 537, 67, 3)
  context.font = '22px lora'
  context.fillText('BĪBELES STĀSTI', 159, 546)
  return canvas.encode('png')
}
