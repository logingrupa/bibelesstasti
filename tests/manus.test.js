import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { createExample } from '../manus/example.js'

const example = JSON.parse(readFileSync('manus/sogu-2.json', 'utf8'))
const { verses, geography, characters, sources } = example

function keysOf(items) {
  const keys = new Set(items.map((item) => item.key))
  assert.equal(keys.size, items.length)
  for (const key of keys) assert.match(key, /^[a-z][a-z0-9-]*$/)
  return keys
}

test('The Manus example preserves every story paragraph in order', async () => {
  assert.deepEqual(example, await createExample())
  assert.deepEqual(new Set(example.questions.map((item) => item.kind)), new Set(['fact', 'life']))
  const story = JSON.parse(readFileSync('books/sogu/2/story.json', 'utf8'))
  assert.equal(example.metadata.verseCount, story.length)
  assert.equal(verses.length, story.length)
  const paragraphs = verses.map((verse) => [...verse.story])
  paragraphs[0].unshift(example.introduction, ...example.historicalContext)
  assert.deepEqual(
    paragraphs.map((lines) => lines.join('\n')),
    story,
  )
  assert.equal(example.continuation.nextChapter, example.metadata.chapter + 1)
  assert(example.continuation.remember.length && example.continuation.openQuestion)
  for (const field of ['characters', 'glossary', 'questions', 'cards', 'lessons', 'sources']) {
    assert(example[field].length, field)
  }
})

test('Manus references point to named characters, locations and sources', () => {
  const people = keysOf(characters)
  const places = keysOf(geography.locations)
  const references = keysOf(sources)
  verses.forEach((verse, index) => {
    assert.equal(verse.number, index + 1)
    assert(verse.illustration.mood && verse.story.length)
    for (const person of verse.characters) assert(people.has(person), person)
    for (const place of verse.locations) assert(places.has(place), place)
  })
  for (const route of geography.routes) {
    const verse = verses[route.verseNumber - 1]
    assert(verse.characters.includes(route.traveller))
    assert(verse.locations.includes(route.from) && verse.locations.includes(route.to))
  }
  for (const source of sources) assert.equal(new URL(source.url).protocol, 'https:')
  for (const item of [...geography.locations, ...geography.routes, ...example.translationNotes]) {
    assert(verses[item.verseNumber - 1] && item.sourceKeys.length)
    for (const key of item.sourceKeys) assert(references.has(key), key)
  }
})
