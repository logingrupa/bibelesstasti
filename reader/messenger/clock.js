import { duration, voiceStart } from './motion.js'
function narration(voice, change, unavailable) {
  let context,
    source,
    clip,
    gain,
    muted = false
  function stop() {
    source?.stop()
    source?.disconnect()
    source = null
  }
  function fail() {
    stop()
    clip = null
    if (context) context.onstatechange = null
    change(null)
    unavailable()
  }
  function activate() {
    if (clip === null) return
    if (context) {
      if (context.state === 'suspended' || context.state === 'interrupted') context.resume().catch(fail)
      return
    }
    try {
      context = new AudioContext()
      gain = context.createGain()
      gain.gain.value = muted ? 0 : 1
      gain.connect(context.destination)
      const bytes = Uint8Array.from(atob(voice), (letter) => letter.charCodeAt(0))
      Promise.all([context.resume(), context.decodeAudioData(bytes.buffer)])
        .then(([, buffer]) => {
          clip = buffer
          context.onstatechange = () => change(context.state === 'running' ? context : null)
          context.onstatechange()
        })
        .catch(fail)
    } catch {
      fail()
    }
  }
  function schedule(position) {
    stop()
    if (!clip || context.state !== 'running') return
    const elapsed = position - voiceStart
    if (elapsed >= clip.duration) return
    source = context.createBufferSource()
    source.buffer = clip
    source.connect(gain)
    source.start(context.currentTime + Math.max(0, -elapsed), Math.max(0, elapsed))
  }
  function toggle() {
    muted = !muted
    if (gain) gain.gain.value = muted ? 0 : 1
    return muted
  }
  return { activate, schedule, stop, toggle, fail }
}
export function clock(voice, unavailable) {
  let context,
    start = 0,
    position = 0,
    playing = false,
    lastWall = 0,
    lastAudio = 0
  const sound = narration(voice, change, unavailable)
  function now() {
    return context ? context.currentTime : performance.now() / 1000
  }
  function change(next) {
    const current = read()
    context = next
    seek(current)
  }
  function read() {
    if (!playing) return position
    return Math.min(duration, Math.max(0, now() - start))
  }
  function tick() {
    if (context && playing) {
      const wall = performance.now()
      if (context.currentTime !== lastAudio) {
        lastAudio = context.currentTime
        lastWall = wall
      }
      if (wall - lastWall > 500) sound.fail()
    }
    return read()
  }
  function seek(seconds) {
    position = seconds
    start = now() - position
    lastWall = performance.now()
    if (playing) sound.schedule(position)
  }
  function play() {
    sound.activate()
    playing = true
    seek(position === duration ? 0 : position)
  }
  function pause() {
    position = read()
    playing = false
    sound.stop()
  }
  return {
    read,
    tick,
    seek,
    play,
    pause,
    toggle: sound.toggle,
    get playing() {
      return playing
    },
  }
}
