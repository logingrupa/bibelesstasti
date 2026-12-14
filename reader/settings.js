import { chapter, state, stages, selectElement, verseReference } from './context.js'
import { showPage } from './sheet.js'
import { escapeHtml } from '../shared/html.js'
import {
  canLocate,
  weatherRequest,
  weatherDue,
  weatherError,
  scheduleClock,
  updateLocalTime,
  chooseWeather,
  requestWeather,
} from './conditions.js'
const { panels } = chapter
const translations = { lv: 'Latviešu · manuskripts', kjv: 'English · KJV', web: 'English · WEB' }
function renderLanguageSelector() {
  return (
    '<select aria-label="Bībeles tulkojums" class="lang">' +
    Object.entries(translations)
      .map(
        ([optionName, title]) =>
          `<option value="${optionName}" ${state.language === optionName ? 'selected' : ''}>${title}</option>`,
      )
      .join('') +
    '</select>'
  )
}
function updateSettingsForm() {
  if (!selectElement('#clock')) return
  showHour()
  for (const [optionName, auto] of [
    ['season', state.autoSeason],
    ['weather', state.autoWeather],
  ]) {
    const select = selectElement('#' + optionName)
    const value = state[optionName]
    const label = auto
      ? 'Auto · ' + select.querySelector('[value="' + value + '"]').textContent
      : 'Automātiski'
    if (select.options[0].textContent !== label) select.options[0].textContent = label
    select.value = auto ? 'auto' : value
  }
  selectElement('#local-weather').hidden = !state.autoWeather
  const locate = selectElement('#locate')
  const available = canLocate()
  if (document.activeElement === locate && weatherRequest)
    selectElement('#weather').focus({ preventScroll: true })
  locate.disabled = !!weatherRequest
  locate.hidden = !available || (!!weatherDue && !weatherError)
  locate.textContent = weatherError ? 'Mēģināt vēlreiz' : 'Izmantot manu atrašanās vietu'
  let message = 'Lai redzētu vietējos laikapstākļus, atļauj noteikt atrašanās vietu.'
  if (!available) message = 'Šeit nevar noteikt atrašanās vietu. Laikapstākļi atbilst stāstam.'
  else if (weatherRequest) message = 'Ielādē vietējos laikapstākļus…'
  else if (weatherError) message = weatherError + ' Laikapstākļi atbilst stāstam.'
  else if (weatherDue) message = 'Komikss pārbauda vietējos laikapstākļus ik pēc 30 minūtēm.'
  if (selectElement('#weather-status').textContent !== message)
    selectElement('#weather-status').textContent = message
  selectElement('#weather-info').hidden = !available
}
function showHour() {
  selectElement('#live').checked = state.live
  const minutes = Math.round((state.hour ?? panels[state.currentVerse - 1].hour) * 60)
  selectElement('#clock').value = minutes
  selectElement('#hour').textContent =
    state.hour === null ? 'Pēc stāsta' : new Date(minutes * 60000).toISOString().slice(11, 16)
  selectElement('#live-label').textContent =
    state.zone === 'Europe/Riga' ? 'Sekot Rīgas laikam' : 'Sekot vietējam laikam'
}
export function showOptions() {
  showPage(
    'Ainas iestatījumi',
    `<small>${escapeHtml(verseReference(state.currentVerse))}</small>
 <label class="version translation">Pantu tulkojums ${renderLanguageSelector()}</label>
 <hr><label>Diennakts laiks <output id="hour"></output>
 <input id="clock" type="range" min="0" max="1439" step="1"></label>
 <label class="follow"><input id="live" type="checkbox"> <span id="live-label"></span></label>
 <label class="version">Gadalaiks <select id="season"><option value="auto">Auto</option><option value="spring">Pavasaris</option><option value="summer">Vasara</option><option value="fall">Rudens</option><option value="winter">Ziema</option></select></label>
 <label class="version">Laikapstākļi <select id="weather"><option value="auto">Auto</option><option value="story">Pēc stāsta</option><option value="sun">Skaidrs</option><option value="cloud">Mākoņains</option><option value="mist">Migla</option><option value="rain">Lietus</option><option value="storm">Negaiss</option><option value="snow">Sniegs</option></select></label>
 <div id="local-weather">
 <p id="weather-status" role="status"></p>
 <p id="weather-info"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> saņems tavas aptuvenās koordinātas. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
 <button id="locate"></button></div>
 <button id="reset">Pēc stāsta</button>`,
  )
  updateSettingsForm()
  let scheduledFrame
  selectElement('#live').onchange = (event) => {
    state.live = event.target.checked
    updateLocalTime()
  }
  selectElement('#clock').oninput = (event) => {
    state.live = false
    state.hour = Number(event.target.value) / 60
    scheduleClock()
    showHour()
    cancelAnimationFrame(scheduledFrame)
    scheduledFrame = requestAnimationFrame(stages.update)
  }
  selectElement('#season').onchange = (event) => {
    state.autoSeason = event.target.value === 'auto'
    if (!state.autoSeason) state.season = event.target.value
    updateLocalTime({ redraw: true })
  }
  selectElement('#weather').onchange = (event) => chooseWeather(event.target.value)
  selectElement('#locate').onclick = requestWeather
  selectElement('#reset').onclick = () => {
    Object.assign(state, { season: 'summer', autoSeason: false, hour: null, live: false })
    chooseWeather('story')
  }
}
document.addEventListener('conditionschange', updateSettingsForm)
