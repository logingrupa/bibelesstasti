import * as Three from 'three'
import { sky } from './sky.js'
import { randomSequence } from './geometry.js'

const presets = {
  sun: {
    sky: 0x2874bb,
    fog: 0xffdfa0,
    density: 0.024,
    clouds: 0,
    light: 0xffefbf,
    power: 3.1,
    fill: 0xfff3fc,
  },
  rain: {
    sky: 0x2d4260,
    fog: 0x8aa1b8,
    density: 0.058,
    clouds: 1,
    light: 0xb7d7ff,
    power: 1.55,
    fill: 0xc2dcff,
  },
  snow: {
    sky: 0x6485ad,
    fog: 0xc4d8ee,
    density: 0.069,
    clouds: 0.73,
    light: 0xfffaff,
    power: 2.7,
    fill: 0xe4eeff,
  },
  fog: {
    sky: 0x84949d,
    fog: 0xd9d3bd,
    density: 0.17,
    clouds: 0.88,
    light: 0xffecda,
    power: 1.7,
    fill: 0xe1e7eb,
  },
}

function precipitation(scene, snow) {
  const nextRandom = randomSequence(178)
  const count = snow ? 1450 : 1820
  const vertices = snow ? 1 : 2
  const geometry = new Three.BufferGeometry()
  const array = new Three.BufferAttribute(new Float32Array(count * vertices * 3), 3)
  array.setUsage(Three.DynamicDrawUsage)
  geometry.setAttribute('position', array)
  const material = {
    color: snow ? 0xffffff : 0xc3e6ff,
    depthWrite: false,
    transparent: true,
    opacity: snow ? 0.95 : 0.65,
  }
  const mesh = snow
    ? new Three.Points(geometry, new Three.PointsMaterial({ ...material, size: 0.072 }))
    : new Three.LineSegments(geometry, new Three.LineBasicMaterial(material))
  mesh.frustumCulled = false
  scene.add(mesh)
  const seeds = Array.from({ length: count }, () => {
    const radius = 1.6 + nextRandom() * 9,
      angle = nextRandom() * Math.PI * 2
    return [radius * Math.sin(angle), 6 * nextRandom(), radius * Math.cos(angle), 0.75 + nextRandom() * 0.45]
  })
  return (seconds, visible, mobile, actor) => {
    mesh.visible = visible
    if (!visible) return
    mesh.position.set(actor.x, 0, actor.z)
    const length = mobile ? Math.round(0.7 * count) : count
    geometry.setDrawRange(0, length * vertices)
    for (let index = 0; index < length; index++) {
      const [positionX, positionY, positionZ, speed] = seeds[index]
      const fallY = (positionY + seconds * (snow ? 0.69 : 6.4) * speed) % 6
      const driftX = positionX + (snow ? 0.27 * Math.sin(index + 1.4 * seconds) : -0.17 * fallY)
      array.setXYZ(index * vertices, driftX, 6 - fallY, positionZ)
      if (!snow) array.setXYZ(index * 2 + 1, driftX - 0.021, 5.87 - fallY, positionZ)
    }
    array.needsUpdate = true
  }
}

export function weather(scene) {
  const key = new Three.DirectionalLight()
  key.position.set(-4, 5, 3.8)
  const fill = new Three.HemisphereLight(0xfff3fc, 0xd1939e, 1.22)
  const rim = new Three.DirectionalLight(0xffc267, 1.55)
  rim.position.set(1, 2, -5)
  scene.add(key, fill, rim)
  scene.fog = new Three.FogExp2()
  const paintSky = sky(scene)
  const rain = precipitation(scene, false),
    snow = precipitation(scene, true)
  return (seconds, kind, mobile, actor, camera) => {
    const preset = presets[kind]
    key.color.set(preset.light)
    key.intensity = preset.power
    fill.color.set(preset.fill)
    rim.intensity = 1.45 - 1.25 * preset.clouds
    scene.fog.color.set(preset.fog)
    scene.fog.density = preset.density
    paintSky(seconds, preset, camera)
    rain(seconds, kind === 'rain', mobile, actor)
    snow(seconds, kind === 'snow', mobile, actor)
  }
}
