import { createScene, decodePalette, resizeCanvas, uniformBytes } from './scene.js'
import { shaders } from './glsl.js'
import { rainGrid } from './weather.js'

export function palettePixels({ steps, table }) {
  const pixels = new Uint8Array(table.length * 4)
  table.forEach((color, index) => {
    pixels[index * 4] = color >>> 16
    pixels[index * 4 + 1] = color >>> 8
    pixels[index * 4 + 2] = color
    pixels[index * 4 + 3] = 255
  })
  return { steps, pixels }
}
function check(context) {
  const code = context.getError()
  if (code !== context.NO_ERROR || context.isContextLost()) throw Error('WebGL 2 error ' + code)
}
function resources(context) {
  const releases = []
  function own(resource, remove) {
    if (!resource) throw Error('WebGL 2 allocation failed')
    releases.push(() => remove.call(context, resource))
    return resource
  }
  function dispose() {
    context.useProgram(null)
    while (releases.length) releases.pop()()
  }
  return { own, dispose }
}
function program(context, own, [vertex, fragment]) {
  const result = own(context.createProgram(), context.deleteProgram)
  function attach(type, source) {
    const shader = context.createShader(type)
    if (!shader) throw Error('WebGL 2 shader allocation failed')
    try {
      context.shaderSource(shader, source)
      context.compileShader(shader)
      if (!context.getShaderParameter(shader, context.COMPILE_STATUS))
        throw Error(context.getShaderInfoLog(shader))
      context.attachShader(result, shader)
    } finally {
      context.deleteShader(shader)
    }
  }
  attach(context.VERTEX_SHADER, vertex)
  attach(context.FRAGMENT_SHADER, fragment)
  context.linkProgram(result)
  if (!context.getProgramParameter(result, context.LINK_STATUS))
    throw Error(context.getProgramInfoLog(result))
  const block = context.getUniformBlockIndex(result, 'Scene')
  if (block === context.INVALID_INDEX) throw Error('WebGL 2 Scene block missing')
  context.uniformBlockBinding(result, block, 0)
  return result
}
function bindScene(context, own, { steps, pixels }) {
  const buffer = own(context.createBuffer(), context.deleteBuffer)
  context.bindBuffer(context.UNIFORM_BUFFER, buffer)
  context.bufferData(context.UNIFORM_BUFFER, uniformBytes, context.DYNAMIC_DRAW)
  context.bindBufferBase(context.UNIFORM_BUFFER, 0, buffer)
  context.activeTexture(context.TEXTURE0)
  const target = context.TEXTURE_3D
  context.bindTexture(target, own(context.createTexture(), context.deleteTexture))
  for (const filter of [context.TEXTURE_MIN_FILTER, context.TEXTURE_MAG_FILTER])
    context.texParameteri(target, filter, context.NEAREST)
  for (const wrap of [context.TEXTURE_WRAP_S, context.TEXTURE_WRAP_T, context.TEXTURE_WRAP_R])
    context.texParameteri(target, wrap, context.CLAMP_TO_EDGE)
  context.texImage3D(
    target,
    0,
    context.RGBA8,
    steps,
    steps,
    steps,
    0,
    context.RGBA,
    context.UNSIGNED_BYTE,
    pixels,
  )
}
function bindAtlas(context, own, objects) {
  const location = context.getUniformLocation(objects, 'atlas')
  if (location === null) throw Error('Missing atlas sampler')
  context.useProgram(objects)
  context.uniform1i(location, 1)
  const target = context.TEXTURE_2D
  context.activeTexture(context.TEXTURE1)
  context.bindTexture(target, own(context.createTexture(), context.deleteTexture))
  for (const filter of [context.TEXTURE_MIN_FILTER, context.TEXTURE_MAG_FILTER])
    context.texParameteri(target, filter, context.LINEAR)
  for (const wrap of [context.TEXTURE_WRAP_S, context.TEXTURE_WRAP_T])
    context.texParameteri(target, wrap, context.CLAMP_TO_EDGE)
  function upload(size, pixels) {
    check(context)
    context.texImage2D(target, 0, context.RGBA8, size, size, 0, context.RGBA, context.UNSIGNED_BYTE, pixels)
    check(context)
  }
  upload(1, null)
  let uploaded = false
  return (people) => {
    if (uploaded || !people) return
    upload(people.size, people.pixels)
    uploaded = true
  }
}
function vertexStream(context, own, usage) {
  const array = own(context.createVertexArray(), context.deleteVertexArray)
  const buffer = own(context.createBuffer(), context.deleteBuffer)
  const target = context.ARRAY_BUFFER
  context.bindVertexArray(array)
  context.bindBuffer(target, buffer)
  context.enableVertexAttribArray(0)
  context.vertexAttribPointer(0, 3, context.FLOAT, false, 16, 0)
  context.enableVertexAttribArray(1)
  context.vertexAttribIPointer(1, 1, context.UNSIGNED_INT, 16, 12)
  context.bindVertexArray(null)
  let capacity = 0,
    count = 0
  function write({ vertices }) {
    count = 0
    if (!vertices.length) return
    context.bindBuffer(target, buffer)
    if (vertices.byteLength > capacity) {
      check(context)
      const size = 2 ** Math.ceil(Math.log2(vertices.byteLength))
      context.bufferData(target, size, usage)
      check(context)
      capacity = size
    }
    context.bufferSubData(target, 0, vertices)
    count = vertices.length / 4
  }
  function draw() {
    if (!count) return
    context.bindVertexArray(array)
    context.drawArrays(context.TRIANGLES, 0, count)
  }
  return { write, draw }
}
function sizeLimit(context) {
  const viewport = context.getParameter(context.MAX_VIEWPORT_DIMS)
  const limits = [
    context.getParameter(context.MAX_RENDERBUFFER_SIZE),
    context.getParameter(context.MAX_TEXTURE_SIZE),
    viewport?.[0],
    viewport?.[1],
  ]
  if (!limits.every((value) => Number.isFinite(value) && value > 0)) throw Error('Invalid WebGL 2 dimensions')
  return Math.min(...limits)
}
function setup(context, chapter, state, palette) {
  const { own, dispose } = resources(context)
  try {
    const maximum = sizeLimit(context)
    const sources = shaders(palette.steps)
    const sky = program(context, own, sources.sky)
    const objects = program(context, own, sources.objects)
    const rain = program(context, own, sources.rain)
    bindScene(context, own, palette)
    const upload = bindAtlas(context, own, objects)
    const stage = vertexStream(context, own, context.STATIC_DRAW)
    const figures = vertexStream(context, own, context.DYNAMIC_DRAW)
    const walkers = vertexStream(context, own, context.STATIC_DRAW),
      river = vertexStream(context, own, context.STATIC_DRAW)
    const prepare = createScene(chapter, state, stage, figures, walkers, river)
    context.blendFuncSeparate(context.SRC_ALPHA, context.ONE_MINUS_SRC_ALPHA, context.ZERO, context.ONE)
    check(context)
    function draw() {
      if (!resizeCanvas(context.canvas, maximum, 540, 960)) return
      const width = context.drawingBufferWidth,
        height = context.drawingBufferHeight
      if (width <= 0 || height <= 0) return
      upload(state.people)
      const frame = prepare(width, height)
      context.viewport(0, 0, width, height)
      context.bufferSubData(context.UNIFORM_BUFFER, 0, frame.values)
      context.depthMask(true)
      context.clear(context.DEPTH_BUFFER_BIT)
      context.disable(context.DEPTH_TEST)
      context.useProgram(sky)
      context.drawArrays(context.TRIANGLES, 0, 3)
      context.enable(context.DEPTH_TEST)
      context.useProgram(objects)
      stage.draw()
      figures.draw()
      if (state.panel.prop === 'crossing') {
        walkers.draw()
        context.depthMask(false)
        context.enable(context.BLEND)
        river.draw()
        context.disable(context.BLEND)
        context.depthMask(true)
      }
      context.bindVertexArray(null)
      if (frame.rain) {
        context.depthMask(false)
        context.enable(context.BLEND)
        context.useProgram(rain)
        context.drawArrays(context.TRIANGLES, 0, rainGrid * rainGrid * 3)
        context.disable(context.BLEND)
      }
      if (!context.isContextLost()) frame.commit()
    }
    return { draw, dispose }
  } catch (error) {
    dispose()
    throw error
  }
}
export function openWebGL(context, chapter, state, { fail, availability }) {
  const canvas = context.canvas
  const palette = palettePixels(decodePalette())
  let scene
  let closed = false
  function available() {
    return !closed && !!scene && !context.isContextLost()
  }
  function lost(event) {
    event.preventDefault()
    scene = undefined
    availability(false)
  }
  function initialize() {
    try {
      scene = setup(context, chapter, state, palette)
    } catch (error) {
      if (!context.isContextLost()) throw error
    }
  }
  function restored() {
    try {
      initialize()
      if (available()) availability(true)
    } catch (error) {
      fail(error)
    }
  }
  function close() {
    if (closed) return
    closed = true
    canvas.removeEventListener('webglcontextlost', lost)
    canvas.removeEventListener('webglcontextrestored', restored)
    scene?.dispose()
    scene = undefined
  }
  function draw() {
    if (!available() || document.hidden) return
    try {
      scene.draw()
    } catch (error) {
      if (!context.isContextLost()) fail(error)
    }
  }
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', restored)
  try {
    initialize()
    return { draw, available, close, adapter: null, renderer: 'webgl2' }
  } catch (error) {
    close()
    throw error
  }
}
