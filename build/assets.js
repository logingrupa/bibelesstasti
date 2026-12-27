import { readFileSync } from 'node:fs'
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
export const shortHash = (source) => createHash('sha256').update(source).digest('hex').slice(0, 16)
export function licenseBanner(name) {
  const filename = name === 'wgpu-matrix' ? 'LICENSE.md' : 'LICENSE'
  return (
    '/* ' +
    name +
    '\n' +
    readFileSync('node_modules/' + name + '/' + filename, 'utf8')
      .replaceAll('\r', '')
      .trim() +
    '\n*/'
  )
}
export function fontStyles() {
  return ['bangers', 'lora']
    .map((name) => {
      const license = readFileSync(`reader/fonts/${name}-OFL.txt`, 'utf8').trim()
      const faces = ['U+0000-00FF,U+2000-206F', 'U+0100-024F'].map((range, index) => {
        const bytes = readFileSync(`reader/fonts/${name}-${index}.woff2`).toString('base64')
        return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${bytes}) format('woff2');unicode-range:${range};font-display:swap}`
      })
      return '/*' + license + '*/\n' + faces.join('\n')
    })
    .join('\n')
}
function bundle(options) {
  return build({
    ...options,
    bundle: true,
    write: false,
    format: 'iife',
    charset: 'utf8',
    target: 'es2022',
  })
}
export async function bundleScript(entry, options = {}) {
  const result = await bundle({
    ...(typeof entry === 'string' ? { entryPoints: [entry] } : { stdin: entry }),
    ...options,
  })
  return result.outputFiles[0].contents
}
export async function bundleAtlas() {
  const license =
    '/* Leaflet\n' + readFileSync('node_modules/leaflet/LICENSE', 'utf8').replaceAll('\r', '').trim() + '\n*/'
  const result = await bundle({
    entryPoints: ['reader/atlas.js'],
    outdir: 'dist/assets',
    globalName: 'ComicAtlas',
    minify: true,
    banner: { js: license, css: license },
    loader: { '.png': 'dataurl' },
  })
  return result.outputFiles
}
export function bundleChapter(chapter, links, root = process.cwd()) {
  const navigation = `<nav class="chapter-links" aria-label="Nodaļas">${links}</nav>`
  const content = { ...chapter, navigation }
  delete content.libraryDescription
  delete content.hasWorld
  delete content.hasMessenger
  delete content.has3dStory
  const data = JSON.stringify(content)
  return bundleScript({
    resolveDir: root,
    contents: `import {renderScene} from './books/${chapter.path}art/scenes.js'
 document.dispatchEvent(new CustomEvent('comic-ready',{detail:{...${data},renderScene}}))`,
  })
}
