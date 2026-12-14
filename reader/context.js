import { readClock } from './clock.js'

export const chapter = globalThis.ComicChapter
export const selectElement = (selector) => document.querySelector(selector)
export const reader = selectElement('#reader')
export const gear = selectElement('#gear')
export const menu = selectElement('#gear-menu')
export const state = {
  autoSeason: true,
  autoWeather: true,
  weather: 'story',
  live: true,
  ...readClock(),
  language: 'lv',
  currentVerse: 1,
  paused: matchMedia('(prefers-reduced-motion: reduce)').matches,
}
export const findCard = (verseNumber) => chapter.cards.find((card) => card.verseNumber === verseNumber)
export const verseReference = (verseNumber) => chapter.label + ':' + verseNumber
export let stages
export function connectStages(controller) {
  stages = controller
}
