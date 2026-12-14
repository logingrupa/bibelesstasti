import { readFileSync } from 'node:fs'
import { build } from 'esbuild'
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
export async function bundleScript(entry) {
  const options = typeof entry === 'string' ? { entryPoints: [entry] } : { stdin: entry }
  const result = await build({
    ...options,
    bundle: true,
    write: false,
    format: 'iife',
    charset: 'utf8',
    target: 'es2022',
  })
  return result.outputFiles[0].contents
}
export function bundleChapter(chapter, links, root = process.cwd()) {
  const navigation = `<nav class="chapter-links" aria-label="Nodaļas">${links}</nav>`
  const data = JSON.stringify({ ...chapter, navigation })
  return bundleScript({
    resolveDir: root,
    contents: `import {renderScene} from './books/${chapter.path}art/scenes.js'
 document.dispatchEvent(new CustomEvent('comic-ready',{detail:{...${data},renderScene}}))`,
  })
}
