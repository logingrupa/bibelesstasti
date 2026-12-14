import { loadChapter, readCatalog } from '../build/load-chapter.js'
import notes from './notes.json' with { type: 'json' }

function charactersFor(verseNumber) {
  return notes.characters.filter((person) => person.verses.includes(verseNumber)).map((person) => person.key)
}

function describeCharacters(chapter) {
  return notes.characters.map(({ key, cardVerse, glossaryKey, appearance }) => {
    const entry = cardVerse
      ? chapter.cards.find((card) => card.verseNumber === cardVerse)
      : chapter.glossary.find((word) => word.key === glossaryKey)
    return { key, name: entry.name, role: entry.about, appearance }
  })
}

function describeVerse(panel, opening) {
  const { verseNumber, title, beats, description, hour, weather, mapKey } = panel
  const locations = mapKey ? [mapKey] : []
  locations.push(...(notes.otherLocations[verseNumber] ?? []))
  return {
    number: verseNumber,
    title,
    story: verseNumber === 1 ? opening : beats,
    characters: charactersFor(verseNumber),
    locations,
    illustration: { action: description, mood: notes.moods[verseNumber - 1], hour, weather },
  }
}

function describeLocation({ key, name, verseNumber, modernName, latitude, longitude, certainty, note }) {
  return {
    key,
    name,
    verseNumber,
    modernName,
    latitude,
    longitude,
    certainty,
    note,
    sourceKeys: notes.locationSources[key],
  }
}

export async function createExample() {
  const chapter = await loadChapter(readCatalog().find((entry) => entry.path === 'sogu/2/'))
  const { slug, name, number, title, epigraph, panels, sections, geography, ending, glossary } = chapter
  const [introduction, ...rest] = panels[0].beats
  const historicalContext = rest.slice(0, 3)
  const opening = rest.slice(3)
  return {
    metadata: {
      book: slug,
      bookName: name,
      chapter: number,
      verseCount: panels.length,
      language: 'lv',
      readerAge: 9,
    },
    title,
    epigraph,
    introduction,
    historicalContext,
    sections: sections.map(({ firstVerse, title, introduction }) => ({ firstVerse, title, introduction })),
    verses: panels.map((panel) => describeVerse(panel, opening)),
    characters: describeCharacters(chapter),
    geography: {
      locations: geography.locations.map(describeLocation),
      routes: geography.routes.map(({ verseNumber, from, to }) => {
        const { traveller, certainty, note, sourceKeys } = notes.routeNotes[[verseNumber, from, to].join(':')]
        return { verseNumber, traveller, from, to, certainty, note, sourceKeys }
      }),
    },
    glossary,
    cards: chapter.cards.map(({ verseNumber, name, type, about, fact, aliases }) => ({
      verseNumber,
      name,
      type,
      about,
      fact,
      aliases,
    })),
    ending: { title: ending.title, steps: ending.steps },
    lessons: notes.lessons,
    questions: ending.questions,
    translationNotes: notes.translationNotes,
    parentNotes: notes.parentNotes,
    continuation: notes.continuation,
    sources: notes.sources,
  }
}
