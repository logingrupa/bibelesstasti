import { legacyChapterPath, hasLegacyQuery } from '../shared/legacy.js'
import { selectionPath, chapterPattern, readSelection } from '../shared/links.js'
import { storyFiles } from '../build/story-3d.js'

const sharedFiles = [
  'favicon.ico',
  'assets/library.css',
  'assets/fonts.css',
  'assets/forward-links.js',
  'assets/reader.css',
  'assets/reader.js',
  'assets/atlas.js',
  'assets/atlas.css',
]
function addMessenger(routes, path) {
  routes.set('assets/messenger.js', { filename: 'assets/messenger.js', clip: true })
  for (const file of ['messenger.html', 'messenger-compact.js', 'messenger-regular.js']) {
    routes.set(path + file, { filename: path + file, clip: true })
  }
}
function addStory(routes, path, dist) {
  const folder = path + '3d/'
  routes.set(folder, { filename: folder + 'index.html', packed: true })
  for (const address of [path + '3d', folder + 'index.html']) routes.set(address, { redirect: folder })
  for (const file of storyFiles(new URL(folder, dist)))
    routes.set(folder + file, { filename: folder + file, packed: true, immutable: true })
  routes.set(path + '3d-licences.txt', { filename: path + '3d-licences.txt', packed: true })
}
export function createRoutes(chapters, dist = new URL('../dist/', import.meta.url)) {
  const routes = new Map(sharedFiles.map((filename) => [filename, { filename }]))
  for (const chapter of chapters) {
    const { path } = chapter
    routes.set(path, { chapter })
    const files = ['cover.webp', 'chapter.js', 'scenes.css']
    if (chapter.hasMessenger) {
      addMessenger(routes, path)
    }
    if (chapter.has3dStory) addStory(routes, path, dist)
    if (chapter.hasWorld) {
      routes.set('assets/world.js', { filename: 'assets/world.js' })
      files.push('world.html', 'world-data.js', 'world-people.js', 'world-people-small.js')
    }
    for (const file of files) {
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
  const known = routes.get(path)
  if (known?.filename) return known
  if (known?.redirect) return { redirect: prefix + known.redirect }
  if (path === 'og.jpg') return { image: 'jpg' }
  const image = path.match(/(?:^|\/)og\.(jpg|png)$/)?.[1]
  const chapterPath =
    root || path === 'og.png' ? legacyChapterPath : path.replace(/\/(?:og\.(?:png|jpg)|index\.html)$/, '/')
  const needsSlash = !chapterPath.endsWith('/')
  const match = chapterPattern.exec(needsSlash ? chapterPath + '/' : chapterPath)
  const chapter = match && routes.get(match[1])?.chapter
  if (!chapter) return { error: 404 }
  const lastVerse = chapter.panels.length
  if (Number(match[2]) > lastVerse) {
    if (image) return { error: 404 }
    return { error: 404, lastVerse, lastPath: prefix + selectionPath(chapter, lastVerse, match[3] ?? 'lv') }
  }
  const selection = readSelection(address, chapter, match)
  if (!selection) return { error: 400 }
  if (!image && (root || hasLegacyQuery(address) || path.endsWith('index.html'))) {
    return { redirect: prefix + selectionPath(chapter, selection.verseNumber, selection.language) }
  }
  if (needsSlash) return { redirect: prefix + match[0] + address.search }
  return { chapter, selection, image }
}
