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
function vertexBuffer() {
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
  function reserve(extra) {
    while (length + extra > storage.length) {
      const larger = new Float32Array(storage.length * 2)
      const words = new Uint32Array(larger.buffer)
      words.set(packed)
      packed = words
      storage = larger
    }
  }
  let transformed = new Float32Array(0)
  function indexed(frame, points, triangles, words, sign, expression = points, amount = 0) {
    if (transformed.length < points.length) transformed = new Float32Array(points.length)
    for (let index = 0; index < points.length; index += 3) {
      const east = sign * (points[index] + (expression[index] - points[index]) * amount)
      const height = points[index + 1] + (expression[index + 1] - points[index + 1]) * amount
      const depth = points[index + 2] + (expression[index + 2] - points[index + 2]) * amount
      transformed[index] = frame[0] * east + frame[4] * height + frame[8] * depth + frame[12]
      transformed[index + 1] = frame[1] * east + frame[5] * height + frame[9] * depth + frame[13]
      transformed[index + 2] = frame[2] * east + frame[6] * height + frame[10] * depth + frame[14]
    }
    reserve(triangles.length * 3)
    for (let index = 0; index < triangles.length; index += 4) {
      for (let corner = 0; corner < 3; corner++) {
        const source = index + (sign === 1 ? corner : 2 - corner)
        const start = triangles[source] * 3
        storage[length++] = transformed[start]
        storage[length++] = transformed[start + 1]
        storage[length++] = transformed[start + 2]
        packed[length++] = words[source]
      }
    }
  }
  function triangle(first, second, third, color, secondColor = color, thirdColor = color) {
    reserve(12)
    append(first, color)
    append(second, secondColor)
    append(third, thirdColor)
  }
  return {
    indexed,
    triangle,
    plant(height, draw) {
      root = height
      draw()
      root = undefined
    },
    get vertices() {
      return storage.subarray(0, length)
    },
    clear() {
      length = 0
    },
  }
}
export function batch(people) {
  const buffer = vertexBuffer()
  function quad(first, second, third, fourth, color) {
    buffer.triangle(first, second, third, color)
    buffer.triangle(third, fourth, first, color)
  }
  return Object.assign(buffer, curves(quad), {
    people,
    quad,
    shape: solid(quad, buffer.triangle),
    light: [0, 0, 0, 0],
    blockers: [],
    targets: [],
    reset() {
      buffer.clear()
      this.light.fill(0)
      this.blockers.length = 0
      this.targets.length = 0
    },
  })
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
