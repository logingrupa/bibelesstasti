import { cameraView, skyLight } from './camera.js'
import { mat4 } from 'wgpu-matrix'
import { precompile, rawDevice } from '@dylanebert/shallot/runtime'
import { skyColors } from '../engine/lighting.js'
import { shader } from './shader.js'
import { batch } from './geometry.js'
import { landscape } from './land.js'
import { actor } from './actors.js'
import { props } from './props.js'

function setup(world, format) {
  const { device } = world.gpu
  const { steps, colors, indices } = import.meta.env.PALETTE
  const table = Uint32Array.from(atob(indices), (character) => colors[character.charCodeAt(0)])
  const palette = device.createBuffer({
    size: table.byteLength,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  })
  device.queue.writeBuffer(palette, 0, table)
  const module = device.createShaderModule({ code: shader.replace('STEPS', steps) })
  const bindings = device.createBindGroupLayout({
    entries: [
      {
        binding: 0,
        visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
        buffer: { type: 'uniform' },
      },
      { binding: 1, visibility: GPUShaderStage.FRAGMENT, buffer: { type: 'read-only-storage' } },
    ],
  })
  const layout = device.createPipelineLayout({ bindGroupLayouts: [bindings] })
  const buffer = device.createBuffer({ size: 352, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  const group = device.createBindGroup({
    layout: bindings,
    entries: [
      { binding: 0, resource: { buffer } },
      { binding: 1, resource: { buffer: palette } },
    ],
  })
  function pipeline(vertex, fragment, blend) {
    const background = vertex === 'background'
    const attributes = [
      { shaderLocation: 0, offset: 0, format: 'float32x3' },
      { shaderLocation: 1, offset: 12, format: 'uint32' },
    ]
    return device.createRenderPipeline({
      layout,
      vertex: {
        module,
        entryPoint: vertex,
        buffers: vertex === 'vertex' ? [{ arrayStride: 16, attributes }] : [],
      },
      fragment: { module, entryPoint: fragment, targets: [{ format, blend }] },
      depthStencil: {
        format: 'depth24plus',
        depthWriteEnabled: !background && !blend,
        depthCompare: background ? 'always' : 'less',
      },
    })
  }
  const sky = pipeline('background', 'sky'),
    objects = pipeline('vertex', 'shade')
  const drops = pipeline('rain', 'mist', {
    color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha' },
    alpha: { srcFactor: 'zero', dstFactor: 'one' },
  })
  precompile(world, 'world', () => [sky, objects, drops])
  return { sky, objects, drops, buffer, group }
}
function colorValues(hex) {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
}
function uniforms({ panel, hour, elapsed, progress }, canvas, mesh, camera) {
  const values = new Float32Array(88)
  values.set(camera.matrix)
  values.set(mat4.inverse(camera.matrix), 72)
  const { palette, darkness, cloudCover } = skyColors(hour, 'summer', panel.weather)
  values.set(colorValues(palette[1]), 16)
  values[19] = panel.cast.some((person) => person.role === 'angel') ? 1 : 0
  values.set(colorValues(palette[3]), 20)
  values[23] = canvas.height
  values.set(skyLight(hour), 24)
  values.set(mesh.light, 28)
  values.set([(1 - darkness) * (1 - cloudCover * 0.4), camera.aspect, cloudCover, mesh.rain], 32)
  values.set(mesh.blockers.flat(), 36)
  values.set([elapsed, progress, camera.focal, 0], 68)
  return values
}
function vertexStream(device) {
  let buffer, count
  return {
    write(mesh) {
      const data = mesh.vertices
      count = data.length / 4
      if (!count) return
      if (!buffer || data.byteLength > buffer.size) {
        buffer?.destroy()
        buffer = device.createBuffer({
          size: 2 ** Math.ceil(Math.log2(data.byteLength)),
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        })
      }
      device.queue.writeBuffer(buffer, 0, data)
    },
    draw(pass) {
      if (count) {
        pass.setVertexBuffer(0, buffer)
        pass.draw(count)
      }
    },
  }
}
function resize(canvas, device, depth) {
  const width = canvas.clientWidth,
    height = canvas.clientHeight
  const limit = Math.min(device.limits.maxTextureDimension2D, width <= 640 ? 720 : 1152)
  const scale = Math.min(devicePixelRatio, limit / width, limit / height)
  const wide = Math.max(1, Math.floor(width * scale)),
    high = Math.max(1, Math.floor(height * scale))
  if (depth && canvas.width === wide && canvas.height === high) return depth
  depth?.destroy()
  canvas.width = wide
  canvas.height = high
  return device.createTexture({
    size: [wide, high],
    format: 'depth24plus',
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
  })
}
function snapshots(state) {
  const make = () => ({ matrix: new Float32Array(16) })
  let pending = make(),
    published = make()
  function commit() {
    const old = published
    published = pending
    pending = old
    state.snapshot = published
    state.submitted++
  }
  function record(world, camera, targets) {
    pending.matrix.set(camera.matrix)
    pending.focal = camera.focal
    pending.aspect = camera.aspect
    pending.panel = state.panel
    pending.targets = targets
    world.onFrameSubmit(commit)
  }
  return record
}
export function renderer(world, context, chapter, state) {
  const { device } = world.gpu
  const format = navigator.gpu.getPreferredCanvasFormat()
  const configure = () => context.configure({ device: rawDevice(device), format, alphaMode: 'opaque' })
  configure()
  const { sky, objects, drops, buffer, group } = setup(world, format)
  const stage = vertexStream(device),
    figures = vertexStream(device)
  const mesh = batch()
  let previous, depth, lastProgress, lastGlance, targets, crossing
  const record = snapshots(state)
  const canvas = context.canvas
  function draw() {
    const { panel, progress } = state
    depth = resize(canvas, device, depth)
    if (previous !== panel) {
      const land = batch()
      crossing = landscape(land, chapter, panel)
      stage.write(land)
      previous = panel
      lastProgress = undefined
    }
    if (lastProgress !== progress || lastGlance !== state.glance) {
      mesh.reset()
      props(mesh, panel, progress)
      panel.cast.forEach((person, index) =>
        actor(mesh, person, progress, { index, glance: state.glance, height: crossing?.height }),
      )
      targets = mesh.targets.slice()
      lastGlance = state.glance
      figures.write(mesh)
      lastProgress = progress
    }
    mesh.rain = panel.weather === 'storm' ? 1 : panel.weather === 'rain' ? 0.72 : 0
    const camera = cameraView(panel, state.look, canvas.width / canvas.height, crossing?.minimumEye, state)
    device.queue.writeBuffer(buffer, 0, uniforms(state, canvas, mesh, camera))
    const pass = world.frameEncoder().beginRenderPass({
      colorAttachments: [
        {
          view: context.getCurrentTexture().createView(),
          loadOp: 'clear',
          storeOp: 'store',
          clearValue: [0, 0, 0, 1],
        },
      ],
      depthStencilAttachment: {
        view: depth.createView(),
        depthLoadOp: 'clear',
        depthClearValue: 1,
        depthStoreOp: 'discard',
      },
    })
    pass.setBindGroup(0, group)
    pass.setPipeline(sky)
    pass.draw(3)
    pass.setPipeline(objects)
    stage.draw(pass)
    figures.draw(pass)
    if (mesh.rain) {
      pass.setPipeline(drops)
      pass.draw(48 * 48 * 3)
    }
    pass.end()
    record(world, camera, targets)
  }
  return { draw, configure }
}
