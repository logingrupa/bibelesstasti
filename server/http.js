import { escapeHtml } from '../shared/html.js'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { createRoutes, resolveRoute } from './routes.js'
import { publicAddress, socialMetadata } from './metadata.js'
import { renderCover } from './render-cover.js'

const dist = new URL('../dist/', import.meta.url)
const types = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  webp: 'image/webp',
  png: 'image/png',
}
function sendContent(request, response, extension, content) {
  const etag = '"' + createHash('sha256').update(content).digest('base64url') + '"'
  response.setHeader('ETag', etag)
  response.setHeader('Cache-Control', extension === 'png' ? 'public, max-age=86400' : 'no-cache')
  if (request.headers['if-none-match'] === etag) {
    response.writeHead(304).end()
    return
  }
  response.writeHead(200, {
    'Content-Type': types[extension],
    'Content-Length': Buffer.byteLength(content),
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(request.method === 'HEAD' ? undefined : content)
}
function sendMissingVerse(request, response, template, { lastVerse, lastPath }) {
  const page = template
    .replace('<!--lastVerse-->', lastVerse + '. ')
    .replace('href="./"', () => `href="${escapeHtml(lastPath)}"`)
  response.writeHead(404, {
    'Content-Type': types.html,
    'Content-Length': Buffer.byteLength(page),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(request.method === 'HEAD' ? undefined : page)
}
function createCoverCache() {
  const caches = new WeakMap()
  return async function cachedCover(chapter, selection) {
    if (!caches.has(chapter)) caches.set(chapter, new Map())
    const cache = caches.get(chapter)
    const key = selection.verseNumber ? selection.verseNumber + '-' + selection.language : 'chapter'
    if (!cache.has(key)) {
      if (cache.size >= 12) cache.delete(cache.keys().next().value)
      cache.set(key, renderCover(chapter, selection))
    }
    try {
      return await cache.get(key)
    } catch (error) {
      cache.delete(key)
      throw error
    }
  }
}
async function loadPublishedChapters() {
  const versions = JSON.parse(await readFile(new URL('versions.json', dist), 'utf8'))
  const catalog = readCatalog()
  return Promise.all(
    catalog.map(async (entry) => {
      const assetVersion = versions?.[entry.path]
      if (typeof assetVersion !== 'string' || !/^[a-f0-9]{16}$/.test(assetVersion))
        throw Error('Invalid asset version for ' + entry.path)
      return loadChapter({ ...entry, assetVersion })
    }),
  )
}
export async function comicHandler(origin) {
  const base = publicAddress(origin)
  const prefix = new URL(base).pathname
  const chapters = await loadPublishedChapters()
  const marker = `<meta name="library-root" content="${escapeHtml(prefix)}" data-public="${escapeHtml(base)}">`
  const library = (await readFile(new URL('index.html', dist), 'utf8')).replace(
    '<!--routing-->',
    () => marker,
  )
  const missingVerse = await readFile(new URL('missing-verse.html', dist), 'utf8')
  const routes = createRoutes(chapters)
  const cachedCover = createCoverCache()
  return async function serveComic(request, response) {
    if (!['GET', 'HEAD'].includes(request.method))
      return response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    if (!URL.canParse(request.url, base)) return response.writeHead(400).end()
    const route = resolveRoute(routes, new URL(request.url, base), prefix)
    if (route.lastPath) return sendMissingVerse(request, response, missingVerse, route)
    if (route.error) return response.writeHead(route.error).end()
    if (route.redirect) return response.writeHead(301, { Location: route.redirect }).end()
    const { filename, chapter, selection } = route
    try {
      if (filename === 'index.html') return sendContent(request, response, 'html', library)
      if (filename) {
        const content = await readFile(new URL(filename, dist))
        return sendContent(request, response, filename.split('.').at(-1), content)
      }
      if (route.image) return sendContent(request, response, 'png', await cachedCover(chapter, selection))
      const template = await readFile(new URL(chapter.path + 'index.html', dist), 'utf8')
      const page = template
        .replaceAll('="../../', () => '="' + escapeHtml(prefix))
        .replace('<!--social-->', () => marker + socialMetadata(base, chapter, selection))
      sendContent(request, response, 'html', page)
    } catch (error) {
      console.error(error)
      response.writeHead(500).end()
    }
  }
}
