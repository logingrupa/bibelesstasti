import assert from 'node:assert/strict'
import { indexTerms } from '../reader/dictionary.js'

export function requireText(value, field) {
  assert(typeof value === 'string' && value.trim(), `Expected non-empty text in ${field}`)
}
export function requireIdentifier(value) {
  requireText(value, 'identifier')
  assert(/^[a-z][a-z0-9-]*$/.test(value), `Invalid identifier: ${value}`)
}
export function requireList(items, field) {
  assert(Array.isArray(items) && items.length > 0, `Empty or missing ${field}`)
  return items
}
export function requireOrderedNumbers(numbers, limit = Number.MAX_SAFE_INTEGER) {
  let previous = 0
  for (const number of requireList(numbers, 'numbers')) {
    assert(
      Number.isSafeInteger(number) && number > previous && number <= limit,
      `Invalid order or range at ${number}`,
    )
    previous = number
  }
}
function validateStory(chapter) {
  const { title, sections, ending, epigraph, storageKey, story, panels, verses } = chapter
  requireText(title, 'title')
  if (chapter.libraryDescription !== undefined) requireText(chapter.libraryDescription, 'libraryDescription')
  requireText(epigraph, 'epigraph')
  requireText(storageKey, 'storageKey')
  if (chapter.weatherKey !== undefined) requireText(chapter.weatherKey, 'weatherKey')
  requireList(panels, 'panels')
  for (const [language, lines] of Object.entries({ ...verses, story })) {
    assert.equal(requireList(lines, language).length, panels.length, language)
    lines.forEach((line, index) => requireText(line, `${language} ${index + 1}`))
  }
  requireOrderedNumbers(
    sections.map((section) => section.firstVerse),
    panels.length,
  )
  assert.equal(sections[0].firstVerse, 1)
  for (const section of sections) {
    requireText(section.title, 'section title')
    requireText(section.introduction, 'section introduction')
  }
  validateEnding(ending)
}

function normalizedText(text) {
  return text
    .normalize()
    .toLocaleLowerCase('lv')
    .replace(/\(\s*\d+:\d+[\d,:;\s–-]*\)/gu, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

const questionFields = new Map([
  ['reflection', ['question', 'lesson']],
  ['fact', ['question', 'answer']],
  ['life', ['question', 'example', 'lesson']],
])

function validateQuestion(item, index, seen) {
  const path = `ending.questions[${index}]`
  assert(item && typeof item === 'object' && !Array.isArray(item), path)
  const fields = questionFields.get(item.kind)
  assert(fields, path + '.kind')
  const values = new Set()
  for (const field of fields) {
    const name = path + '.' + field
    requireText(item[field], name)
    const value = normalizedText(item[field])
    assert(value, 'Missing content in ' + name)
    assert(!values.has(value), 'Repeated text in ' + name)
    values.add(value)
    if (field === 'answer') continue
    const previous = field === 'question' ? seen.prompts : seen.discussion
    assert(!previous.has(value), 'Duplicate text in ' + name)
    previous.add(value)
  }
  for (const field of Object.keys(item))
    assert(field === 'kind' || fields.includes(field), 'Unexpected field ' + path + '.' + field)
}

export function validateEnding(ending) {
  assert(ending && typeof ending === 'object' && !Array.isArray(ending), 'ending')
  requireText(ending.title, 'ending title')
  requireList(ending.steps, 'steps').forEach((step) => requireText(step, 'step'))
  const seen = { prompts: new Set(), discussion: new Set() }
  const questions = requireList(ending.questions, 'ending.questions')
  questions.forEach((item, index) => validateQuestion(item, index, seen))
  const reflections = questions.filter((item) => item.kind === 'reflection')
  if (!reflections.length) return
  assert.equal(reflections.length, questions.length, 'Cannot mix reflections with other ending.questions')
  assert(questions.length >= 3 && questions.length <= 5, 'Expected 3 to 5 reflections in ending.questions')
}

function validateCollection({ cards, glossary, panels }) {
  assert(Array.isArray(cards) && Array.isArray(glossary))
  const identifiers = new Set()
  const entries = [...cards, ...glossary]
  for (const entry of entries) {
    const identifier = entry.verseNumber ?? entry.key
    assert(!identifiers.has(identifier), 'Duplicate collection entry')
    identifiers.add(identifier)
    requireText(entry.name, 'entry name')
    if ('caseSensitive' in entry)
      assert.equal(typeof entry.caseSensitive, 'boolean', entry.name + '.caseSensitive')
    requireText(entry.about, 'entry description')
    assert(Array.isArray(entry.aliases), entry.name)
    entry.aliases.forEach((alias) => requireText(alias, 'alias'))
  }
  indexTerms(entries)
  for (const card of cards) {
    requireOrderedNumbers([card.verseNumber], panels.length)
    requireText(card.type, 'card type')
    requireText(card.fact, 'card fact')
  }
  glossary.forEach((entry) => requireIdentifier(entry.key))
}
function validateRoutes(routes = [], keys, count) {
  assert(Array.isArray(routes), 'geography.routes')
  for (const [index, route] of routes.entries()) {
    const field = 'geography.routes[' + index + ']'
    assert.deepEqual(Object.keys(route).sort(), ['from', 'note', 'to', 'verseNumber'], field)
    requireText(route.note, field + '.note')
    assert(keys.has(route.from) && keys.has(route.to) && route.from !== route.to, field + '.from/to')
    assert(
      Number.isSafeInteger(route.verseNumber) && route.verseNumber > 0 && route.verseNumber <= count,
      field + '.verseNumber',
    )
  }
}
function validateGeography({ geography, panels }) {
  if (geography === undefined) return
  for (const field of Object.keys(geography))
    assert(['locations', 'routes'].includes(field), 'geography.' + field)
  const coordinates = new Set()
  const keys = new Set()
  const fields = ['name', 'modernName', 'note']
  const ranges = {
    latitude: [-85.05112878, 85.05112878],
    longitude: [-180, 180],
    markerLeft: [0, 100],
    markerTop: [0, 100],
  }
  const allowed = new Set(['key', 'verseNumber', 'certainty', ...fields, ...Object.keys(ranges)])
  const locations = requireList(geography.locations, 'geography.locations')
  requireOrderedNumbers(
    locations.map((location) => location.verseNumber),
    panels.length,
  )
  for (const location of locations) {
    const { key, certainty } = location
    requireIdentifier(key)
    assert(!keys.has(key), 'Duplicate map location: ' + key)
    keys.add(key)
    for (const field of Object.keys(location)) assert(allowed.has(field), key + ': unknown field ' + field)
    for (const field of fields) requireText(location[field], key + '.' + field)
    assert(['possible', 'nearby'].includes(certainty), key + '.certainty')
    for (const [field, [minimum, maximum]] of Object.entries(ranges)) {
      const value = location[field]
      assert(Number.isFinite(value) && value >= minimum && value <= maximum, key + '.' + field)
    }
    const point = [location.latitude, location.longitude].join(',')
    assert(!coordinates.has(point), key + ': duplicate geography coordinates')
    coordinates.add(point)
  }
  validateRoutes(geography.routes, keys, panels.length)
}
function validatePanel(panel, lines, count, path) {
  requireIdentifier(panel.scene)
  if (panel.actor !== undefined) requireIdentifier(panel.actor)
  for (const field of ['title', 'description']) requireText(panel[field], field)
  assert(Number.isFinite(panel.hour) && panel.hour >= 0 && panel.hour < 24)
  assert(['sun', 'cloud', 'mist', 'rain', 'storm', 'snow'].includes(panel.weather))
  assert([undefined, 'reverse', 'vignette'].includes(panel.layout))
  if (panel.openingLines !== undefined) {
    assert(
      !panel.layout &&
        Number.isInteger(panel.openingLines) &&
        panel.openingLines > 0 &&
        panel.openingLines < lines.length,
    )
  }
  for (const field of ['foreground', 'mirror', 'grove', 'pilgrims', 'closeUp', 'indoor']) {
    if (field in panel) assert.equal(typeof panel[field], 'boolean', field)
  }
  if ('lowSunX' in panel) assert(Number.isFinite(panel.lowSunX) && panel.lowSunX >= 0 && panel.lowSunX <= 800)
  if ('speaker' in panel) requireText(panel.speaker, 'speaker')
  if (panel.discovery === undefined) return
  const field = path + 'panels.json ' + panel.scene + ' discovery'
  assert(panel.discovery && typeof panel.discovery === 'object' && !Array.isArray(panel.discovery), field)
  const { question, answer, promiseVerse } = panel.discovery
  requireText(question, field + ' question')
  if (promiseVerse === undefined) requireText(answer, field + ' answer')
  else requireOrderedNumbers([promiseVerse], count)
}
export function validateChapter(chapter) {
  validateStory(chapter)
  validateCollection(chapter)
  validateGeography(chapter)
  assert(
    !chapter.panels[0].openingLines && !chapter.panels[0].layout,
    'The opening panel uses the title layout',
  )
  chapter.panels.forEach((panel, index) =>
    validatePanel(panel, chapter.story[index].split('\n'), chapter.panels.length, chapter.path),
  )
}
