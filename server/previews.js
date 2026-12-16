import { createHash } from 'node:crypto'
import { globSync, readFileSync } from 'node:fs'
import { renderCover, renderLibraryCover } from './render-cover.js'

function rendererHash() {
  const root = new URL('../', import.meta.url)
  const patterns = [
    'reader/engine/*.js',
    'reader/fonts/*.woff2',
    'server/*.js',
    'shared/*.js',
    'package-lock.json',
  ]
  const paths = globSync(patterns, { cwd: root })
    .map((path) => path.replaceAll('\\', '/'))
    .sort()
  const hash = createHash('sha256')
  for (const path of paths) {
    const bytes = readFileSync(new URL(path, root))
    hash.update(path + ':' + bytes.length + ':').update(bytes)
  }
  return hash
}
const renderer = rendererHash()
export function previewVersion(chapters) {
  const hash = renderer.copy()
  for (const { path, assetVersion } of chapters) {
    hash.update(path + ':' + Buffer.byteLength(assetVersion) + ':' + assetVersion)
  }
  return hash.digest('hex').slice(0, 16)
}

export function createCoverCache(chapters) {
  const library = new Map()
  const covers = new Map()
  return async function cachedCover({ chapter, selection, image }) {
    const cache = chapter ? covers : library
    const key = chapter
      ? [chapter.path, selection.verseNumber, selection.language, image].join(':')
      : 'library'
    const pending =
      cache.get(key) ?? (chapter ? renderCover(chapter, selection, image) : renderLibraryCover(chapters))
    cache.delete(key)
    if (cache.size >= 24) cache.delete(cache.keys().next().value)
    cache.set(key, pending)
    try {
      return await pending
    } catch (error) {
      if (cache.get(key) === pending) cache.delete(key)
      throw error
    }
  }
}
