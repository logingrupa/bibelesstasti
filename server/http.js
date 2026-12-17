import { escapeHtml } from '../shared/html.js'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { loadChapter, readCatalog } from '../build/load-chapter.js'
import { createRoutes, resolveRoute } from './routes.js'
import { publicAddress, socialMetadata } from './metadata.js'
import { createCoverCache, previewVersion } from './previews.js'

const dist = new URL('../dist/', import.meta.url)
const types = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
}
function tag(content) {
  return '"' + createHash('sha256').update(content).digest('base64url') + '"'
}
function clipFiles() {
  const cache = new Map()
  return async function readClip(filename) {
    const pending =
      cache.get(filename) ??
      readFile(new URL(filename, dist)).then((content) => ({ content, etag: tag(content) }))
    if (!cache.has(filename) && cache.size >= 4) cache.delete(cache.keys().next().value)
    cache.set(filename, pending)
    try {
      return await pending
    } catch (error) {
      if (cache.get(filename) === pending) cache.delete(filename)
      throw error
    }
  }
}
function sendContent(request, response, extension, content, etag = tag(content)) {
  response.setHeader('ETag', etag)
  response.setHeader(
    'Cache-Control',
    ['png', 'jpg'].includes(extension) ? 'public, max-age=86400' : 'no-cache',
  )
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
async function loadPublishedChapters() {
  const versions = JSON.parse(await readFile(new URL('versions.json', dist), 'utf8'))
  const catalog = readCatalog()
  return Promise.all(
    catalog.map(async (entry) => {
      const assetVersion = versions?.[entry.path]
      if (typeof assetVersion !== 'string' || !/^[a-f0-9]{16}$/.test(assetVersion))
        throw Error('Invalid asset version for ' + entry.path)
      const chapter = await loadChapter({ ...entry, assetVersion })
      chapter.imageVersion = previewVersion([chapter])
      return chapter
    }),
  )
}
export async function comicHandler(origin) {
  const base = publicAddress(origin)
  const prefix = new URL(base).pathname
  const chapters = await loadPublishedChapters()
  const marker = `<meta name="library-root" content="${escapeHtml(prefix)}" data-public="${escapeHtml(base)}">`
  function withMetadata(template, chapter, selection) {
    const version = chapter?.imageVersion ?? previewVersion(chapters)
    return template
      .replace(/<title>[^<]*<\/title>/, () => socialMetadata(base, chapter, selection, version))
      .replace(chapter ? '<!--social-->' : '<!--routing-->', () => marker)
  }
  const library = withMetadata(await readFile(new URL('index.html', dist), 'utf8'))
  const missingVerse = await readFile(new URL('missing-verse.html', dist), 'utf8')
  const routes = createRoutes(chapters)
  const readClip = clipFiles()
  const cachedCover = createCoverCache(chapters)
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
        const { content, etag } = route.clip
          ? await readClip(filename)
          : { content: await readFile(new URL(filename, dist)) }
        return sendContent(request, response, filename.split('.').at(-1), content, etag)
      }
      if (route.image) return sendContent(request, response, route.image, await cachedCover(route))
      const template = await readFile(new URL(chapter.path + 'index.html', dist), 'utf8')
      const page = template.replaceAll('="../../', () => '="' + escapeHtml(prefix))
      sendContent(request, response, 'html', withMetadata(page, chapter, selection))
    } catch (error) {
      console.error(error)
      response.writeHead(500).end()
    }
  }
}
