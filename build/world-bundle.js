import { publishPeople } from './people.js'
import { build } from 'vite'
import { shallot } from '@dylanebert/shallot/vite'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { worldData, terrainNotice } from './world-data.js'
import { escapeHtml } from '../shared/html.js'
import { paletteTable } from './palette.js'
const version = (source) => createHash('sha256').update(source).digest('hex').slice(0, 16)
async function runtime() {
  const [result] = await build({
    configFile: false,
    mode: 'production',
    envDir: false,
    publicDir: false,
    base: './',
    logLevel: 'error',
    plugins: shallot(),
    define: {
      'import.meta.env.PALETTE': JSON.stringify(paletteTable()),
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      write: false,
      emptyOutDir: false,
      minify: true,
      lib: { entry: 'reader/world/main.js', name: 'JudgesWorld', formats: ['iife'] },
      rolldownOptions: { output: { codeSplitting: false } },
    },
  })
  const [chunk] = result.output
  assert(
    result.output.length === 1 &&
      chunk.type === 'chunk' &&
      !chunk.imports.length &&
      !chunk.dynamicImports.length,
    'Expected standalone world.js',
  )
  assert(!/import\.meta|_WASM_BASE64/.test(chunk.code), 'Unexpected external world dependency')
  const licenses = [
    '@dylanebert/shallot',
    'typegpu',
    'tinyest',
    'typed-binary',
    'tsover-runtime',
    'wgpu-matrix',
  ].map((name) => {
    const filename = name === 'wgpu-matrix' ? 'LICENSE.md' : 'LICENSE'
    return (
      '/* ' +
      name +
      '\n' +
      readFileSync('node_modules/' + name + '/' + filename, 'utf8')
        .replaceAll('\r', '')
        .trim() +
      '\n*/\n'
    )
  })
  return licenses.join('') + chunk.code
}
export async function publishWorlds(chapters, publish) {
  const available = chapters.filter((chapter) => chapter.hasWorld)
  if (!available.length) return
  const code = await runtime()
  publish('assets/world.js', code)
  const page = readFileSync('reader/world/index.html', 'utf8')
    .replace('{{runtime}}', version(code))
    .replace('{{notice}}', terrainNotice.map((line) => '<p>' + escapeHtml(line) + '</p>').join(''))
  for (const chapter of available) {
    const world = worldData(chapter)
    world.people = await publishPeople(chapter.path, world.panels, publish, version)
    const data =
      'document.dispatchEvent(new CustomEvent("world-ready",{detail:' +
      JSON.stringify(world).replaceAll('<', '\\u003c') +
      '}))\n'
    publish(chapter.path + 'world-data.js', data)
    publish(
      chapter.path + 'world.html',
      page.replace('{{data}}', version(data)).replaceAll('{{title}}', () => escapeHtml(chapter.label)),
    )
  }
}
