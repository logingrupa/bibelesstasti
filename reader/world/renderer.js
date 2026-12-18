import { decodePalette, createScene, resizeCanvas, uniformBytes } from './scene.js'
import { rainGrid } from './weather.js'
import { precompile, rawDevice } from '@dylanebert/shallot/runtime'
import { shader } from './shader.js'
function atlasGroup(device, layout, buffer, palette) {
  const sampler = device.createSampler({ magFilter: 'linear', minFilter: 'linear' })
  let texture,
    group,
    uploaded = false
  return function bind(people) {
    if (group && (uploaded || !people)) return group
    texture?.destroy()
    const size = people?.size ?? 1
    texture = device.createTexture({
      size: [size, size],
      format: 'rgba8unorm',
      usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING,
    })
    if (people) {
      device.queue.writeTexture({ texture }, people.pixels, { bytesPerRow: size * 4 }, [size, size])
      uploaded = true
    }
    group = device.createBindGroup({
      layout,
      entries: [
        { binding: 0, resource: { buffer } },
        { binding: 1, resource: { buffer: palette } },
        { binding: 2, resource: texture.createView() },
        { binding: 3, resource: sampler },
      ],
    })
    return group
  }
}
function setup(world, format) {
  const { device } = world.gpu
  const { steps, table } = decodePalette()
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
      { binding: 2, visibility: GPUShaderStage.FRAGMENT, texture: {} },
      { binding: 3, visibility: GPUShaderStage.FRAGMENT, sampler: {} },
    ],
  })
  const layout = device.createPipelineLayout({ bindGroupLayouts: [bindings] })
  const buffer = device.createBuffer({
    size: uniformBytes,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  })
  const group = atlasGroup(device, bindings, buffer, palette)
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
  const blend = {
    color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha' },
    alpha: { srcFactor: 'zero', dstFactor: 'one' },
  }
  const drops = pipeline('rain', 'mist', blend)
  const water = pipeline('vertex', 'shade', blend)
  precompile(world, 'world', () => [sky, objects, drops, water])
  return { sky, objects, drops, water, buffer, group }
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
  if (depth && depth.width === canvas.width && depth.height === canvas.height) return depth
  depth?.destroy()
  return device.createTexture({
    size: [canvas.width, canvas.height],
    format: 'depth24plus',
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
  })
}
export function renderer(world, context, chapter, state) {
  const { device } = world.gpu
  const format = navigator.gpu.getPreferredCanvasFormat()
  const configure = () => context.configure({ device: rawDevice(device), format, alphaMode: 'opaque' })
  configure()
  const { sky, objects, drops, water, buffer, group } = setup(world, format)
  const stage = vertexStream(device),
    figures = vertexStream(device)
  const walkers = vertexStream(device),
    river = vertexStream(device)
  const prepare = createScene(chapter, state, stage, figures, walkers, river)
  const canvas = context.canvas
  let depth
  function draw() {
    if (!resizeCanvas(canvas, device.limits.maxTextureDimension2D, 720, 1152)) return
    depth = resize(canvas, device, depth)
    const { values, rain, commit } = prepare(canvas.width, canvas.height)
    device.queue.writeBuffer(buffer, 0, values)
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
    pass.setBindGroup(0, group(state.people))
    pass.setPipeline(sky)
    pass.draw(3)
    pass.setPipeline(objects)
    stage.draw(pass)
    figures.draw(pass)
    if (state.panel.prop === 'crossing') {
      walkers.draw(pass)
      pass.setPipeline(water)
      river.draw(pass)
    }
    if (rain) {
      pass.setPipeline(drops)
      pass.draw(rainGrid * rainGrid * 3)
    }
    pass.end()
    world.onFrameSubmit(commit)
  }
  return { draw, configure }
}
