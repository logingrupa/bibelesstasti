import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkAsset, pageFiles, removeOldFiles } from './story-3d.js'

const [site, commit] = process.argv.slice(2)
assert(site && /^[0-9a-f]{7,40}$/.test(commit), 'Usage: npm run story:import -- <site> <published SHA>')
const folder = 'books/sogu/7/story-3d/'
function published(name) {
  return execFileSync('git', ['show', commit + ':' + folder + name], { maxBuffer: 64 * 1024 * 1024 })
}

const previous = pageFiles(published('index.html').toString(), commit)
const page = readFileSync(join(site, 'index.html'))
const current = pageFiles(page.toString(), site)
const assets = new Map()
for (const name of current) assets.set(name, readFileSync(join(site, name)))
for (const name of previous) {
  if (assets.has(name)) continue
  assets.set(name, existsSync(folder + name) ? readFileSync(folder + name) : published(name))
}
for (const [name, bytes] of assets) checkAsset(name, bytes)
for (const [name, bytes] of assets) writeFileSync(folder + name, bytes)
writeFileSync(folder + 'previous.json', JSON.stringify(previous, null, 2) + '\n')
writeFileSync(folder + 'index.html', page)
removeOldFiles(folder, [...assets.keys()])
