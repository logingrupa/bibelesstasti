import { chapterPattern } from '../shared/links.js'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readCatalog, loadChapter } from './load-chapter.js'
import { navigationLinks, renderChapterPage } from './pages.js'
import { renderLibrary, renderThumbnail } from './library.js'
import { fontStyles, bundleScript, bundleChapter, bundleAtlas, shortHash } from './assets.js'
import { publishMessenger } from './messenger.js'
import { publishWorlds } from './world-bundle.js'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const readText = (filename) => readFileSync(filename, 'utf8')
function publish(filename, content) {
  const destination = 'dist/' + filename
  mkdirSync(dirname(destination), { recursive: true })
  writeFileSync(destination, content)
}
async function publishSharedFiles() {
  const styles = ['base', 'story', 'controls', 'layout', 'sheet', 'card', 'album', 'map']
  publish('assets/fonts.css', fontStyles())
  publish('assets/reader.css', styles.map((name) => readText(`reader/styles/${name}.css`)).join('\n'))
  const reader = await bundleScript('reader/start.js')
  publish('assets/reader.js', reader)
  for (const file of await bundleAtlas()) publish('assets/' + basename(file.path), file.contents)
  publish('assets/library.css', readText('library/library.css'))
  publish('missing-verse.html', readText('library/missing-verse.html'))
  publish('assets/forward-links.js', await bundleScript('library/forward-links.js'))
  return shortHash(reader)
}
async function publishChapterAssets(chapter, links) {
  const assets = {
    'chapter.js': await bundleChapter(chapter, links),
    'scenes.css': readFileSync('books/' + chapter.path + 'scenes.css'),
    'cover.webp': await renderThumbnail(chapter),
  }
  const hash = createHash('sha256')
  for (const [filename, bytes] of Object.entries(assets)) {
    hash.update(filename + ':' + bytes.length + ':').update(bytes)
    publish(chapter.path + filename, bytes)
  }
  return hash.digest('hex').slice(0, 16)
}
const chapters = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
if (new Set(chapters.map((chapter) => chapter.storageKey)).size !== chapters.length)
  throw Error('Duplicate chapter storage key')
const shell = readText('reader/shell.html')
const readerVersion = await publishSharedFiles()
const casts = new Map()
for (const chapter of chapters)
  if (chapter.hasMessenger) casts.set(chapter.path, await publishMessenger(chapter, publish))
await publishWorlds(chapters, publish, casts)
for (const [index, chapter] of chapters.entries()) {
  const links = navigationLinks(chapters, index)
  chapter.assetVersion = await publishChapterAssets(chapter, links)
  publish(chapter.path + 'index.html', renderChapterPage(shell, chapter, links, readerVersion))
}
const versions = Object.fromEntries(chapters.map(({ path, assetVersion }) => [path, assetVersion]))
publish('versions.json', JSON.stringify(versions, null, 2) + '\n')
const library = renderLibrary(readText('library/index.html'), chapters)
publish('index.html', library)
const counts = Object.fromEntries(chapters.map((chapter) => [chapter.path, chapter.panels.length]))
publish('routes.json', JSON.stringify({ pattern: chapterPattern.source, counts }, null, 2) + '\n')
const home = library
  .replace('<!--routing-->', '<meta name="library-root" content="/">')
  .replace(/(href|src)="/g, '$1="dist/')
writeFileSync('index.html', home)
