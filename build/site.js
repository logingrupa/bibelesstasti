import { chapterPattern } from '../shared/links.js'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readCatalog, loadChapter } from './load-chapter.js'
import { navigationLinks, renderChapterPage } from './pages.js'
import { renderLibrary, renderThumbnail } from './library.js'
import { fontStyles, bundleScript, bundleChapter, bundleAtlas } from './assets.js'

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
  publish('assets/reader.js', await bundleScript('reader/start.js'))
  for (const file of await bundleAtlas()) publish('assets/' + basename(file.path), file.contents)
  publish('assets/library.css', readText('library/library.css'))
  publish('missing-verse.html', readText('library/missing-verse.html'))
  publish('assets/forward-links.js', await bundleScript('library/forward-links.js'))
}
const chapters = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
if (new Set(chapters.map((chapter) => chapter.storageKey)).size !== chapters.length)
  throw Error('Duplicate chapter storage key')
const shell = readText('reader/shell.html')
await publishSharedFiles()
for (const [index, chapter] of chapters.entries()) {
  const links = navigationLinks(chapters, index)
  publish(chapter.path + 'index.html', renderChapterPage(shell, chapter, links))
  publish(chapter.path + 'scenes.css', readText('books/' + chapter.path + 'scenes.css'))
  publish(chapter.path + 'chapter.js', await bundleChapter(chapter, links))
  publish(chapter.path + 'cover.webp', await renderThumbnail(chapter))
}
const library = renderLibrary(readText('library/index.html'), chapters)
publish('index.html', library)
const counts = Object.fromEntries(chapters.map((chapter) => [chapter.path, chapter.panels.length]))
publish('routes.json', JSON.stringify({ pattern: chapterPattern.source, counts }, null, 2) + '\n')
const home = library
  .replace('<!--routing-->', '<meta name="library-root" content="/">')
  .replace(/(href|src)="/g, '$1="dist/')
writeFileSync('index.html', home)
