import { createApp } from '@dylanebert/shallot/app'
import { rawDevice, deviceLost, observeDevice } from '@dylanebert/shallot/runtime'
import { renderer } from './renderer.js'

function storyPlugin(prepareGpu, warm, update) {
  return {
    name: 'Story',
    gpu: {},
    prepareGpu,
    warm,
    systems: [{ name: 'Illustration', group: 'draw', update }],
  }
}
export async function openWorld(canvas, chapter, state, fail) {
  const context = canvas.getContext('webgpu')
  if (!context || !navigator.gpu) throw Error('WebGPU')
  let device
  let failure
  let app
  let scene
  let closed = false
  let waiting = false
  function close() {
    closed = true
    context.unconfigure()
    app?.dispose()
    app = undefined
    device?.destroy()
    device = undefined
  }
  function prepareGpu(world, gpu) {
    device = rawDevice(gpu.device)
    if (closed) {
      close()
      throw Error('Page closed')
    }
    failure = observeDevice(device)
    failure.error.then((error) => {
      if (!closed) fail(error)
    })
  }
  const plugin = storyPlugin(
    prepareGpu,
    (world) => {
      scene = renderer(world, context, chapter, state)
    },
    () => scene.draw(),
  )
  const active = () => !closed && app && !app.world.disposed && !failure.stopped && !deviceLost(device)
  function draw() {
    if (waiting || !active() || document.hidden || !canvas.clientWidth || !canvas.clientHeight) return
    const { world } = app
    if (world.gpu.pending() >= 3) {
      waiting = true
      return device.queue
        .onSubmittedWorkDone()
        .then(() => {
          waiting = false
          draw()
        })
        .catch(fail)
    }
    try {
      world.step(0)
    } catch (error) {
      fail(error)
    }
  }
  trackPage(close, () => {
    if (active()) {
      scene.configure()
      draw()
    }
  })
  try {
    app = await createApp({ defaults: false, plugins: [plugin] })
    if (closed) throw Error('Page closed')
    return { draw, close, adapter: app.world.gpu.adapter }
  } catch (error) {
    close()
    throw error
  }
}
function trackPage(close, resume) {
  window.addEventListener('pagehide', (event) => {
    if (!event.persisted) close()
  })
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resume()
  })
}
