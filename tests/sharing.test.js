import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { createHash } from 'node:crypto'
import { loadImage } from '@napi-rs/canvas'
import { previewVersion } from '../server/previews.js'
import { readCatalog, loadChapter } from '../build/load-chapter.js'
import { publicAddress } from '../server/metadata.js'
import { readSelection, selectionPath } from '../shared/links.js'
import { createRoutes, resolveRoute } from '../server/routes.js'
import { comicHandler } from '../server/http.js'

const base = publicAddress('https://example.org/stasti')
const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/2/'))
test('Sharing preserves each language and accepts historic styles and hashes', () => {
  assert.equal(base, 'https://example.org/stasti/')
  assert.throws(() => publicAddress('file:///index.html'))
  const routes = createRoutes([chapter])
  for (const language of ['lv', 'web', 'kjv']) {
    chapter.panels.forEach(({ verseNumber }) => {
      const path = selectionPath(chapter, verseNumber, language)
      assert.equal(path, 'sogu/2/' + verseNumber + '/' + (language === 'lv' ? '' : language + '/'))
      assert.deepEqual(resolveRoute(routes, new URL(path, base), '/stasti/').selection, {
        verseNumber,
        language,
      })
      const address = new URL('?verse=' + verseNumber + '&lang=' + language, base)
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
async function checkPreview(request, markup, path) {
  const canonical = base + path
  assert.equal(markup.match(/<title>/g).length, 1)
  assert(markup.includes(`rel="canonical" href="${canonical}"`))
  assert(markup.includes(`property="og:url" content="${canonical}"`))
  assert.match(markup, /name="description" content="[^"]+"/)
  assert.match(markup, /name="twitter:card" content="summary_large_image"/)
  const image = markup.match(/property="og:image" content="([^"]+)"/)[1]
  assert.equal(image.split('?')[0], canonical + 'og.jpg')
  assert.match(new URL(image).search, /^\?v=[a-f0-9]{16}$/)
  assert(markup.includes(`name="twitter:image" content="${image}"`))
  const route = image.slice(base.length)
  const response = await request(route)
  assert.equal(response.headers.get('content-type'), 'image/jpeg')
  assert.equal(response.headers.get('cache-control'), 'public, max-age=86400')
  const bytes = Buffer.from(await response.arrayBuffer())
  assert.equal(bytes.readUInt16BE(), 0xffd8)
  const decoded = await loadImage(bytes)
  assert.deepEqual([decoded.width, decoded.height], [1200, 630])
  const head = await request(route, { method: 'HEAD' })
  assert.equal(Number(head.headers.get('content-length')), bytes.length)
  assert.equal(await head.text(), '')
  const cached = await request(route, { headers: { 'If-None-Match': response.headers.get('etag') } })
  assert.equal(cached.status, 304)
  return bytes
}
test('Homepage, chapter and translations have distinct public previews', async (context) => {
  const request = await startServer(context)
  const pictures = new Set()
  for (const path of ['', 'sogu/2/', 'sogu/2/web/', 'sogu/2/9/', 'sogu/2/9/web/', 'sogu/2/9/kjv/']) {
    const markup = await (await request(path + '?ref=chat')).text()
    assert(markup.includes(`property="og:type" content="${path ? 'article' : 'website'}"`))
    const bytes = await checkPreview(request, markup, path)
    pictures.add(createHash('sha256').update(bytes).digest('hex'))
    if (!path) assert.deepEqual(Buffer.from(await (await request('og.jpg?lang=web')).arrayBuffer()), bytes)
  }
  assert.equal(pictures.size, 6)
})
test('Judges 6 to 8 share verse illustrations in every translation', async (context) => {
  const request = await startServer(context)
  for (const path of [
    'sogu/6/11/',
    'sogu/6/21/web/',
    'sogu/6/40/kjv/',
    'sogu/7/6/',
    'sogu/7/20/web/',
    'sogu/7/25/kjv/',
    'sogu/8/7/',
    'sogu/8/20/web/',
    'sogu/8/35/',
    'sogu/8/35/web/',
    'sogu/8/35/kjv/',
  ]) {
    const markup = await (await request(path)).text()
    await checkPreview(request, markup, path)
  }
  assert.equal((await request('sogu/8/36/')).status, 404)
})
test('Social previews include chapter assets in their version', async (context) => {
  const request = await startServer(context)
  const library = await (await request('')).text()
  assert.equal((await request('versions.json')).status, 404)
  for (const { path } of readCatalog()) {
    const markup = await (await request(path)).text()
    const version = markup.match(/chapter\.js\?v=([a-f0-9]{16})"/)?.[1]
    assert(version, path)
    assert(library.includes(`src="${path}cover.webp?v=${version}"`))
    assert(markup.includes(`href="/stasti/${path}scenes.css?v=${version}"`))
    const imageVersion = previewVersion([{ path, assetVersion: version }])
    assert(markup.includes(`property="og:image" content="${base}${path}og.jpg?v=${imageVersion}"`))
    const hash = createHash('sha256')
    for (const filename of ['chapter.js', 'scenes.css', 'cover.webp']) {
      const response = await request(path + filename + '?v=' + version)
      assert.equal(response.status, 200)
      const bytes = Buffer.from(await response.arrayBuffer())
      hash.update(filename + ':' + bytes.length + ':').update(bytes)
    }
    assert.equal(hash.digest('hex').slice(0, 16), version)
  }
})
test('Legacy links redirect to canonical chapter metadata and preserve existing image URLs', async (context) => {
  const request = await startServer(context)
  const images = []
  for (const query of ['?style=c&lang=lv', '?verse=4&style=c&lang=lv', '?verse=14&style=d&lang=web']) {
    const redirect = await request(query, { redirect: 'manual' })
    const normalized = query.includes('verse=14') ? '14/web/' : query.includes('verse=4') ? '4/' : ''
    assert.equal(redirect.status, 301)
    assert.equal(redirect.headers.get('location'), '/stasti/sogu/2/' + normalized)
    const response = await request('sogu/2/' + normalized)
    assert.equal(response.status, 200)
    const markup = (await response.text()).replaceAll('&amp;', '&')
    const verseNumber = Number(new URLSearchParams(query).get('verse'))
    const title = verseNumber
      ? chapter.panels[verseNumber - 1].title +
        ' · Soģu 2:' +
        verseNumber +
        (normalized.endsWith('web/') ? ' · WEB' : '')
      : 'Asaru ieleja · Soģu grāmatas 2. nodaļa'
    assert(markup.includes(`property="og:title" content="${title}"`))
    assert(markup.includes(`<title>${title} | Bībeles stāsti</title>`))
    assert(markup.includes(`property="og:image:alt" content="${title}. `))
    assert(markup.includes(`property="og:url" content="${base}sogu/2/${normalized}"`))
    const preview = markup.match(/property="og:image" content="([^"]+)"/)?.[1]
    const imagePath = 'sogu/2/' + normalized + 'og.png'
    assert.equal(preview.split('?')[0], base + 'sogu/2/' + normalized + 'og.jpg')
    assert.match(new URL(preview).search, /^\?v=[a-f0-9]{16}$/)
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
    assert.deepEqual(Buffer.from(await (await request(imagePath)).arrayBuffer()), bytes)
    images.push(bytes)
  }
})
test('Map buttons use the embedded atlas and keep the drawing available offline', async (context) => {
  const request = await startServer(context)
  const reader = await (await request('assets/reader.js')).text()
  const atlas = await (await request('assets/atlas.js')).text()
  assert.match(reader, /data-explore/)
  assert.doesNotMatch(reader + atlas, /google\.com\/maps|maps\.google\./i)
  assert.doesNotMatch(reader, /tile\.openstreetmap\.org/)
  assert.match(atlas, /https:\/\/tile\.openstreetmap\.org\//)
  assert.match(atlas, /openstreetmap\.org\/copyright/)
})
test('Only catalog files are served and shared reader files can be reused', async (context) => {
  const request = await startServer(context)
  assert.match(await (await request('')).text(), /sogu\/2\/index.html/)
  for (const path of ['?style=e', '?verse=24', 'og.png?lang=bad', 'sogu/2/?verse=0']) {
    assert.equal((await request(path)).status, 400)
  }
  for (const path of ['package.json', 'sogu/2/story.json', 'server/start.js']) {
    assert.equal((await request(path)).status, 404)
  }
  assert.equal((await request('', { method: 'POST' })).status, 405)
  assert.equal((await request('index.html', { method: 'HEAD' })).status, 200)
  for (const asset of [
    'assets/reader.js',
    'assets/fonts.css',
    'assets/reader.css',
    'assets/atlas.js',
    'assets/atlas.css',
  ]) {
    const response = await request(asset)
    assert.equal(response.status, 200)
    const conditional = await request(asset, { headers: { 'If-None-Match': response.headers.get('etag') } })
    assert.equal(conditional.status, 304)
    assert.equal((await conditional.arrayBuffer()).byteLength, 0)
  }
})

test('Valid links without a trailing slash redirect to the canonical path', async (context) => {
  const request = await startServer(context)
  for (const path of ['sogu/2', 'sogu/2/1', 'sogu/2/9/web', 'sogu/2/kjv']) {
    const response = await request(path, { redirect: 'manual' })
    assert.equal(response.status, 301)
    assert.equal(response.headers.get('location'), '/stasti/' + path + '/')
  }
  const tagged = await request('sogu/2/9?ref=book%20mark', { redirect: 'manual' })
  assert.equal(tagged.headers.get('location'), '/stasti/sogu/2/9/?ref=book%20mark')
  const legacy = await request('sogu/2/9?lang=web', { redirect: 'manual' })
  assert.equal(legacy.headers.get('location'), '/stasti/sogu/2/9/web/')
})

test('A missing verse points to the last verse in the requested translation', async (context) => {
  const request = await startServer(context)
  for (const suffix of ['', '/web', '/kjv']) {
    const path = 'sogu/2/55' + suffix
    const response = await request(path + '?lang=invalid', { redirect: 'manual' })
    assert.equal(response.status, 404)
    assert.equal(response.headers.get('content-type'), 'text/html; charset=utf-8')
    assert.equal(response.headers.get('cache-control'), 'no-store')
    const page = await response.text()
    assert.equal(await (await request(path + '/')).text(), page)
    assert(page.includes('Mēēēklē pantu?'))
    assert(page.includes('23. pantu'))
    assert(page.includes(`href="/stasti/sogu/2/23${suffix}/"`))
    const head = await request(path, { method: 'HEAD' })
    assert.equal(head.status, 404)
    assert.equal(Number(head.headers.get('content-length')), Buffer.byteLength(page))
    assert.equal(await head.text(), '')
  }
  for (const path of [
    'sogu/2/24/og.png',
    'sogu/2/24/og.jpg',
    'sogu/2/9og.jpg',
    'sogu/2/0/',
    'missing/1/24/',
    'sogu/2/9og.png',
    'sogu/2/9index.html',
  ]) {
    const response = await request(path, { redirect: 'manual' })
    assert.equal(response.status, 404)
    assert.equal(await response.text(), '')
  }
})

test('The web server distinguishes the chapter root, translations, and verse links', async (context) => {
  const request = await startServer(context)
  for (const [path, status] of [
    ['sogu/2/', 200],
    ['sogu/2/1/', 200],
    ['sogu/2/23/', 200],
    ['sogu/2/23/web/', 200],
    ['sogu/2/kjv/', 200],
    ['sogu/2/2/lv/', 404],
    ['sogu/2/0', 404],
    ['sogu/2/01', 404],
    ['sogu/2/9//', 404],
    ['sogu/2//9', 404],
    ['sogu/2/0/', 404],
    ['sogu/2/24/', 404],
    ['sogu/2/01/', 404],
    ['sogu/2/7/bad/', 404],
    ['missing-book/99999/', 404],
  ]) {
    const response = await request(path, { redirect: 'manual' })
    assert.equal(response.status, status, path)
    if (status !== 200) continue
    const page = await response.text()
    assert(page.includes('name="library-root" content="/stasti/"'))
    assert(page.includes('href="' + base + path + '"'))
    assert.match(page, /src="\/stasti\/sogu\/2\/chapter\.js\?v=[\w-]+"/)
    assert.match(page, /src="\/stasti\/assets\/reader\.js\?v=[\w-]+"/)
  }
  const rootTranslation = await request('?lang=web', { redirect: 'manual' })
  assert.equal(rootTranslation.headers.get('location'), '/stasti/sogu/2/web/')
})
