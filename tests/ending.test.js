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

const reviewedQuestions = {
  'sogu/2/': '51bd955fcfb2e6e6',
  'sogu/3/': '0abda1de8a2e74e9',
  'sogu/4/': '187fbcae649e2c5a',
  'sogu/5/': 'b91abaad8242caac',
  'sogu/6/': 'ff6b0de38b574435',
  'sogu/7/': 'fb4eb6ad7968a6b7',
}

for (const { path } of readCatalog()) {
  test(path + ' matches its reviewed questions', () => {
    const { questions } = read('books/' + path + 'chapter.json').ending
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
  ]
  const markup = renderEnding({ title: text, steps: [text], questions })
  assert.equal(markup.match(/&lt;tag&gt;&amp;/g).length, 7)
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

test('Judges 7 answers the camp, army and departure questions without labelling facts as lessons', () => {
  const { ending } = read('books/sogu/7/chapter.json')
  const firstThree = ending.questions.slice(0, 3)
  const markup = renderEnding({ ...ending, questions: firstThree })
  assert.equal(markup.match(/<strong>Atbilde<\/strong>/g).length, 3)
  assert.match(firstThree[0].answer, /Harodas avota.*Mores kalna/)
  assert.match(firstThree[1].answer, /nelepotos/)
  assert.match(firstThree[2].answer, /mājās/)
  assert.doesNotMatch(markup, /Mācība|Piemērs|undefined/)
})

test('Every chapter loads the reader built for its question format', () => {
  const version = shortHash(readFileSync('dist/assets/reader.js'))
  for (const { path } of readCatalog()) {
    const page = readFileSync('dist/' + path + 'index.html', 'utf8')
    assert(page.includes('assets/reader.js?v=' + version + '"'), path)
    assert.doesNotMatch(page, /{{\w+}}/)
  }
})
