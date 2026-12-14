import * as T from 'three'
import {character} from './character.js'
import {landscape} from './landscape.js'
import {weather} from './weather.js'

export function stage(canvas) {
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true})
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(42,1,.045,150)
  const ground=landscape(scene)
  const pose=character(scene)
  const atmosphere=weather(scene)
  return (time,angle,zoom,kind,actor)=>{
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    const scale=Math.min(1.6,devicePixelRatio,1400/w)
    const width=Math.round(w*scale),height=Math.round(h*scale)
    if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
    const radius=4.34-zoom*3.43
    const focus=1.345+.995*zoom
    camera.aspect=w/h
    camera.position.set(actor.x+radius*Math.sin(angle),focus+.38-.437*zoom,actor.z+radius*Math.cos(angle))
    camera.lookAt(actor.x,focus,actor.z)
    camera.updateProjectionMatrix()
    ground(kind)
    pose(time,actor)
    atmosphere(time,kind,w<600,actor,camera.position)
    renderer.render(scene,camera)
  }
}
