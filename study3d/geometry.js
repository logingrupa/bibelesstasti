import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const ramp=new T.DataTexture(new Uint8Array([19,22,55,90,201,255]),6,1,T.RedFormat)
ramp.minFilter=ramp.magFilter=T.NearestFilter
ramp.needsUpdate=true
const toon=new T.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:T.DoubleSide})
const ink=new T.ShaderMaterial({
  side:T.BackSide,
  vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.004,1.);}',
  fragmentShader:'void main(){gl_FragColor=vec4(.115,.065,.139,1.);}'
})

export function outline(mesh) {
  mesh.add(new T.Mesh(mesh.geometry,ink))
  return mesh
}

export function randomSequence(seed) {
  return ()=>((seed=seed*16807%2147483647)/2147483647)
}

export function batch() {
  const parts=[]
  function add(geometry,color,x=0,y=0,z=0,tilt=0) {
    const g=geometry.index?geometry.toNonIndexed():geometry
    g.deleteAttribute('uv')
    g.rotateZ(tilt)
    g.translate(x,y,z)
    const rgb=new T.Color(color)
    const colors=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
    for(let i=0;i<colors.count;i++)colors.setXYZ(i,rgb.r,rgb.g,rgb.b)
    g.setAttribute('color',colors)
    parts.push(g)
  }
  function ball(c,x,y,z,w,h,d,tilt=0,detail=1) {
    add(new T.IcosahedronGeometry(1,detail).scale(w,h,d),c,x,y,z,tilt)
  }
  function band(c,x,y,z,top,bottom,height,depth=1,tilt=0,sides=16) {
    add(new T.CylinderGeometry(top,bottom,height,sides).scale(1,1,depth),c,x,y,z,tilt)
  }
  function strip(l,r,color) {
    const p=[]
    for(let i=0;i<l.length-1;i++)p.push(...l[i],...r[i],...r[i+1],...l[i],...r[i+1],...l[i+1])
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.computeVertexNormals()
    add(g,color)
  }
  function finish() {
    const mesh=new T.Mesh(mergeGeometries(parts),toon)
    parts.length=0
    return mesh
  }
  return {add,ball,band,strip,finish}
}
