import { mat4 } from 'wgpu-matrix'
import { createPose, visemes } from './motion.js'
import { shot } from './camera.js'
import { vertex, fragment, skyVertex, skyFragment } from './shaders.js'
import { easeBetween } from '../world/timing.js'
function program(context, vertices, fragments) {
  const result = context.createProgram()
  for (const [type, code] of [
    [context.VERTEX_SHADER, vertices],
    [context.FRAGMENT_SHADER, fragments],
  ]) {
    const shader = context.createShader(type)
    context.shaderSource(shader, code)
    context.compileShader(shader)
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS))
      throw Error(context.getShaderInfoLog(shader))
    context.attachShader(result, shader)
    context.deleteShader(shader)
  }
  context.linkProgram(result)
  if (!context.getProgramParameter(result, context.LINK_STATUS))
    throw Error(context.getProgramInfoLog(result))
  const uniforms = {}
  for (let index = 0; index < context.getProgramParameter(result, context.ACTIVE_UNIFORMS); index++) {
    const name = context.getActiveUniform(result, index).name.replace('[0]', '')
    uniforms[name] = context.getUniformLocation(result, name)
  }
  return { result, uniforms }
}
function vertexArray(context, actor) {
  const array = context.createVertexArray()
  const buffers = []
  context.bindVertexArray(array)
  const bytes = actor.vertices * 16
  function upload(target, data) {
    const buffer = context.createBuffer()
    context.bindBuffer(target, buffer)
    context.bufferData(target, data, context.STATIC_DRAW)
    buffers.push(buffer)
  }
  upload(context.ARRAY_BUFFER, actor.data.subarray(0, bytes))
  const byte = context.UNSIGNED_BYTE
  const fields = [
    [3, context.SHORT, false, 0],
    [3, context.BYTE, true, 6],
    [3, byte, true, 9],
    [4, byte, false, 12],
  ]
  fields.forEach(([size, type, normalized, offset], slot) => {
    context.enableVertexAttribArray(slot)
    context.vertexAttribPointer(slot, size, type, normalized, 16, offset)
  })
  upload(context.ELEMENT_ARRAY_BUFFER, actor.data.subarray(bytes))
  context.bindVertexArray(null)
  return { array, buffers }
}
export function stage(context, actors, cues) {
  const sky = program(context, skyVertex, skyFragment)
  const cast = program(context, vertex, fragment)
  const meshes = actors.map((actor) => vertexArray(context, actor))
  const poses = actors.map(createPose)
  const lips = visemes(cues)
  const feet = actors.flatMap((actor) => actor.root.slice(12, 14))
  function draw(time, look, reduced) {
    const width = context.drawingBufferWidth,
      height = context.drawingBufferHeight
    context.viewport(0, 0, width, height)
    const frames = poses.map((pose) => pose(time, reduced))
    const { camera, eye } = shot(time, width / height, look, reduced, frames)
    const power = reduced ? 1 : 0.64 + 0.43 * easeBetween(time, 0.2, 1.3) + 0.09 * Math.sin(time * 3)
    function use(shader) {
      context.useProgram(shader.result)
      const uniforms = shader.uniforms
      context.uniform3fv(uniforms.halo, frames[0].center)
      context.uniform3fv(uniforms.eye, eye)
      context.uniform1f(uniforms.power, power)
      return uniforms
    }
    context.clear(context.DEPTH_BUFFER_BIT)
    context.disable(context.DEPTH_TEST)
    const backdrop = use(sky)
    context.uniform1f(backdrop.time, reduced ? 0 : time)
    context.uniformMatrix4fv(backdrop.inverseCamera, false, mat4.inverse(camera))
    context.uniform2fv(backdrop.feet, feet)
    context.drawArrays(context.TRIANGLES, 0, 3)
    context.enable(context.DEPTH_TEST)
    const model = use(cast)
    context.uniformMatrix4fv(model.camera, false, camera)
    frames.forEach(({ palette, expression }, index) => {
      context.bindVertexArray(meshes[index].array)
      context.uniformMatrix4fv(model.bones, false, palette)
      context.uniform4fv(model.motion, expression)
      context.uniform2fv(model.lips, index === 0 ? lips(time) : [0, 0])
      context.drawElements(context.TRIANGLES, actors[index].indices, context.UNSIGNED_SHORT, 0)
    })
    context.bindVertexArray(null)
  }
  function dispose() {
    context.useProgram(null)
    context.bindBuffer(context.ARRAY_BUFFER, null)
    for (const { array, buffers } of meshes) {
      context.deleteVertexArray(array)
      for (const buffer of buffers) context.deleteBuffer(buffer)
    }
    context.deleteProgram(cast.result)
    context.deleteProgram(sky.result)
  }
  return { draw, dispose }
}
