import {batch,randomSequence} from './geometry.js'

export function cloak() {
  const {strip,finish}=batch()
  const rand=randomSequence(718)
  const cuts=Array.from({length:53},()=>rand()*.041)
  function point(u,v){
    const hem=cuts[Math.round(u*52)]+(u>.74&&u<.79 ? .09 : 0)
    return [(u-.5)*(.81+v*.42)+.22*v*v,2.066-v*(1.55-hem),
      -.103-.131*Math.sin(u*Math.PI)-.616*v+.054*Math.sin(u*29+v*1.6)]
  }
  for(let i=0;i<52;i++){
    const l=[],r=[]
    for(let j=0;j<=32;j++){
      l.push(point(i/52,j/32))
      r.push(point((i+1)/52,j/32))
    }
    const edge=i===1||i===50
    const dye=['#143c3f','#164844','#1a544b','#1a534c'][Math.floor(i/3)%4]
    strip(l.slice(0,30),r.slice(0,30),edge?'#bd8349':dye)
    strip(l.slice(29,31),r.slice(29,31),i%7?'#bf8d54':'#775634')
    strip(l.slice(30),r.slice(30),dye)
  }
  const mesh=finish()
  const attr=mesh.geometry.attributes.position
  const rest=attr.array.slice()
  mesh.frustumCulled=false
  let lastTime,lastBlend
  function move(t,blend){
    if(lastTime===t&&lastBlend===blend)return
    lastBlend=blend
    lastTime=t
    for(let i=0;i<attr.count;i++){
      const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2],f=(2.07-y)*.57
      attr.setXYZ(i,x+f*f*(.17+.18*Math.sin(t*1.7+y)),y+f*.036*Math.sin(x*5-t*2)+.32*f*f*blend,z-.23*f*f*blend+f*.068*Math.sin(14*x+y*4-t*3))
    }
    attr.needsUpdate=true
    mesh.geometry.computeVertexNormals()
  }
  return {mesh,move}
}
