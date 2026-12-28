import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const hashedName = /[a-z0-9-]+\.[0-9a-f]{16}\.(?:bin|js|webp)/
const exactName = new RegExp('^' + hashedName.source + '$')
const documents = ['index.html', 'previous.json']

export function pageFiles(page, source) {
  const files = [...new Set(page.match(new RegExp(hashedName, 'g')))].sort()
  assert(files.length, 'The 3D story names no files: ' + source)
  return files
}

function previousFiles(folder) {
  const source = new URL('previous.json', folder)
  let files
  try {
    files = JSON.parse(readFileSync(source, 'utf8'))
  } catch (cause) {
    throw Error('Cannot read ' + source, { cause })
  }
  assert(Array.isArray(files), 'Expected a list in ' + source)
  for (const [index, name] of files.entries()) {
    assert(
      typeof name === 'string' && exactName.test(name),
      'Invalid filename at index ' + index + ' in ' + source,
    )
    assert(!index || files[index - 1] < name, 'Expected sorted, unique filenames in ' + source)
  }
  return files
}

export function storyFiles(folder) {
  const page = readFileSync(new URL('index.html', folder), 'utf8')
  return [...new Set([...pageFiles(page, folder), ...previousFiles(folder)])].sort()
}

export function checkAsset(name, bytes) {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16)
  assert.equal(hash, name.split('.')[1], 'Wrong 3D file checksum: ' + name)
}

function checkStory(folder, files) {
  assert.deepEqual(
    readdirSync(folder).sort(),
    [...documents, ...files].sort(),
    'Files differ from index.html and previous.json: ' + folder,
  )
  for (const name of files) checkAsset(name, readFileSync(new URL(name, folder)))
}

export function removeOldFiles(folder, files) {
  if (!existsSync(folder)) return
  for (const name of readdirSync(folder)) {
    if (!documents.includes(name) && !files.includes(name)) rmSync(join(folder, name))
  }
}

export function publishStory(chapter, publish, root = new URL('../', import.meta.url)) {
  const chapterFolder = new URL('books/' + chapter.path, root)
  const folder = new URL('story-3d/', chapterFolder)
  const files = storyFiles(folder)
  checkStory(folder, files)
  const path = chapter.path + '3d/'
  removeOldFiles(fileURLToPath(new URL('dist/' + path, root)), files)
  for (const name of [...documents, ...files]) publish(path + name, readFileSync(new URL(name, folder)))
  publish(
    chapter.path + '3d-licences.txt',
    readFileSync(new URL('licences/Unreal-Engine.txt', chapterFolder)),
  )
}
