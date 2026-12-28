import { test } from 'node:test'
import { createCanvas } from '@napi-rs/canvas'
import { animateAir } from '../reader/engine/air.js'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { readCatalog, loadChapter } from '../build/load-chapter.js'
import { validateChapter } from '../build/validate.js'
import { navigationLinks, renderChapterPage } from '../build/pages.js'
import { renderLibrary } from '../build/library.js'
import { bundleChapter } from '../build/assets.js'
import { renderPanel } from '../reader/panel.js'
import { createDictionary } from '../reader/dictionary.js'
import { journeyLegs } from '../reader/directions.js'
import { journeyPlaces } from '../reader/route.js'
import { renderCover, renderLibraryCover } from '../server/render-cover.js'
import { socialMetadata } from '../server/metadata.js'
import { readSelection, selectionHash } from '../shared/links.js'
import { createRoutes, resolveRoute } from '../server/routes.js'

const fixtures = new URL('./fixtures/books/', import.meta.url)
const other = await loadChapter(readCatalog(fixtures)[0], fixtures)
const published = await Promise.all(readCatalog().map((entry) => loadChapter(entry)))
const judges = published.find((chapter) => chapter.path === 'sogu/2/')
const root = 'https://example.org/'

test('Judges preserves the promise, speaker, card numbers and verse titles', () => {
  assert.equal(judges.storageKey, 'sogu2-v1')
  assert.equal(judges.weatherKey, 'sogu2-weather')
  assert.equal(judges.panels.length, 23)
  assert.equal(judges.cards.length, 14)
  assert.equal(judges.panels[19].discovery.answer, 'Soģu 2:1 · ' + judges.panels[0].beats.at(-1))
  assert.match(renderPanel(judges, judges.panels[20], ''), /<small>Dievs<\/small>/)
  const titles = new Set(judges.panels.map((panel) => panel.title))
  assert.equal(titles.size, judges.panels.length)
  assert(!titles.has(judges.title))
})
test('Different books use their own scene, title layout, storage and verse bounds', async () => {
  const shell = readFileSync('reader/shell.html', 'utf8')
  const page = renderChapterPage(shell, other, '') + renderPanel(other, other.panels[0], '')
  assert.doesNotMatch(page, /{{\w+}}/)
  assert.doesNotMatch(page, /data-map|id="atlas"|{{atlasButton}}|{{mapButton}}/)
  assert.equal(other.mapArt, undefined)
  assert.match(page, /Rīts &lt;kalnos&gt; &amp; ielejā/)
  assert.match(page, /vista morning title-panel/)
  assert.doesNotMatch(page, /Soģu|Asaru|<kalnos>|data-card=/)
  assert.equal(other.sections[0].lastVerse, 2)
  assert.notEqual(other.storageKey, judges.storageKey)
  for (const effect of ['grove', 'lowSunX', 'foreground', 'mirror', 'pilgrims', 'closeUp', 'indoor'])
    assert(!other.panels.some((panel) => effect in panel))
  const hash = selectionHash(2, 'web')
  assert.deepEqual(readSelection(new URL(hash, root), other), { verseNumber: 2, language: 'web' })
  assert.equal(readSelection(new URL('?verse=3', root), other), null)
  const bundle = await bundleChapter(other, '', fileURLToPath(new URL('../', fixtures)))
  assert.doesNotMatch(Buffer.from(bundle).toString(), /Asaru|sogu|Soģu/)
  const selection = { verseNumber: 0, language: 'lv' }
  assert.doesNotMatch(socialMetadata(root, other, selection), /Soģu|Asaru|sogu/)
  assert.match(socialMetadata(root, other, selection), /<title>Rīts &lt;kalnos&gt; &amp; ielejā/)
  const cover = await renderCover(other, selection)
  assert(!cover.equals(await renderCover(judges, selection)))
  assert(cover.equals(await renderCover(other, selection)))
})
test('Library descriptions are optional, escaped and kept out of the reader', async () => {
  const libraryDescription = 'Ceļš <kalnos> & ielejā.'
  const chapter = { ...other, libraryDescription }
  const markup = renderLibrary('{{books}}', [chapter])
  assert.match(markup, /<p>Ceļš &lt;kalnos&gt; &amp; ielejā\.<\/p>/)
  assert.doesNotMatch(markup, /<p>Rīts/)
  assert.match(renderLibrary('{{books}}', [judges]), /<p>Šis ir stāsts par vienu ieleju/)
  const bundle = await bundleChapter(chapter, '', fileURLToPath(new URL('../', fixtures)))
  assert(!Buffer.from(bundle).toString().includes('libraryDescription'))
  const story = other.panels.map((panel) => panel.beats.join('\n'))
  for (const invalid of ['', '  ', 15, null]) {
    assert.throws(
      () => validateChapter({ ...other, story, libraryDescription: invalid }),
      /libraryDescription/,
    )
  }
})
test('Library covers render consistently for small catalogs', async () => {
  for (const chapters of [[other], [other, judges], published]) {
    const bytes = await renderLibraryCover(chapters)
    assert.equal(bytes.readUInt16BE(), 0xffd8)
    assert(bytes.equals(await renderLibraryCover(chapters)))
  }
})
test('Only mapped verses open the chapter map and its coordinates must be valid', () => {
  const shell = readFileSync('reader/shell.html', 'utf8')
  assert.match(renderChapterPage(shell, judges, ''), /data-map=""/)
  assert.match(renderChapterPage(shell, judges, ''), /id="atlas"/)
  assert.match(judges.mapArt, /<svg/)
  const { locations } = judges.geography
  for (const { key, verseNumber } of locations) {
    assert(renderPanel(judges, judges.panels[verseNumber - 1], '').includes(`data-map="${key}"`))
  }
  assert.doesNotMatch(renderPanel(judges, judges.panels[1], ''), /data-map/)
  const story = judges.panels.map((panel) => panel.beats.join('\n'))
  for (const change of [
    { key: locations[1].key },
    { name: '' },
    { verseNumber: 24 },
    { latitude: -91 },
    { latitude: locations[1].latitude, longitude: locations[1].longitude },
    { longitude: 181 },
    { markerTop: NaN },
    { markerLeft: -1 },
    { certainty: 'exact' },
    { url: 'unexpected' },
  ]) {
    const geography = { locations: [{ ...locations[0], ...change }, ...locations.slice(1)] }
    assert.throws(() => validateChapter({ ...judges, story, geography }))
  }
})

test('Paths join known places and point to chapter verses', () => {
  const { locations, routes } = judges.geography
  const story = judges.panels.map((panel) => panel.beats.join('\n'))
  assert.equal(routes.length, 1)
  assert.match(routes[0].note, /eņģelis/)
  assert.deepEqual(journeyLegs(judges), [
    {
      verseNumber: 1,
      from: 'gilgala',
      to: 'bohima',
      note: routes[0].note,
      label: 'Gilgala → Bohima',
      reference: 'Soģu 2:1',
    },
  ])
  assert.deepEqual(journeyLegs({ geography: { locations } }), [])
  for (const change of [
    { from: 'unknown' },
    { note: ' ' },
    { note: null },
    { to: 'gilgala' },
    { verseNumber: 0 },
    { verseNumber: 24 },
    { color: 'red' },
  ]) {
    const geography = { locations, routes: [{ ...routes[0], ...change }] }
    assert.throws(() => validateChapter({ ...judges, story, geography }), /geography.routes/)
  }
})

const next = published.find((chapter) => chapter.path === 'sogu/3/')
test('Judges 3 distinguishes the servants’ master from the Lord', () => {
  const { terms, matches } = createDictionary([...next.cards, ...next.glossary])
  const master = matches(next.verses.lv[24]).find((match) => match.word === 'kungs')
  assert.equal(master.key, 'kalpu-kungs')
  assert.match(next.glossary.find((entry) => entry.key === master.key).about, /Eglon/)
  assert.equal(matches(next.verses.lv[27]).find((match) => match.word === 'Kungs').key, 'kungs')
  assert.equal(terms.get('kungs'), master.key)
  assert.equal(terms.get('Kungs'), 'kungs')
  assert.deepEqual(
    matches('Kunga, Kungam, Kungu, kunga, kungam, kungu.').map((match) => match.key),
    ['kungs', 'kungs', 'kungs'],
  )
  assert.deepEqual(
    matches('kalpu kungs, kalpu Kungs, Kalpu kungs.').map((match) => match.word),
    ['kungs', 'Kungs', 'Kalpu kungs'],
  )
  assert.equal(matches('EGLONAM')[0].key, 17)
  assert.deepEqual(matches('virskungs, kungs-ķēniņš'), [])
})
test('Overlapping terms prefer the earliest, longest, then exact match on every scan', () => {
  const { matches } = createDictionary([
    { key: 'exact', name: 'Kungs', aliases: ['Kungs Dievs'], caseSensitive: true },
    { key: 'ordinary', name: 'kungs', aliases: ['kungs nāk', 'Dievs nāk', 'nāk'] },
  ])
  for (const text of ['Kungs, kungs, Kungs nāk, Kungs Dievs nāk.', 'Kungs kungs Kungs nāk Kungs Dievs nāk']) {
    assert.deepEqual(
      matches(text).map((match) => match.key),
      ['exact', 'ordinary', 'ordinary', 'exact', 'ordinary'],
    )
  }
  assert.deepEqual(createDictionary([]).matches('Kungs'), [])
})
test('Judges 3 keeps the manuscript separate and quotes the Latvian verses verbatim', () => {
  const manuscript = JSON.parse(readFileSync('books/sogu/3/manus-story.json', 'utf8'))
  assert.equal(manuscript.length, next.panels.length)
  assert(!readFileSync('dist/sogu/3/chapter.js', 'utf8').includes(manuscript[0].split('\n')[0]))
  const lines = next.panels.flatMap(({ beats }) => beats)
  assert.equal(new Set(lines).size, lines.length)
  for (const { beats, verseNumber } of next.panels) {
    const speech = Array.from(next.verses.lv[verseNumber - 1].matchAll(/"([^"]+)"/g), (match) => match[1])
    const quotes = beats.filter((line) => /^["“]/.test(line))
    assert.deepEqual(
      quotes,
      speech.map((text) => '“' + text + '”'),
      'Soģu 3:' + verseNumber,
    )
  }
})
const fourth = published.find((chapter) => chapter.path === 'sogu/4/')
const fifth = published.find((chapter) => chapter.path === 'sogu/5/')
const sixth = published.find((chapter) => chapter.path === 'sogu/6/')
const seventh = published.find((chapter) => chapter.path === 'sogu/7/')
const eighth = published.find((chapter) => chapter.path === 'sogu/8/')
const illustratedChapters = [next, fourth, fifth, sixth, seventh, eighth]
test('Judges 5 keeps the complete song in order after the battle', () => {
  assert.equal(published[published.indexOf(fourth) + 1], fifth)
  assert.equal(fifth.panels.length, 31)
  assert.deepEqual(
    fifth.panels.map((panel) => panel.beats[0]),
    fifth.verses.lv,
  )
  assert.equal(new Set(fifth.panels.map((panel) => fifth.renderScene(panel.scene))).size, 31)
  assert.equal(fifth.cards.length, 18)
  assert.equal(fifth.ending.questions.length, 15)
  assert.match(fifth.verses.lv[29], /negrābj, nedala/)
  assert.match(fifth.verses.lv.at(-1), /miers četrdesmit gadus/)
  assert.deepEqual(journeyLegs(fifth), [])
})

test('Judges 5 links complete terms and leaves book references as plain text', () => {
  const { matches } = createDictionary([...fifth.cards, ...fifth.glossary])
  assert.deepEqual(matches('Soģu 4:4'), [])
  assert.deepEqual(
    matches('soģe, zizlis, zižļu, zirga pakavi').map((term) => term.key),
    ['sogis', 'zizlis', 'zizlis', 22],
  )
})

test('Judges 5 distinguishes Deborah from Sisera’s mother and keeps the tent and court indoors', () => {
  const { matches } = createDictionary([...fifth.cards, ...fifth.glossary])
  assert(!matches(fifth.verses.lv[6]).some((term) => term.key === 28))
  assert(matches(fifth.verses.lv[27]).some((term) => term.key === 28))
  assert.deepEqual(
    fifth.panels.filter((panel) => panel.indoor).map((panel) => panel.verseNumber),
    [25, 26, 27, 28, 29, 30],
  )
})
test('Judges 3 to 8 have separate introductions on the library cards', () => {
  for (const chapter of illustratedChapters) {
    assert(chapter.libraryDescription.length > chapter.panels[0].beats[0].length, chapter.label)
    assert(renderLibrary('{{books}}', [chapter]).includes('<p>' + chapter.libraryDescription + '</p>'))
  }
})
test('Judges 6 follows the song with 40 distinct scenes and preserves the original verses', () => {
  assert.equal(published[published.indexOf(fifth) + 1], sixth)
  assert.equal(sixth.panels.length, 40)
  assert.equal(new Set(sixth.panels.map(({ scene }) => sixth.renderScene(scene))).size, 40)
  const original = JSON.parse(readFileSync('books/sogu/6/manus-story.json', 'utf8'))
  assert.deepEqual(
    original.map((text) => text.split('\n')[0]),
    sixth.verses.lv,
  )
  assert.equal(sixth.cards.length, 18)
  assert.equal(sixth.ending.questions.length, 16)
  assert.deepEqual(
    sixth.geography.locations.map((place) => place.verseNumber),
    [4, 11, 33],
  )
  assert.deepEqual(journeyLegs(sixth), [])
})

function checkDialogue(chapter, verses) {
  const spoken = []
  for (const { beats, verseNumber } of chapter.panels) {
    for (const line of beats.filter((text) => /^“[^”]+”$/.test(text))) {
      const phrase = line.slice(1, -1)
      assert(chapter.verses.lv[verseNumber - 1].includes(phrase), chapter.label + ':' + verseNumber)
      spoken.push(phrase)
    }
  }
  const quotes = Array.from(verses.matchAll(/“([^”]+)”/g), (match) => match[1])
  assert.equal(spoken.join(' '), quotes.join(' '))
}
test('Judges 7 follows Gideon through all 25 verses and keeps the original story separate', () => {
  assert.equal(published[published.indexOf(sixth) + 1], seventh)
  assert.equal(seventh.panels.length, 25)
  assert.equal(new Set(seventh.panels.map(({ scene }) => seventh.renderScene(scene))).size, 25)
  const original = JSON.parse(readFileSync('books/sogu/7/manus-story.json', 'utf8'))
  assert.equal(original.length, 25)
  assert.notEqual(original[22], seventh.panels[22].beats.join('\n'))
  assert.equal(seventh.cards.length, 17)
  assert.equal(seventh.ending.questions.length, 3)
  assert.deepEqual(
    seventh.geography.locations.map((place) => place.verseNumber),
    [1, 8, 22, 24],
  )
  assert.deepEqual(journeyLegs(seventh), [])
})
test('Judges 7 keeps every quotation and distinguishes the dreamer, his companion and the battle cry', () => {
  checkDialogue(seventh, seventh.verses.lv.join(' '))
  assert.deepEqual(
    seventh.panels.filter((panel) => panel.speaker).map((panel) => [panel.verseNumber, panel.speaker]),
    [
      ...[2, 3, 4, 5, 7, 9, 10, 11].map((number) => [number, 'Kungs']),
      [13, 'Vīrs nometnē'],
      [14, 'Viņa biedrs'],
      [15, 'Gideons'],
      [17, 'Gideons'],
      [18, 'Gideons'],
      [20, 'Visas trīs grupas'],
      [24, 'Gideons'],
    ],
  )
})
test('Judges 7 links people and landmarks separately', () => {
  const { matches } = createDictionary([...seventh.cards, ...seventh.glossary])
  assert.deepEqual(
    matches('Puru, Orēba klints, Orēba, Zeēva, Efraima vīri, Efraima kalnos').map((term) => term.key),
    [10, 'oreba-klints', 'orebs', 'zeebs', 'efraima-viri', 'efraima-kalni'],
  )
})
test('Judges 8 follows Gideon through all 35 verses and is the last chapter', () => {
  assert.equal(published[published.indexOf(seventh) + 1], eighth)
  assert.equal(published.at(-1), eighth)
  assert.equal(eighth.panels.length, 35)
  assert.equal(new Set(eighth.panels.map(({ scene }) => eighth.renderScene(scene))).size, 35)
  assert(!existsSync('books/sogu/8/manus-story.json'))
  assert.equal(eighth.cards.length, 19)
  assert.deepEqual(
    eighth.geography.locations.map((place) => place.verseNumber),
    [4, 5, 8, 11, 18, 27, 31],
  )
  assert.deepEqual(
    journeyLegs(eighth).map((leg) => leg.label),
    ['Jardāna → Sukota', 'Sukota → Penuēla'],
  )
  assert(!readFileSync('dist/sogu/8/index.html', 'utf8').includes('sogu/9/'))
})
test('Judges 8 keeps every quotation, and the narrator calls God by one name', () => {
  checkDialogue(eighth, eighth.verses.lv.join(' '))
  assert.deepEqual(
    eighth.panels.filter((panel) => panel.speaker).map((panel) => [panel.verseNumber, panel.speaker]),
    [
      [1, 'Efraima vīri'],
      ...[2, 3, 5].map((number) => [number, 'Gideons']),
      [6, 'Sukotas vadoņi'],
      ...[7, 9, 15, 19, 20].map((number) => [number, 'Gideons']),
      [21, 'Zebahs un Calmunna'],
      [22, 'Israēla vīri'],
      ...[23, 24].map((number) => [number, 'Gideons']),
      [25, 'Israēla vīri'],
    ],
  )
  const narration = eighth.panels.flatMap(({ beats }) => beats.filter((line) => !line.startsWith('“')))
  for (const line of narration) assert.doesNotMatch(line, /Tas Kungs|[“”—–]/)
})
test('Judges 6 preserves dialogue across verse boundaries and separates the two speakers in verse 18', () => {
  checkDialogue(sixth, sixth.verses.lv.join(' ').replace('“Kungs ir miers”', ''))
  assert.equal(sixth.panels[17].speaker, undefined)
  assert.equal(sixth.panels[30].speaker, 'Joāšs')
})

test('Judges 6 distinguishes the sacred pole from the tribe of Asher', () => {
  const { matches } = createDictionary([...sixth.cards, ...sixth.glossary])
  const mentionsPole = (text) => matches(text).some((term) => term.key === 'asera')
  assert(mentionsPole(sixth.verses.lv[24]))
  assert(!mentionsPole(sixth.verses.lv[34]))
})

for (const chapter of illustratedChapters) {
  test(`${chapter.label} gives each scene a separate depth group without overriding its pose`, () => {
    for (const { scene } of chapter.panels) {
      const groups = chapter.renderScene(scene).match(/<g\b[^>]*\bdata-plane=[^>]*>/g)
      assert(groups?.length, scene)
      for (const group of groups) assert.match(group, /^<g data-plane="(middle|near|front)">$/, scene)
    }
  })

  test(`${chapter.label} renders every illustration in the server preview`, async () => {
    for (const { verseNumber, scene } of chapter.panels) {
      const cover = await renderCover(chapter, { verseNumber, language: 'lv' })
      assert.equal(cover.subarray(1, 4).toString(), 'PNG', scene)
    }
  })
}
test('Judges 4 follows Judges 3 and preserves all 24 scenes and the original manuscript separately', () => {
  assert.equal(published[published.indexOf(next) + 1], fourth)
  assert.equal(fourth.title, 'Zibens un bite')
  assert.equal(fourth.panels.length, 24)
  assert.equal(new Set(fourth.panels.map(({ scene }) => fourth.renderScene(scene))).size, 24)
  const original = JSON.parse(readFileSync('books/sogu/4/manus-story.json', 'utf8'))
  assert.equal(original.length, 24)
  const bundle = readFileSync('dist/sogu/4/chapter.js', 'utf8')
  assert(!bundle.includes(original[0]))
  assert.doesNotMatch(bundle, /manuscdn|manus\.im|task_id|file_uid/)
})
test('Judges 4 keeps outdoor effects outside the tent', () => {
  const inside = fourth.panels.filter((panel) => panel.indoor)
  assert.deepEqual(
    inside.map((panel) => panel.verseNumber),
    [18, 19, 20, 21, 22],
  )
  function hasRain(panel) {
    const airContext = createCanvas(80, 100).getContext('2d')
    airContext.scale(0.1, 0.1)
    animateAir({ panel, airContext, verseNumber: panel.verseNumber, weather: 'rain', cloudCover: 1 }, 1)
    return airContext.getImageData(0, 0, 80, 100).data.some(Boolean)
  }
  assert(!inside.some(hasRain))
  assert(hasRain(fourth.panels[16]))
})
test('Judges 4 includes the practical discussion after the recap', () => {
  const { questions } = fourth.ending
  assert.equal(questions.length, 10)
  assert.match(questions[7].lesson, /Uzticies Dievam, sper pirmo soli/)
  assert.match(questions[8].question, /nodarījis pāri/)
  assert.match(questions[9].question, /klasesbiedram/)
})
test('Judges 4 preserves the words and speakers of the dialogue across verse boundaries', () => {
  const speakers = {
    6: 'Debora',
    7: 'Debora',
    8: 'Bārāks',
    9: 'Debora',
    14: 'Debora',
    18: 'Jaēla',
    19: 'Sīsra',
    20: 'Sīsra',
    22: 'Jaēla',
  }
  const quotations = []
  for (const { verseNumber, beats, speaker } of fourth.panels) {
    assert.equal(speaker, speakers[verseNumber])
    const speech = beats.filter((line) => /^“[^”]+”$/.test(line))
    assert.equal(speech.length, speaker ? 1 : 0, 'Soģu 4:' + verseNumber)
    if (speaker) quotations.push(speech[0].slice(1, -1))
  }
  const combined = quotations.slice(0, 2).join(' ')
  const verses = fourth.verses.lv.join(' ')
  assert.deepEqual(
    [combined, ...quotations.slice(2)],
    Array.from(verses.matchAll(/“([^”]+)”/g), (match) => match[1]),
  )
})

test('Judges 4 traces the journey from the palm to the pursuit without repeating a leg', () => {
  const legs = journeyLegs(fourth)
  assert.deepEqual(
    legs.map(({ verseNumber }) => verseNumber),
    [9, 12, 14, 16],
  )
  assert.deepEqual(
    [legs[0].from, ...legs.map((leg) => leg.to)],
    ['deboras-palma', 'kedesa', 'tabor', 'kisona', 'haroseta-gojima'],
  )
  for (const [index, leg] of legs.entries()) {
    if (index) assert.equal(leg.from, legs[index - 1].to)
  }
})
test('Judges 3 keeps the story in verse order and the stops in journey order', () => {
  assert.equal(next.title, 'Trīs glābēji')
  assert.equal(next.panels.length, 31)
  assert.equal(new Set(next.panels.map((panel) => panel.scene)).size, 31)
  assert.equal(new Set(next.panels.map((panel) => next.renderScene(panel.scene))).size, 31)
  assert.deepEqual(
    next.geography.locations.map((place) => place.verseNumber),
    [9, 13, 15, 19, 26, 28, 31],
  )
  const places = journeyPlaces(next.geography)
  assert.deepEqual(
    next.geography.routes.map((route) => route.verseNumber),
    [15, 19, 26, 28],
  )
  for (const route of next.geography.routes) assert.match(route.note, /Ēhūd/)
  assert.deepEqual(
    places.map(({ key, number }) => [key, number]),
    [
      ['benjamins', 1],
      ['jerihona', 2],
      ['gilgala', 3],
      ['seira', 4],
      ['brasli', 5],
      ['debira', null],
      ['piekraste', null],
    ],
  )
  assert.deepEqual(
    journeyPlaces({ locations: next.geography.locations }).map((place) => place.number),
    Array(7).fill(null),
  )
})
test('Only published neighbors appear in catalog order across books', () => {
  const chapters = [judges, next, other]
  const markup = renderLibrary('{{books}}', chapters)
  assert.equal(markup.match(/<section>/g).length, 2)
  assert.match(markup, /sogu\/2\/index.html[\s\S]*sogu\/3\/index.html[\s\S]*otra\/4\/index.html/)
  const links = navigationLinks(chapters, 1)
  assert.match(links, /sogu\/2\/index.html/)
  assert.match(links, /otra\/4\/index.html/)
  assert.doesNotMatch(navigationLinks(chapters, 0), /Iepriekšējā/)
  assert.doesNotMatch(navigationLinks(chapters, 2), /Nākamā/)
  const routes = createRoutes(chapters)
  assert.equal(resolveRoute(routes, new URL('otra/4/og.png', root), '/').chapter, other)
  assert.equal(resolveRoute(routes, new URL('sogu/3/', root), '/').chapter, next)
})
test('Chapter checks reject missing text, invalid sections, effects and incomplete cards', () => {
  function invalid(changes) {
    const input = { ...other, story: other.panels.map((panel) => panel.beats.join('\n')) }
    assert.throws(() => validateChapter({ ...input, ...changes }))
  }
  invalid({ story: ['Only one'] })
  invalid({ sections: [{ ...other.sections[0], firstVerse: 2 }] })
  invalid({ panels: [other.panels[0], { ...other.panels[1], lowSunX: 900 }] })
  invalid({ panels: [other.panels[0], { ...other.panels[1], indoor: 'false' }] })
  invalid({ cards: [{ ...judges.cards[0], aliases: undefined }] })
  invalid({ glossary: [{ ...next.glossary[0], caseSensitive: 'true' }] })
  invalid({ glossary: [{ ...next.glossary[0], aliases: ['Kungs'] }] })
  invalid({ glossary: [{ ...next.glossary[0], caseSensitive: false, aliases: ['kungs'] }] })
  invalid({ cards: [{ ...judges.cards[0], verseNumber: 3 }] })
})
