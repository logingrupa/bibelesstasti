import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:http'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { shortHash } from '../build/assets.js'
import { publishStory, storyFiles } from '../build/story-3d.js'
import { comicHandler } from '../server/http.js'

const chapter = { path: 'sogu/7/' }
const command = fileURLToPath(new URL('../build/import-story.js', import.meta.url))

function temporaryFolder(context) {
  const folder = mkdtempSync('story-test-')
  context.after(() => rmSync(folder, { recursive: true, force: true }))
  return folder
}

function writePage(folder, text) {
  const name = 'engine.' + shortHash(text) + '.js'
  writeFileSync(join(folder, 'index.html'), '<script src="' + name + '"></script>')
  writeFileSync(join(folder, name), text)
  return name
}

function commitPage(cwd) {
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
  git('init', '--quiet')
  git('add', 'books')
  return git(
    '-c',
    'user.name=Test',
    '-c',
    'user.email=test@example.org',
    'commit-tree',
    git('write-tree'),
    '-m',
    'Test',
  )
}

function build(root) {
  const destination = join(root, 'dist')
  const folder = join(destination, chapter.path, '3d')
  mkdirSync(folder, { recursive: true })
  const publish = (name, bytes) => writeFileSync(join(destination, name), bytes)
  publishStory(chapter, publish, pathToFileURL(root + '/'))
  return readdirSync(folder)
    .sort()
    .map((name) => [name, readFileSync(join(folder, name))])
}

async function checkResponses(root, current, retained, expired) {
  const dist = pathToFileURL(root + '/dist/')
  for (const name of ['versions.json', 'index.html', 'missing-verse.html'])
    copyFileSync('dist/' + name, new URL(name, dist))
  const server = createServer(await comicHandler('https://example.org/', dist))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  try {
    const base = 'http://127.0.0.1:' + server.address().port + '/sogu/7/3d/'
    const packed = (name) => fetch(base + name, { headers: { 'accept-encoding': 'br' } })
    assert((await (await packed('')).text()).includes(current))
    assert.equal(await (await packed(current)).text(), 'corrected')
    const old = await packed(retained)
    assert.equal(old.status, 200)
    assert.equal(old.headers.get('content-encoding'), 'br')
    assert.match(old.headers.get('cache-control'), /immutable/)
    assert.equal(await old.text(), 'published')
    assert.equal(await (await packed('../3d-licences.txt')).text(), 'test')
    for (const name of expired) assert.equal((await fetch(base + name)).status, 404)
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
}

test('Corrected candidates retain only the last published page assets', async (context) => {
  const root = temporaryFolder(context)
  const source = join(root, 'books', chapter.path, 'story-3d')
  const site = join(root, 'site')
  const licences = join(root, 'books', chapter.path, 'licences')
  for (const folder of [source, site, licences]) mkdirSync(folder, { recursive: true })
  writeFileSync(join(licences, 'Unreal-Engine.txt'), 'test')
  const expired = writePage(source, 'expired')
  const published = writePage(source, 'published')
  writeFileSync(join(source, 'previous.json'), JSON.stringify([expired]))
  const commit = commitPage(root)
  const importSite = () => execFileSync(process.execPath, [command, 'site', commit], { cwd: root })
  writeFileSync(join(site, 'files.json'), 'private')
  const draft = writePage(site, 'draft')
  importSite()
  build(root)
  rmSync(join(source, published))
  const corrected = writePage(site, 'corrected')
  importSite()
  const output = build(root)
  const expected = ['index.html', 'previous.json', published, corrected].sort()
  assert.deepEqual(readdirSync(source).sort(), expected)
  assert.deepEqual(
    output.map(([name]) => name),
    expected,
  )
  assert.deepEqual(JSON.parse(readFileSync(join(source, 'previous.json'))), [published])
  assert.deepEqual(readFileSync(join(source, 'index.html')), readFileSync(join(site, 'index.html')))
  importSite()
  assert.deepEqual(build(root), output)
  await checkResponses(root, corrected, published, [expired, draft])
})

test('Invalid previous lists and empty pages fail even when other files exist', (context) => {
  const root = temporaryFolder(context)
  const folder = pathToFileURL(root + '/')
  const name = writePage(root, 'page')
  const previous = join(root, 'previous.json')
  for (const data of [
    '{',
    '{}',
    '[null]',
    JSON.stringify(['../' + name]),
    JSON.stringify([name, name]),
    JSON.stringify([name, 'a.0123456789abcdef.bin']),
  ]) {
    writeFileSync(previous, data)
    assert.throws(() => storyFiles(folder), /previous\.json/)
  }
  writeFileSync(previous, JSON.stringify([name]))
  assert.deepEqual(storyFiles(folder), [name])
  writeFileSync(join(root, 'index.html'), '')
  assert.throws(() => storyFiles(folder), /names no files/)
})
