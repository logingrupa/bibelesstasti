import * as T from 'three'
import {sky} from './sky.js'
import {randomSequence} from './geometry.js'

const presets={
  sun:{sky:0x2874bb,fog:0xffdfa0,density:.024,clouds:0,light:0xffefbf,power:3.1,fill:0xfff3fc},
  rain:{sky:0x2d4260,fog:0x8aa1b8,density:.058,clouds:1,light:0xb7d7ff,power:1.55,fill:0xc2dcff},
  snow:{sky:0x6485ad,fog:0xc4d8ee,density:.069,clouds:.73,light:0xfffaff,power:2.7,fill:0xe4eeff},
  fog:{sky:0x84949d,fog:0xd9d3bd,density:.17,clouds:.88,light:0xffecda,power:1.7,fill:0xe1e7eb}
}

function precipitation(scene,snow) {
  const rand=randomSequence(178)
  const count=snow?1450:1820
  const vertices=snow?1:2
  const geo=new T.BufferGeometry()
  const array=new T.BufferAttribute(new Float32Array(count*vertices*3),3)
  array.setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position',array)
  const material={color:snow?0xffffff:0xc3e6ff,depthWrite:false,transparent:true,opacity:snow ? .95 : .65}
  const mesh=snow?new T.Points(geo,new T.PointsMaterial({...material,size:.072})):
    new T.LineSegments(geo,new T.LineBasicMaterial(material))
  mesh.frustumCulled=false
  scene.add(mesh)
  const seeds=Array.from({length:count},()=>{
    const r=1.6+rand()*9,a=rand()*Math.PI*2
    return [r*Math.sin(a),6*rand(),r*Math.cos(a),.75+rand()*.45]
  })
  return (t,visible,mobile,actor)=>{
    mesh.visible=visible
    if(!visible)return
    mesh.position.set(actor.x,0,actor.z)
    const length=mobile?Math.round(.7*count):count
    geo.setDrawRange(0,length*vertices)
    for(let i=0;i<length;i++){
      const [x,y,z,speed]=seeds[i]
      const v=(y+t*(snow ? .69 : 6.4)*speed)%6
      const u=x+(snow ? .27*Math.sin(i+1.4*t) : -.17*v)
      array.setXYZ(i*vertices,u,6-v,z)
      if(!snow)array.setXYZ(i*2+1,u-.021,5.87-v,z)
    }
    array.needsUpdate=true
  }
}

export function weather(scene) {
  const key=new T.DirectionalLight()
  key.position.set(-4,5,3.8)
  const fill=new T.HemisphereLight(0xfff3fc,0xd1939e,1.22)
  const rim=new T.DirectionalLight(0xffc267,1.55)
  rim.position.set(1,2,-5)
  scene.add(key,fill,rim)
  scene.fog=new T.FogExp2()
  const paintSky=sky(scene)
  const rain=precipitation(scene,false),snow=precipitation(scene,true)
  return (t,kind,mobile,actor,camera)=>{
    const p=presets[kind]
    key.color.set(p.light)
    key.intensity=p.power
    fill.color.set(p.fill)
    rim.intensity=1.45-1.25*p.clouds
    scene.fog.color.set(p.fog)
    scene.fog.density=p.density
    paintSky(t,p,camera)
    rain(t,kind==='rain',mobile,actor)
    snow(t,kind==='snow',mobile,actor)
  }
}
