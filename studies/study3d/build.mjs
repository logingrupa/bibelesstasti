import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildSync } from 'esbuild'

const file = (path) => new URL(path, import.meta.url)
const script = buildSync({
  entryPoints: [fileURLToPath(file('./main.js'))],
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
  legalComments: 'none',
  target: 'es2021',
}).outputFiles[0].text
const license = readFileSync(file('./node_modules/three/LICENSE'), 'utf8')
const markup = readFileSync(file('./template.html'), 'utf8')
const judge = readFileSync(file('../../books/sogu/portraits/judge.svg'), 'utf8').trim()
const code = '/*' + license + '*/\n' + script.replace(/<\/script/gi, '<\\/script')
writeFileSync(
  file('../sogu-2-izpete.html'),
  markup.replace('<!--judge-->', () => judge).replace('<!--demo-->', () => '<script>' + code + '</script>'),
)
