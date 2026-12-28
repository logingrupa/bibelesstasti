import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { shortHash } from '../build/assets.js'
import { readCatalog } from '../build/load-chapter.js'
import { validateEnding } from '../build/validate.js'
import { renderEnding } from '../reader/ending.js'

const read = (file) => JSON.parse(readFileSync(file, 'utf8'))
const { ending } = read('tests/fixtures/books/otra/4/chapter.json')
const [fact, life] = ending.questions
const legacyChapters = new Set(['sogu/2/', 'sogu/3/', 'sogu/4/', 'sogu/5/', 'sogu/6/'])

const reviewedQuestions = {
  'sogu/2/': '51bd955fcfb2e6e6',
  'sogu/3/': '0abda1de8a2e74e9',
  'sogu/4/': '187fbcae649e2c5a',
  'sogu/5/': 'b91abaad8242caac',
  'sogu/6/': 'ff6b0de38b574435',
  'sogu/7/': 'd05ccfc0c94f3374',
  'sogu/8/': 'd4ea0545636c3204',
}

for (const { path } of readCatalog()) {
  test(path + ' matches its reviewed questions', () => {
    const { ending } = read('books/' + path + 'chapter.json')
    const { questions } = ending
    if (!legacyChapters.has(path)) {
      assert(
        questions.every((item) => item.kind === 'reflection'),
        path + ' requires reflections',
      )
      validateEnding(ending)
    }
    const revision = shortHash(JSON.stringify(questions))
    assert.equal(revision, reviewedQuestions[path], path + ' Review questions before accepting ' + revision)
  })
}

test('Story facts have one answer and everyday questions have an example and a lesson', () => {
  const navigation = '<nav><a href="/">Sākums</a></nav>'
  const markup = renderEnding(ending, navigation)
  const [first, second] = markup.split('<details>').slice(1)
  assert.match(first, /<summary>Ko redzi\?<\/summary>/)
  assert.match(first, /<strong>Atbilde<\/strong> Sauli\./)
  assert.doesNotMatch(first, /Piemērs|Mācība/)
  assert.match(second, /<strong>Piemērs<\/strong>.*<strong>Mācība<\/strong>/s)
  assert.doesNotMatch(second, /Atbilde/)
  assert(markup.endsWith(navigation + '</section>'))
  assert.throws(() => renderEnding({ ...ending, questions: [{ kind: 'other' }] }), /kind/)
})

test('Every ending text field is escaped', () => {
  const text = '<tag>&'
  const questions = [
    { kind: 'fact', question: text, answer: text },
    { kind: 'life', question: text, example: text, lesson: text },
    { kind: 'reflection', question: text, lesson: text },
  ]
  const markup = renderEnding({ title: text, steps: [text], questions })
  assert.equal(markup.match(/&lt;tag&gt;&amp;/g).length, 9)
  assert.doesNotMatch(markup, /<tag>|undefined/)
})

test('The build rejects legacy, incomplete and mixed questions at the offending index', () => {
  for (const invalid of [
    null,
    [],
    {},
    { ...life, kind: 'unknown' },
    { question: life.question, example: life.example, lesson: life.lesson },
    { ...fact, answer: ' ' },
    { ...life, lesson: '(5:14-15, 18).' },
    { ...fact, lesson: life.lesson },
    { ...life, answer: fact.answer },
    { ...life, example: null },
    { ...life, extra: true },
  ]) {
    assert.throws(() => validateEnding({ ...ending, questions: [invalid] }), /ending.questions\[0\]/)
  }
})

test('Changing punctuation, case, spacing or references cannot disguise duplicate questions or lessons', () => {
  const duplicate = '  ' + life.example.toUpperCase().replaceAll(' ', '   ') + ' (5:14-15, 18)!'
  const another = { ...life, question: 'Ko darīsi rīt?' }
  for (const questions of [
    [{ ...life, lesson: duplicate }],
    [fact, { ...fact, question: 'KO  REDZI (5:1, 9)!' }],
    [life, { ...another, example: duplicate }],
    [life, { ...another, example: 'Atvēršu logu.', lesson: life.lesson + ' (5:1)' }],
  ]) {
    assert.throws(() => validateEnding({ ...ending, questions }), /text in ending.questions/)
  }
  validateEnding({ ...ending, questions: [fact, { ...fact, question: 'Ko viņš ieraudzīja?' }] })
})

test('A chapter has three to five distinct reflections without examples or quiz questions', () => {
  const items = [0, 1, 2, 3, 4, 5].map((index) => ({
    kind: 'reflection',
    question: 'Jautājums ' + index,
    lesson: 'Atziņa ' + index,
  }))
  const validate = (questions) => validateEnding({ ...ending, questions })
  validate(items.slice(0, 3))
  validate(items.slice(0, 5))
  assert.throws(() => validate(items.slice(0, 2)), /3 to 5/)
  assert.throws(() => validate(items), /3 to 5/)
  assert.throws(() => validate([fact, ...items.slice(0, 3)]), /Cannot mix/)
  assert.throws(() => validate([...items.slice(0, 3), life]), /Cannot mix/)
  assert.throws(() => validate([{ ...items[0], example: 'Extra' }]), /Unexpected field/)
  assert.throws(() => validate([{ ...items[0], lesson: '(6:36-40, 7:13-15)' }]), /Missing content/)
  assert.throws(() => validate([items[0], { ...items[1], lesson: 'Atziņa 0 (7:2)' }]), /Duplicate text/)
})

test('Judges 7 opens one insight per question without unrelated examples', () => {
  const { ending } = read('books/sogu/7/chapter.json')
  const markup = renderEnding(ending)
  const entries = markup.split('<details>').slice(1)
  assert.equal(entries.length, ending.questions.length)
  for (const entry of entries) {
    assert.equal(entry.match(/<strong>Atziņa<\/strong>/g).length, 1)
    assert.match(entry, /<summary>[^<]+\?<\/summary>/)
    assert.match(entry, /\([^)]*7:\d+/)
  }
  assert.doesNotMatch(markup, /Atbilde|Mācība|Piemērs|lidmašīn|diriģent|komandas biedram|undefined/i)
})

test('Every chapter loads the reader built for its question format', () => {
  const version = shortHash(readFileSync('dist/assets/reader.js'))
  for (const { path } of readCatalog()) {
    const page = readFileSync('dist/' + path + 'index.html', 'utf8')
    assert(page.includes('assets/reader.js?v=' + version + '"'), path)
    assert.doesNotMatch(page, /{{\w+}}/)
  }
})
