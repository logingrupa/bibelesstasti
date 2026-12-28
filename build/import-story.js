import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readCatalog } from './load-chapter.js'
import { checkAsset, pageFiles, removeOldFiles } from './story-3d.js'

const [chapter, site, commit] = process.argv.slice(2)
assert(
  site && /^[0-9a-f]{7,40}$/.test(commit),
  'Usage: npm run story:import -- <book/chapter> <site> <published SHA>',
)
assert(
  readCatalog().some(({ path }) => path === chapter + '/'),
  'Unknown chapter: ' + chapter,
)
const chapterFolder = 'books/' + chapter + '/'
const folder = chapterFolder + 'story-3d/'

function git(...parameters) {
  return execFileSync('git', parameters, { maxBuffer: 64 * 1024 * 1024 })
}
const published = (name) => git('show', commit + ':' + folder + name)

function publishedFiles() {
  git('cat-file', '-e', commit + '^{commit}')
  const isFirstRelease = !git('ls-tree', commit, folder + 'index.html').length
  return isFirstRelease ? [] : pageFiles(published('index.html').toString(), commit)
}

function collectAssets(current, previous) {
  const assets = new Map(current.map((name) => [name, readFileSync(join(site, name))]))
  for (const name of previous) {
    if (assets.has(name)) continue
    assets.set(name, existsSync(folder + name) ? readFileSync(folder + name) : published(name))
  }
  for (const [name, bytes] of assets) checkAsset(name, bytes)
  return assets
}

const licence = chapterFolder + 'licences/Unreal-Engine.txt'
assert(existsSync(licence), 'Missing ' + licence)
const previous = publishedFiles()
const page = readFileSync(join(site, 'index.html'))
const assets = collectAssets(pageFiles(page.toString(), site), previous)
mkdirSync(folder, { recursive: true })
for (const [name, bytes] of assets) writeFileSync(folder + name, bytes)
writeFileSync(folder + 'previous.json', JSON.stringify(previous, null, 2) + '\n')
writeFileSync(folder + 'index.html', page)
removeOldFiles(folder, [...assets.keys()])
