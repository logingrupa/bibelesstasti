import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { createServer, request as openRequest } from 'node:http'
import { brotliDecompressSync, gunzipSync } from 'node:zlib'
import { renderLibrary } from '../build/library.js'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { navigationLinks, renderChapterPage } from '../build/pages.js'
import { storyFiles } from '../build/story-3d.js'
import { comicHandler } from '../server/http.js'
import { acceptedEncoding } from '../server/packed-files.js'

const folder = new URL('../dist/sogu/7/3d/', import.meta.url)
const files = storyFiles(folder)
const chapters = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
const gideon = chapters.find(({ path }) => path === 'sogu/7/')
const server = createServer(await comicHandler('https://example.org/'))

before(() => new Promise((resolve) => server.listen(0, '127.0.0.1', resolve)))
after(() => server.close())

function ask(path, headers = {}, method = 'GET') {
  return new Promise((resolve, reject) => {
    const { port } = server.address()
    openRequest({ port, path, headers, method }, (response) => {
      const parts = []
      response.on('data', (part) => parts.push(part))
      response.on('end', () =>
        resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(parts) }),
      )
    })
      .on('error', reject)
      .end()
  })
}

test('The published folder holds only the current page, previous list and files of both releases', () => {
  assert(files.length > 50)
  assert.deepEqual(readdirSync(folder).sort(), [...files, 'index.html', 'previous.json'].sort())
  const page = readFileSync(new URL('index.html', folder), 'utf8')
  assert(!page.includes('="../'))
  assert(page.includes('Epic Games, Inc. All rights reserved.'))
  assert(page.includes('href="https://bibelesstasti.kingdom.lv/sogu/7/3d-licences.txt"'))
})
test('A chapter with a 3D story opens there, and every card has one link', () => {
  const cards = renderLibrary('{{books}}', chapters).split('<article').slice(1)
  assert.equal(cards.length, chapters.length)
  for (const [index, card] of cards.entries()) {
    const targets = Array.from(card.matchAll(/<a [^>]*data-chapter="([^"]+)"/g), (match) => match[1])
    const { path, has3dStory } = chapters[index]
    assert.deepEqual(targets, [has3dStory ? path + '3d/' : path])
    assert.doesNotMatch(card, /<a (?:(?!<\/a>)[\s\S])*<a /)
  }
  const shell = readFileSync('reader/shell.html', 'utf8')
  assert.match(renderChapterPage(shell, gideon, ''), /href="\.\.\/\.\.\/sogu\/7\/3d\/index\.html">Lasīt 3D/)
  assert.doesNotMatch(renderChapterPage(shell, chapters[0], ''), /Lasīt 3D/)
  const [previous, next] = [-1, 1].map((step) => navigationLinks(chapters, chapters.indexOf(gideon) + step))
  for (const links of [previous, next])
    assert.match(links, /data-chapter="sogu\/7\/3d\/" href="\.\.\/\.\.\/sogu\/7\/3d\/index\.html"/)
})
test('The server sends the story packed and lets browsers keep the hashed files', async () => {
  for (const name of files) {
    const { status, headers, body } = await ask('/sogu/7/3d/' + name, { 'accept-encoding': 'gzip, br' })
    const isPicture = name.endsWith('.webp')
    assert.equal(status, 200)
    assert.equal(headers['content-encoding'], isPicture ? undefined : 'br')
    assert.match(headers['cache-control'], /max-age=31536000, immutable/)
    assert.equal(headers.vary, 'Accept-Encoding')
    assert((isPicture ? body : brotliDecompressSync(body)).equals(readFileSync(new URL(name, folder))), name)
  }
  const page = await ask('/sogu/7/3d/', { 'accept-encoding': 'gzip' })
  assert.match(page.headers['content-type'], /^text\/html/)
  assert.match(page.headers['cache-control'], /^no-cache/)
  assert(gunzipSync(page.body).equals(readFileSync(new URL('index.html', folder))))
  const plain = await ask('/sogu/7/3d/')
  assert.equal(plain.headers['content-encoding'], undefined)
  const { etag } = plain.headers
  assert.equal((await ask('/sogu/7/3d/', { 'if-none-match': etag })).status, 304)
  const head = await ask('/sogu/7/3d/', {}, 'HEAD')
  assert.deepEqual([head.status, head.body.length], [200, 0])
  assert.match((await ask('/sogu/7/3d-licences.txt')).headers['content-type'], /^text\/plain/)
})
test('Other addresses of the story lead to it or are missing', async () => {
  for (const address of ['/sogu/7/3d', '/sogu/7/3d/index.html']) {
    const { status, headers } = await ask(address)
    assert.deepEqual([status, headers.location], [301, '/sogu/7/3d/'])
  }
  for (const address of [
    '/sogu/7/3d/previous.json',
    '/sogu/7/3d/missing.bin',
    '/sogu/7/3d/../chapter.json',
    '/sogu/6/3d/',
  ])
    assert.equal((await ask(address)).status, 404, address)
  assert.equal((await ask('/sogu/7/3/')).status, 200)
})
test('The encoding follows what the browser accepts', () => {
  assert.equal(acceptedEncoding('gzip, deflate, br'), 'br')
  assert.equal(acceptedEncoding('gzip;q=1.0, br;q=0'), 'gzip')
  assert.equal(acceptedEncoding('identity'), undefined)
  assert.equal(acceptedEncoding(), undefined)
})
test('The site serves the comic icon from the root', async () => {
  const { status, headers, body } = await ask('/favicon.ico')
  assert.equal(status, 200)
  assert.equal(headers['content-type'], 'image/x-icon')
  assert.deepEqual(body, readFileSync('library/favicon.ico'))
  assert.equal(body.readUInt32LE(0), 65536)
})
