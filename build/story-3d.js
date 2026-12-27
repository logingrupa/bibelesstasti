import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'

const hashedName = /[a-z0-9-]+\.[0-9a-f]{16}\.(?:bin|js|webp)/g
const contentHash = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16)

// The page names every file it can ask for.
export function storyFiles(folder) {
  const page = readFileSync(new URL('index.html', folder), 'utf8')
  return [...new Set(page.match(hashedName))].sort()
}

function checkStory(folder, files) {
  assert(files.length, 'The 3D story names no files: ' + folder)
  assert.deepEqual(
    readdirSync(folder)
      .filter((name) => name !== 'index.html')
      .sort(),
    files,
    'Files of the 3D story differ from its page: ' + folder,
  )
  for (const name of files)
    assert.equal(contentHash(readFileSync(new URL(name, folder))), name.split('.').at(-2), name)
}

function removeOldFiles(folder, files) {
  if (!existsSync(folder)) return
  for (const name of readdirSync(folder)) {
    if (name !== 'index.html' && !files.includes(name)) rmSync(new URL(name, folder))
  }
}

export function publishStory(chapter, publish) {
  const chapterFolder = new URL('../books/' + chapter.path, import.meta.url)
  const folder = new URL('story-3d/', chapterFolder)
  const files = storyFiles(folder)
  checkStory(folder, files)
  const path = chapter.path + '3d/'
  removeOldFiles(new URL('../dist/' + path, import.meta.url), files)
  for (const name of ['index.html', ...files]) publish(path + name, readFileSync(new URL(name, folder)))
  publish(
    chapter.path + '3d-licences.txt',
    readFileSync(new URL('licences/Unreal-Engine.txt', chapterFolder)),
  )
}
