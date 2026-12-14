import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { readCatalog, loadChapter } from '../build/load-chapter.js'
import { publicAddress } from '../server/metadata.js'
import { readSelection, selectionQuery } from '../shared/links.js'
import { comicHandler } from '../server/http.js'

const base = publicAddress('https://example.org/stasti')
const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/2/'))
test('Sharing preserves each language and accepts historic styles and hashes', () => {
  assert.equal(base, 'https://example.org/stasti/')
  assert.throws(() => publicAddress('file:///index.html'))
  for (const language of ['lv', 'web', 'kjv']) {
    chapter.panels.forEach(({ verseNumber }) => {
      const address = new URL(selectionQuery(verseNumber, { language }), base)
      assert.equal(address.searchParams.get('style'), 'c')
      for (const style of 'abcd') {
        address.searchParams.set('style', style)
        assert.deepEqual(readSelection(address, chapter), { verseNumber, language })
      }
    })
  }
  assert.deepEqual(readSelection(new URL('#sogu-2-9-b-web', base), chapter), {
    verseNumber: 9,
    language: 'web',
  })
})
async function startServer(context) {
  const server = createServer(await comicHandler(base))
  context.after(async () => {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return (path, options) => fetch('http://127.0.0.1:' + server.address().port + '/stasti/' + path, options)
}
test('Legacy links redirect to canonical chapter metadata and preserve existing image URLs', async (context) => {
  const request = await startServer(context)
  const images = []
  for (const query of ['?style=c&lang=lv', '?verse=4&style=c&lang=lv', '?verse=14&style=d&lang=web']) {
    const redirect = await request(query, { redirect: 'manual' })
    const normalized = query.replace('style=d', 'style=c')
    assert.equal(redirect.status, 301)
    assert.equal(redirect.headers.get('location'), '/stasti/sogu/2/' + normalized)
    const response = await request('sogu/2/' + query)
    assert.equal(response.status, 200)
    const markup = (await response.text()).replaceAll('&amp;', '&')
    const verseNumber = Number(new URLSearchParams(query).get('verse'))
    const title = verseNumber
      ? chapter.panels[verseNumber - 1].title + ' · Soģu 2:' + verseNumber
      : 'Asaru ieleja · Soģu grāmatas 2. nodaļa'
    assert(markup.includes(`property="og:title" content="${title}"`))
    assert(markup.includes(`property="og:image:alt" content="${title}"`))
    assert(markup.includes(`property="og:url" content="${base}sogu/2/${normalized}"`))
    assert(markup.includes(`property="og:image" content="${base}sogu/2/og.png${normalized}"`))
    if (!verseNumber)
      assert(
        markup.includes(
          'property="og:description" content="Šis ir stāsts par vienu ieleju, kurā cilvēki raudāja."',
        ),
      )
    const image = await request('og.png' + query)
    assert.equal(image.headers.get('content-type'), 'image/png')
    const bytes = Buffer.from(await image.arrayBuffer())
    assert.equal(bytes.subarray(1, 4).toString(), 'PNG')
    assert.equal(bytes.readUInt32BE(16), 1200)
    assert.equal(bytes.readUInt32BE(20), 630)
    assert(images.every((previous) => !previous.equals(bytes)))
    assert.deepEqual(Buffer.from(await (await request('sogu/2/og.png' + query)).arrayBuffer()), bytes)
    images.push(bytes)
  }
})
test('Only catalog files are served and shared reader files can be reused', async (context) => {
  const request = await startServer(context)
  assert.match(await (await request('')).text(), /sogu\/2\/index.html/)
  for (const path of ['?style=e', '?verse=24', 'og.png?lang=bad', 'sogu/2/?verse=0']) {
    assert.equal((await request(path)).status, 400)
  }
  for (const path of ['package.json', 'sogu/2/story.json', 'sogu/3/', 'server/start.js']) {
    assert.equal((await request(path)).status, 404)
  }
  assert.equal((await request('', { method: 'POST' })).status, 405)
  assert.equal((await request('index.html', { method: 'HEAD' })).status, 200)
  for (const asset of ['assets/reader.js', 'assets/fonts.css', 'assets/reader.css']) {
    const response = await request(asset)
    assert.equal(response.status, 200)
    const conditional = await request(asset, { headers: { 'If-None-Match': response.headers.get('etag') } })
    assert.equal(conditional.status, 304)
    assert.equal((await conditional.arrayBuffer()).byteLength, 0)
  }
})
