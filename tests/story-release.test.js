import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { createServer } from 'node:http'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { shortHash } from '../build/assets.js'
import { publishStory, storyFiles } from '../build/story-3d.js'
import { comicHandler } from '../server/http.js'

const command = fileURLToPath(new URL('../build/import-story.js', import.meta.url))

function temporaryFolder(context) {
  const folder = mkdtempSync('story-test-')
  context.after(() => rmSync(folder, { recursive: true, force: true }))
  return folder
}

function writePage(folder, text) {
  const name = 'engine.' + shortHash(text) + '.js'
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), '<script src="' + name + '"></script>')
  writeFileSync(join(folder, name), text)
  return name
}

function commitBooks(cwd) {
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
  git('init', '--quiet')
  git('add', 'books')
  const author = ['-c', 'user.name=Test', '-c', 'user.email=test@example.org']
  return git(...author, 'commit-tree', git('write-tree'), '-m', 'Test')
}

function addLicence(root, chapter) {
  const file = join(root, 'books', chapter, 'licences/Unreal-Engine.txt')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, 'test')
}

function importSite(root, ...parameters) {
  return execFileSync(process.execPath, [command, ...parameters], { cwd: root, stdio: 'pipe' })
}

function build(root, chapter) {
  const destination = join(root, 'dist')
  const folder = join(destination, chapter, '3d')
  mkdirSync(folder, { recursive: true })
  const publish = (name, bytes) => writeFileSync(join(destination, name), bytes)
  publishStory({ path: chapter + '/' }, publish, pathToFileURL(root + '/'))
  return readFolder(folder)
}

const readFolder = (folder) =>
  readdirSync(folder)
    .sort()
    .map((name) => [name, readFileSync(join(folder, name))])

async function checkResponses(root, chapter, current, retained, expired) {
  const dist = pathToFileURL(root + '/dist/')
  for (const name of ['versions.json', 'index.html', 'missing-verse.html'])
    copyFileSync('dist/' + name, new URL(name, dist))
  const server = createServer(await comicHandler('https://example.org/', dist))
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  try {
    const base = 'http://127.0.0.1:' + server.address().port + '/' + chapter + '/3d/'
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

// The server reads every chapter with a 3D story when it starts, so the folder of a test holds both.
const chapters = ['sogu/7', 'sogu/8']

function prepareChapters(context) {
  const root = temporaryFolder(context)
  const site = join(root, 'site')
  const stories = chapters.map((chapter) => {
    addLicence(root, chapter)
    const source = join(root, 'books', chapter, 'story-3d')
    const expired = writePage(source, 'expired ' + chapter)
    const published = writePage(source, 'published')
    writeFileSync(join(source, 'previous.json'), JSON.stringify([expired]))
    return { chapter, source, expired, published }
  })
  return { root, site, stories, commit: commitBooks(root) }
}

for (const chapter of chapters) {
  test(chapter + ' retains only its last published page when a candidate is corrected', async (context) => {
    const { root, site, stories, commit } = prepareChapters(context)
    const { source, expired, published } = stories.find((story) => story.chapter === chapter)
    const other = stories.find((story) => story.chapter !== chapter)
    const untouched = readFolder(other.source)
    const draft = writePage(site, 'draft')
    writeFileSync(join(site, 'files.json'), 'private')
    importSite(root, chapter, 'site', commit)
    build(root, chapter)
    rmSync(join(source, published))
    const corrected = writePage(site, 'corrected')
    importSite(root, chapter, 'site', commit)
    const output = build(root, chapter)
    const expected = ['index.html', 'previous.json', published, corrected].sort()
    assert.deepEqual(readdirSync(source).sort(), expected)
    assert.deepEqual(
      output.map(([name]) => name),
      expected,
    )
    assert.deepEqual(JSON.parse(readFileSync(join(source, 'previous.json'))), [published])
    assert.deepEqual(readFileSync(join(source, 'index.html')), readFileSync(join(site, 'index.html')))
    importSite(root, chapter, 'site', commit)
    assert.deepEqual(build(root, chapter), output)
    assert.deepEqual(readFolder(other.source), untouched)
    build(root, other.chapter)
    // The server knows a 3D page only when the repository has one for the chapter.
    if (existsSync('books/' + chapter + '/story-3d/index.html'))
      await checkResponses(root, chapter, corrected, published, [expired, draft])
  })
}

test('The first 3D page of a chapter has no earlier files, and its draft leaves nothing behind', (context) => {
  const root = temporaryFolder(context)
  const [published, added] = chapters
  addLicence(root, published)
  writePage(join(root, 'books', published, 'story-3d'), 'published')
  const commit = commitBooks(root)
  addLicence(root, added)
  const site = join(root, 'site')
  writePage(site, 'draft')
  importSite(root, added, 'site', commit)
  const corrected = writePage(site, 'corrected')
  importSite(root, added, 'site', commit)
  const folder = join(root, 'books', added, 'story-3d')
  assert.deepEqual(readdirSync(folder).sort(), [corrected, 'index.html', 'previous.json'].sort())
  assert.deepEqual(JSON.parse(readFileSync(join(folder, 'previous.json'))), [])
})

test('The import refuses unclear orders and damaged files before it writes anything', (context) => {
  const { root, site, stories, commit } = prepareChapters(context)
  const [{ chapter, source }] = stories
  const before = readFolder(source)
  const name = writePage(site, 'candidate')
  for (const [parameters, message] of [
    [['site', commit], /Usage/],
    [[chapter, 'site'], /Usage/],
    [['sogu/99', 'site', commit], /Unknown chapter/],
    [[chapter, 'site', '0123456789abcdef'], /Command failed/],
  ])
    assert.throws(() => importSite(root, ...parameters), message)
  writeFileSync(join(site, name), 'damaged')
  assert.throws(() => importSite(root, chapter, 'site', commit), /Wrong 3D file checksum/)
  assert.deepEqual(readFolder(source), before)
  rmSync(join(root, 'books', chapter, 'licences'), { recursive: true })
  assert.throws(() => importSite(root, chapter, 'site', commit), /Missing .*Unreal-Engine/)
  assert(!existsSync(join(root, 'dist')))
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
