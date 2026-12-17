import { createApp } from '@dylanebert/shallot/app'
import { rawDevice, deviceLost, observeDevice } from '@dylanebert/shallot/runtime'
import { openWebGL } from './webgl.js'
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
async function openGPU(context, chapter, state, { fail, signal, canDraw }) {
  const canvas = context.canvas
  let device
  let failure
  let app
  let scene
  let closed = false
  function close() {
    if (!closed) context.unconfigure()
    closed = true
    app?.dispose()
    app = undefined
    device?.destroy()
    device = undefined
  }
  function prepareGpu(world, gpu) {
    device = rawDevice(gpu.device)
    if (closed) {
      close()
      throw signal.reason
    }
    failure = observeDevice(device)
    failure.error.then((error) => {
      if (!closed && app) fail(error)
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
  const draw = drawWhenReady(canvas, () => (active() ? app.world : null), fail, canDraw)
  signal.addEventListener('abort', close)
  try {
    app = await createApp({ defaults: false, plugins: [plugin] })
    signal.throwIfAborted()
    if (!active()) throw failure.first ?? Error('WebGPU stopped during startup')
    return {
      draw,
      close,
      available: active,
      configure: scene.configure,
      adapter: app.world.gpu.adapter,
      renderer: 'webgpu',
    }
  } catch (error) {
    close()
    throw error
  } finally {
    signal.removeEventListener('abort', close)
  }
}

export async function openWorld(canvas, chapter, state, hooks) {
  const { signal, replaceCanvas } = hooks
  signal.throwIfAborted()
  let startupError
  try {
    const context = navigator.gpu && canvas.getContext('webgpu')
    if (context) return await openGPU(context, chapter, state, hooks)
  } catch (error) {
    signal.throwIfAborted()
    if (error?.name !== 'UnsupportedError') startupError = error
    canvas = replaceCanvas()
  }
  signal.throwIfAborted()
  const context = canvas.getContext('webgl2', { alpha: false, depth: true, stencil: false, antialias: false })
  if (!context)
    throw startupError ?? Object.assign(Error('WebGPU and WebGL 2 unavailable'), { kind: 'unsupported' })
  return openWebGL(context, chapter, state, hooks)
}
function drawWhenReady(canvas, current, fail, canDraw) {
  let waiting = false
  function draw() {
    const world = current()
    if (waiting || !world || !canDraw() || document.hidden || !canvas.clientWidth || !canvas.clientHeight)
      return
    try {
      if (world.gpu.pending() < 3) return world.step(0)
      waiting = true
      rawDevice(world.gpu.device)
        .queue.onSubmittedWorkDone()
        .then(() => {
          waiting = false
          draw()
        })
        .catch((error) => {
          waiting = false
          if (current()) fail(error)
        })
    } catch (error) {
      fail(error)
    }
  }
  return draw
}
