import { chapter, state, stages } from './context.js'
import { readClock, setSouthernHemisphere } from './clock.js'
let clockTimer
function notifySettings() {
  document.dispatchEvent(new Event('conditionschange'))
}
export function scheduleClock() {
  clearTimeout(clockTimer)
  if (!document.hidden && (state.live || state.autoSeason || weatherDue)) {
    clockTimer = setTimeout(updateLocalTime, 60000 - (Date.now() % 60000))
  }
}
export function updateLocalTime({ redraw = false } = {}) {
  scheduleClock()
  if (document.hidden) return
  if (state.live || state.autoSeason) {
    const { hour, zone, season } = readClock()
    redraw ||= (state.live && hour !== state.hour) || (state.autoSeason && season !== state.season)
    state.zone = zone
    if (state.live) state.hour = hour
    if (state.autoSeason) state.season = season
  }
  if (redraw) stages.update()
  if (weatherDue && Date.now() >= weatherDue) requestWeather()
  notifySettings()
}

function weatherKind(code) {
  if (code === 0 || code === 1) return 'sun'
  if (code === 2 || code === 3) return 'cloud'
  if (code === 45 || code === 48) return 'mist'
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rain'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow'
  if ([95, 96, 97, 99].includes(code)) return 'storm'
}

const weatherKey = chapter.weatherKey ?? 'reader-weather',
  weatherInterval = 30 * 60000
export let weatherRequest,
  weatherDue = 0,
  weatherError = ''
export function canLocate() {
  const policy = document.permissionsPolicy ?? document.featurePolicy
  return isSecureContext && navigator.geolocation && (!policy || policy.allowsFeature('geolocation'))
}
export function chooseWeather(value) {
  weatherRequest?.abort()
  weatherRequest = null
  weatherDue = 0
  weatherError = ''
  try {
    localStorage.removeItem(weatherKey)
  } catch {
    weatherError = 'Iestatījumu neizdevās saglabāt.'
  }
  state.autoWeather = value === 'auto'
  state.weather = state.autoWeather ? 'story' : value
  updateLocalTime({ redraw: true })
}
export async function resumeWeather() {
  try {
    if (!canLocate() || localStorage.getItem(weatherKey) !== '1') return
    const permission = await navigator.permissions.query({ name: 'geolocation' })
    if (permission.state !== 'granted' || !state.autoWeather || localStorage.getItem(weatherKey) !== '1')
      return
    weatherDue = Date.now()
    updateLocalTime()
  } catch {
    return
  }
}
export async function requestWeather() {
  if (!state.autoWeather || weatherRequest || !canLocate()) return
  const request = new AbortController()
  weatherRequest = request
  const { signal } = request
  weatherError = ''
  notifySettings()
  let timeout
  try {
    const { coords: coordinates } = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000, maximumAge: 300000 })
    })
    if (request !== weatherRequest) return
    if (!Number.isFinite(coordinates.latitude) || !Number.isFinite(coordinates.longitude)) throw Error()
    setSouthernHemisphere(coordinates.latitude < 0)
    const latitude = coordinates.latitude.toFixed(1),
      longitude = coordinates.longitude.toFixed(1)
    timeout = setTimeout(() => request.abort(), 10000)
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code`,
      { signal, credentials: 'omit', referrerPolicy: 'no-referrer' },
    )
    if (!response.ok) throw Error()
    const kind = weatherKind((await response.json()).current?.weather_code)
    if (request !== weatherRequest) return
    if (!kind || signal.aborted) throw Error()
    state.weather = kind
    weatherDue = Date.now() + weatherInterval
    try {
      localStorage.setItem(weatherKey, '1')
    } catch {
      weatherError = 'Iestatījumu neizdevās saglabāt.'
    }
  } catch (error) {
    if (request !== weatherRequest) return
    weatherError =
      error.code === 1 ? 'Nav atļaujas noteikt atrašanās vietu.' : 'Laikapstākļus neizdevās ielādēt.'
    state.weather = 'story'
    weatherDue = weatherDue && error.code !== 1 ? Date.now() + weatherInterval : 0
  } finally {
    clearTimeout(timeout)
    if (request === weatherRequest) {
      weatherRequest = null
      updateLocalTime({ redraw: true })
    }
  }
}
