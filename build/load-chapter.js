import { existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import {
  requireIdentifier,
  requireList,
  requireOrderedNumbers,
  requireText,
  validateChapter,
} from './validate.js'

const booksDirectory = new URL('../books/', import.meta.url)

function readText(directory, filename) {
  return readFileSync(new URL(filename, directory), 'utf8').trim()
}
function readData(directory, filename) {
  return JSON.parse(readText(directory, filename))
}
export function readCatalog(directory = booksDirectory) {
  const catalog = requireList(readData(directory, 'catalog.json'), 'books')
  const slugs = new Set()
  return catalog.flatMap(({ slug, name, genitive, reference, chapters }) => {
    requireIdentifier(slug)
    assert(!slugs.has(slug), `Duplicate book ${slug}`)
    slugs.add(slug)
    requireText(name, 'book name')
    requireText(genitive, 'book name in genitive')
    requireText(reference, 'book reference')
    requireOrderedNumbers(chapters)
    return chapters.map((number) => {
      const path = `${slug}/${number}/`
      const has3dStory = existsSync(new URL(path + 'story-3d/index.html', directory))
      return { slug, name, genitive, reference, number, path, has3dStory }
    })
  })
}
function addNarrative(panel, index, story, label) {
  const verseNumber = index + 1
  const beats = story[index].split('\n')
  const { discovery } = panel
  if (discovery?.promiseVerse) {
    const promise = story[discovery.promiseVerse - 1].split('\n').at(-1)
    discovery.answer = `${label}:${discovery.promiseVerse} · ${promise}`
  }
  return { ...panel, verseNumber, reference: label + ':' + verseNumber, beats }
}
function pairedArt(folder, first, others) {
  const found = existsSync(new URL('art/' + first, folder))
  for (const file of others)
    assert.equal(
      found,
      existsSync(new URL('art/' + file, folder)),
      'art/' + first + ' and art/' + file + ' must be paired',
    )
  return found
}
export async function loadChapter(entry, directory = booksDirectory) {
  const folder = new URL(entry.path, directory)
  const book = new URL('../', folder)
  const story = readData(folder, 'story.json')
  const verses = Object.fromEntries(
    ['lv', 'web', 'kjv'].map((language) => [language, readData(folder, `verses/${language}.json`)]),
  )
  const chapter = {
    ...readData(folder, 'chapter.json'),
    ...readData(folder, 'collection.json'),
    panels: readData(folder, 'panels.json'),
    story,
    verses,
    ...entry,
    heading: `${entry.genitive} ${entry.number}. nodaļa`,
    label: `${entry.reference} ${entry.number}`,
  }
  try {
    validateChapter(chapter)
    chapter.hasWorld = pairedArt(folder, 'shots.json', ['terrain.json', 'people.json'])
    chapter.hasMessenger = pairedArt(folder, 'messenger/voice.json', [
      'messenger/compact.json',
      'messenger/regular.json',
    ])
    assert(!chapter.hasWorld || chapter.geography, 'art/shots.json requires geography')
    const mapFile = 'art/map.svg'
    assert.equal(
      existsSync(new URL(mapFile, folder)),
      Boolean(chapter.geography),
      'geography requires matching art/map.svg',
    )
    if (chapter.geography) {
      chapter.mapArt = readText(folder, mapFile)
      requireText(chapter.mapArt, mapFile)
      assert.deepEqual(
        Array.from(chapter.mapArt.matchAll(/<path\b[^>]*\bdata-leg="([^"]+)"/g), (match) => match[1]),
        (chapter.geography.routes ?? []).map((route, index) => String(index)),
        'art/map.svg data-leg must match geography.routes in order',
      )
    }
  } catch (error) {
    throw new Error(entry.path + ' ' + error.message, { cause: error })
  }
  const { renderScene } = await import(new URL('art/scenes.js', folder))
  const portraits = {}
  for (const { scene, actor } of chapter.panels) {
    if (actor) portraits[actor] ??= readText(book, `portraits/${actor}.svg`)
    requireText(portraits[actor] || renderScene(scene), `art for ${scene}`)
  }
  const cardBack = chapter.cards.length ? readText(book, 'card-back.svg') : ''
  const panels = chapter.panels.map((panel, index) => addNarrative(panel, index, story, chapter.label))
  for (const location of chapter.geography?.locations ?? [])
    panels[location.verseNumber - 1].mapKey = location.key
  const cards = chapter.cards.map((card, index) => ({ ...card, number: index + 1 }))
  for (const card of cards) panels[card.verseNumber - 1].hasCard = true
  const sections = chapter.sections.map((section, index) => ({
    ...section,
    lastVerse: (chapter.sections[index + 1]?.firstVerse ?? panels.length + 1) - 1,
  }))
  delete chapter.story
  return { ...chapter, sections, cards, panels, portraits, cardBack, renderScene }
}
