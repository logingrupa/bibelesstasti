function indexEntry({ terms, exact, ordinary }, entry) {
  const key = entry.verseNumber ?? entry.key
  const group = entry.caseSensitive ? exact : ordinary
  for (const form of [entry.name, ...entry.aliases]) {
    const lookup = entry.caseSensitive ? form : form.toLowerCase()
    if (terms.has(form) || group.has(lookup)) throw Error('Duplicate glossary form: ' + form)
    terms.set(form, key)
    group.set(lookup, key)
  }
}

export function indexTerms(entries) {
  const index = { terms: new Map(), exact: new Map(), ordinary: new Map() }
  for (const entry of entries) indexEntry(index, entry)
  return index
}

function escapePattern(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function compilePattern(forms, flags) {
  const words = [...forms.keys()].filter(Boolean).sort((first, second) => second.length - first.length)
  if (!words.length) return null
  const alternatives = words.map(escapePattern).join('|')
  return new RegExp('(?<![\\p{L}\\p{M}-])(?:' + alternatives + ')(?![\\p{L}\\p{M}-])', flags)
}

function nextMatch(pattern, text, offset) {
  if (!pattern) return null
  pattern.lastIndex = offset
  return pattern.exec(text)
}

function preferExact(exact, ordinary) {
  if (!exact || !ordinary) return Boolean(exact)
  if (exact.index !== ordinary.index) return exact.index < ordinary.index
  return exact[0].length >= ordinary[0].length
}

export function createDictionary(entries) {
  const { terms, exact, ordinary } = indexTerms(entries)
  const exactPattern = compilePattern(exact, 'gu')
  const ordinaryPattern = compilePattern(ordinary, 'giu')
  function matches(text) {
    const results = []
    let sensitive = nextMatch(exactPattern, text, 0)
    let insensitive = nextMatch(ordinaryPattern, text, 0)
    while (sensitive || insensitive) {
      const match = preferExact(sensitive, insensitive) ? sensitive : insensitive
      const word = match[0]
      const key = match === sensitive ? exact.get(word) : ordinary.get(word.toLowerCase())
      const end = match.index + word.length
      results.push({ word, key, index: match.index })
      if (sensitive?.index < end) sensitive = nextMatch(exactPattern, text, end)
      if (insensitive?.index < end) insensitive = nextMatch(ordinaryPattern, text, end)
    }
    return results
  }
  return { terms, matches }
}
