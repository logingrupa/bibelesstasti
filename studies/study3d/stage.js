import * as Three from 'three'
import { character } from './character.js'
import { landscape } from './landscape.js'
import { weather } from './weather.js'

export function stage(canvas) {
  const renderer = new Three.WebGLRenderer({ canvas, alpha: false, antialias: true })
  const scene = new Three.Scene()
  const camera = new Three.PerspectiveCamera(42, 1, 0.045, 150)
  const ground = landscape(scene)
  const pose = character(scene)
  const atmosphere = weather(scene)
  return (time, angle, zoom, kind, actor) => {
    const layoutWidth = canvas.clientWidth,
      layoutHeight = canvas.clientHeight
    if (!layoutWidth || !layoutHeight) return
    const scale = Math.min(1.6, devicePixelRatio, 1400 / layoutWidth)
    const width = Math.round(layoutWidth * scale),
      height = Math.round(layoutHeight * scale)
    if (canvas.width !== width || canvas.height !== height) renderer.setSize(width, height, false)
    const radius = 4.34 - zoom * 3.43
    const focus = 1.345 + 0.995 * zoom
    camera.aspect = layoutWidth / layoutHeight
    camera.position.set(
      actor.x + radius * Math.sin(angle),
      focus + 0.38 - 0.437 * zoom,
      actor.z + radius * Math.cos(angle),
    )
    camera.lookAt(actor.x, focus, actor.z)
    camera.updateProjectionMatrix()
    ground(kind)
    pose(time, actor)
    atmosphere(time, kind, layoutWidth < 600, actor, camera.position)
    renderer.render(scene, camera)
  }
}
