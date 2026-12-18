import { publishPeople } from './people.js'
import { build } from 'vite'
import { shallot } from '@dylanebert/shallot/vite'
import { shortHash as version, licenseBanner } from './assets.js'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { worldData, terrainNotice } from './world-data.js'
import { escapeHtml } from '../shared/html.js'
import { paletteTable } from './palette.js'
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
  ].map((name) => licenseBanner(name) + '\n')
  return licenses.join('') + chunk.code
}
export async function publishWorlds(chapters, publish, casts) {
  const available = chapters.filter((chapter) => chapter.hasWorld)
  if (!available.length) return
  const code = await runtime()
  publish('assets/world.js', code)
  const page = readFileSync('reader/world/index.html', 'utf8')
    .replace('{{runtime}}', version(code))
    .replace('{{notice}}', terrainNotice.map((line) => '<p>' + escapeHtml(line) + '</p>').join(''))
  for (const chapter of available) {
    const world = worldData(chapter)
    if (world.panels.some((panel) => panel.prop === 'crossing')) {
      world.walkers = casts.get(chapter.path)
      assert(world.walkers?.compact && world.walkers.regular, chapter.path + ' crossing models')
    }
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
