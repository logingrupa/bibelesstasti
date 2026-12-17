import { mat4, vec3 } from 'wgpu-matrix'
import { easeBetween } from '../world/timing.js'
export function shot(time, aspect, look, reduced, frames) {
  const [pan, tilt] = look
  let focus = [-0.035, -0.08, 1.05]
  let span = Math.max(2.42, 3.77 / aspect)
  let yaw = 0.08,
    pitch = 0.07
  if (!reduced) {
    const start = easeBetween(time, 0, 1.45)
    yaw = 0.23 - 0.23 * start
    span *= 1.028 - 0.036 * start
    if (time >= 1.45 && time < 2.66) {
      focus = mat4.getTranslation(frames[2].palette.subarray(336, 352))
      focus[2] += 0.04
      span = Math.max(0.363, 0.34 / aspect)
      yaw = 0.21 + 0.15 * (time - 1.45)
      pitch = 0.16
    } else if (time >= 2.66 && time < 6.56) {
      const phase = easeBetween(time, 2.66, 6.56)
      focus = [0, -0.08, 1.712]
      span = Math.max(0.66 - 0.124 * phase, 0.49 / aspect)
      yaw = 0.19 - 0.34 * phase
      pitch = 0.01
    } else if (time >= 6.56 && time < 8.05) {
      focus = [1.171, -0.42, 0.978]
      span = Math.max(0.78, 0.56 / aspect)
      yaw = -0.61 + 0.23 * (time - 6.56)
      pitch = 0.11
    } else if (time >= 8.05) {
      const end = easeBetween(time, 8.05, 10)
      yaw = -0.17 + 0.12 * end
      span *= 0.95 + 0.08 * end
    }
  }
  yaw += pan
  pitch += tilt
  const distance = span * 2.35
  const eye = vec3.add(
    focus,
    vec3.mulScalar(
      [Math.sin(yaw) * Math.cos(pitch), -Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)],
      distance,
    ),
  )
  const view = mat4.lookAt(eye, focus, [0, 0, 1])
  return { eye, camera: mat4.multiply(mat4.perspective(2 * Math.atan(0.5 / 2.35), aspect, 0.035, 90), view) }
}
