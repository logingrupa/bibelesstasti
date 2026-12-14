import { createCanvas, loadImage } from '@napi-rs/canvas'
import { renderLandscape } from '../reader/engine/landscape.js'

export async function drawIllustration(
  context,
  panel,
  { portraits, renderScene },
  landscape,
  portraitBounds = landscape,
) {
  const { scene, hour, weather } = panel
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
  context.drawImage(sky, ...landscape)
  const portrait = portraits[panel.actor]
  const illustration = portrait || renderScene(scene).replace('<svg ', '<svg width="800" height="1000" ')
  const art = await loadImage(Buffer.from(illustration))
  context.drawImage(art, ...(portrait ? portraitBounds : landscape))
  context.drawImage(air, ...landscape)
}
