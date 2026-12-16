import { mat4, vec3 } from 'wgpu-matrix'
export function joint(parent, position, pitch = 0, yaw = 0, roll = 0) {
  const matrix = mat4.translate(parent, position)
  if (yaw) mat4.rotateY(matrix, yaw, matrix)
  if (pitch) mat4.rotateX(matrix, pitch, matrix)
  if (roll) mat4.rotateZ(matrix, roll, matrix)
  return matrix
}
function solid(quad, triangle) {
  function ring(frame, height, width, depth, sides) {
    return Array.from({ length: sides }, (unused, index) => {
      const angle = ((index + 0.5) * Math.PI * 2) / sides
      const extent = sides === 4 ? Math.SQRT1_2 : 0.5
      return vec3.transformMat4(
        [Math.cos(angle) * width * extent, height, Math.sin(angle) * depth * extent],
        frame,
      )
    })
  }
  function shape(frame, position, size, color, sides = 4, taper = 1) {
    const local = mat4.translate(frame, position)
    const [width, height, depth] = size
    const bottom = ring(local, -height / 2, width, depth, sides)
    const top = ring(local, height / 2, width * taper, depth * taper, sides)
    for (let index = 0; index < sides; index++) {
      const next = (index + 1) % sides
      quad(bottom[index], top[index], top[next], bottom[next], color)
      if (index > 0 && next) {
        triangle(top[0], top[next], top[index], color)
        triangle(bottom[0], bottom[index], bottom[next], color)
      }
    }
  }
  return shape
}
export const swayUnits = 126 / 5
export function batch() {
  let root

  let storage = new Float32Array(65536),
    length = 0
  let packed = new Uint32Array(storage.buffer)
  function append(point, color) {
    storage[length++] = point[0]
    storage[length++] = point[1]
    storage[length++] = point[2]
    const sway = root === undefined ? 0 : Math.min(126, Math.round(Math.max(0, point[1] - root) * swayUnits))
    packed[length++] = color | (sway << 24)
  }
  function triangle(first, second, third, color) {
    if (length + 12 > storage.length) {
      const larger = new Float32Array(storage.length * 2)
      const words = new Uint32Array(larger.buffer)
      words.set(packed)
      packed = words
      storage = larger
    }
    append(first, color)
    append(second, color)
    append(third, color)
  }
  function quad(first, second, third, fourth, color) {
    triangle(first, second, third, color)
    triangle(third, fourth, first, color)
  }
  const shape = solid(quad, triangle)
  const { contour, oval } = curves(quad)
  return {
    plant(height, draw) {
      root = height
      draw()
      root = undefined
    },
    get vertices() {
      return storage.subarray(0, length)
    },
    reset() {
      length = 0
      this.light.fill(0)
      this.blockers.length = 0
      this.targets.length = 0
    },
    shape,
    triangle,
    quad,
    contour,
    oval,
    light: [0, 0, 0, 0],
    blockers: [],
    targets: [],
  }
}
export const ground = mat4.identity()
export function shadow(mesh, frame, size) {
  mesh.shape(frame, [0, 0.012, 0], [size, 0.012, size * 0.52], 0x553841, 10)
}
export function randomPoint(random, spread) {
  return (random() - 0.5) * spread
}

function curves(quad) {
  function contour(frame, rows, color, sides = 12, folds = 0) {
    let previous
    for (const [height, width, depth, offset = 0] of rows) {
      const current = Array.from({ length: sides }, (unused, index) => {
        const angle = (index * 2 * Math.PI) / sides
        const radius = 1 + (index % 2 ? folds : -folds)
        return vec3.transformMat4(
          [Math.sin(angle) * width * radius, height, offset + Math.cos(angle) * depth * radius],
          frame,
        )
      })
      if (previous)
        current.forEach((point, index) => {
          const next = (index + 1) % sides
          quad(previous[index], point, current[next], previous[next], color)
        })
      previous = current
    }
  }
  function oval(frame, position, radii, color, sides = 10) {
    const [width, height, depth] = radii
    const rows = [-1, -0.77, -0.38, 0, 0.38, 0.77, 1].map((level) => {
      const scale = Math.sqrt(1 - level ** 2)
      return [height * level, width * scale, depth * scale]
    })
    contour(mat4.translate(frame, position), rows, color, sides)
  }
  return { contour, oval }
}
