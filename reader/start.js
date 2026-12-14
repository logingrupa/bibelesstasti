import { chapter } from './context.js'

const fontsReady = Promise.allSettled(
  ['lora', 'bangers'].map((family) => document.fonts.load('16px ' + family, 'AaĀā')),
)
document.addEventListener(
  'comic-ready',
  async function startReader(event) {
    Object.assign(chapter, event.detail)
    await fontsReady
    await import('./main.js')
  },
  { once: true },
)
