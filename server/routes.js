import { legacyChapterPath, hasLegacyQuery } from '../shared/legacy.js'
import { selectionQuery, readSelection } from '../shared/links.js'

const sharedFiles = [
  'assets/library.css',
  'assets/fonts.css',
  'assets/forward-links.js',
  'assets/reader.css',
  'assets/reader.js',
]
export function createRoutes(chapters) {
  const routes = new Map(sharedFiles.map((filename) => [filename, { filename }]))
  for (const chapter of chapters) {
    const { path } = chapter
    routes.set(path, { chapter })
    routes.set(path + 'index.html', { chapter })
    routes.set(path + 'og.png', { chapter, image: true })
    for (const file of ['cover.webp', 'chapter.js', 'scenes.css']) {
      routes.set(path + file, { filename: path + file })
    }
  }
  return routes
}
export function resolveRoute(routes, address, prefix) {
  const path = address.pathname.startsWith(prefix)
    ? address.pathname.slice(prefix.length)
    : address.pathname.slice(1)
  const root = path === '' || path === 'index.html'
  if (root && !hasLegacyQuery(address)) return { filename: 'index.html' }
  const target = root ? legacyChapterPath : path === 'og.png' ? legacyChapterPath + path : path
  const route = routes.get(target)
  if (!route) return { error: 404 }
  if (route.filename) return route
  const selection = readSelection(address, route.chapter)
  if (!selection) return { error: 400 }
  if (root) return { redirect: prefix + target + selectionQuery(selection.verseNumber, selection) }
  return { ...route, selection }
}
