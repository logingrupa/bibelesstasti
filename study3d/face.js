import * as T from 'three'
import {batch,outline} from './geometry.js'
import {paintFace,paintEyes} from './portrait.js'

const profile=[
  [0,0,-36,-36],[15,95,48,-127],[54,158,109,-187],
  [111,196,149,-211],[162,205,163,-214],[200,204,170,-210],
  [235,202,163,-203],[269,208,169,-191],[305,203,170,-168],
  [346,193,172,-129],[385,187,178,-82],[418,180,180,-39],
  [448,156,182,-2],[477,118,180,39],[501,78,166,75],[512,0,124,124]
]

function ring(row) {
  const i=Math.floor(row),t=row-i
  return profile[i].map((v,j)=>{
    const a=profile[Math.max(0,i-1)][j],b=profile[i+1][j],c=profile[Math.min(i+2,profile.length-1)][j]
    return v+.5*t*(b-a+t*(2*a-5*v+4*b-c+t*(3*(v-b)+c-a)))
  })
}

function sculpt() {
  const points=[0,.19456,-.02484],uv=[.5,1],index=[]
  const columns=88,rows=(profile.length-1)*5-1
  for(let i=0;i<rows;i++){
    const [v,width,front,back]=ring((i+1)/5)
    for(let j=0;j<=columns;j++){
      const angle=Math.PI*(2*j/columns-1)
      const x=width*Math.sin(angle),c=Math.cos(angle)
      const bump=(u,y,w,h)=>Math.exp(-(((Math.abs(x)-u)/w)**2+((v-y)/h)**2))
      const nose=35*bump(0,278,30,66)+33*bump(0,306,35,26)+16*bump(34,315,17,14)
      const relief=nose+12*bump(110,274,64,35)+12*bump(77,202,71,20)-9*bump(83,234,50,24)
        +8*bump(0,361,85,33)+8*bump(0,450,86,40)
      const z=(front+back)*.5+(front-back)*.5*c+Math.max(0,c)**2*(relief+36*(1-c))
      const u=Math.abs(angle)
      const offset=u<.7?196*u:Math.min(255,137.2+(u-.7)*(169-49*(u-.7)))
      points.push(x*.00069,(256-v)*.00076,z*.00069)
      uv.push(.5+Math.sign(angle)*offset/512,1-v/512)
      if(!j)continue
      const k=points.length/3-1,p=k-columns-1
      if(i)index.push(p-1,k-1,p,p,k-1,k)
      else index.push(0,k-1,k)
      if(i===rows-1)index.push(k-1,1+rows*(columns+1),k)
    }
  }
  points.push(0,-.19456,.08556)
  uv.push(.5,0)
  const shape=new T.BufferGeometry()
  shape.setAttribute('position',new T.Float32BufferAttribute(points,3))
  shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  shape.setIndex(index)
  shape.computeVertexNormals()
  const normal=shape.attributes.normal
  for(let k=1;k<normal.count-1;k+=columns+1){
    const n=new T.Vector3().fromBufferAttribute(normal,k)
    n.add(new T.Vector3().fromBufferAttribute(normal,k+columns)).normalize()
    normal.setXYZ(k,n.x,n.y,n.z)
    normal.setXYZ(k+columns,n.x,n.y,n.z)
  }
  return shape
}

export function face() {
  const skin=document.createElement('canvas')
  skin.width=skin.height=512
  paintFace(skin.getContext('2d'))
  const frames=[0,.5,1].map(blink=>{
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d')
    ctx.drawImage(skin,0,0)
    paintEyes(ctx,blink)
    const tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace
    return tex
  })
  const material=new T.MeshToonMaterial({map:frames[0]})
  const head=outline(new T.Mesh(sculpt(),material))
  const {ball,finish}=batch()
  for(const s of [-1,1]){
    ball('#bf6541',s*.14,-.011,-.018,.025,.048,.019,s*-.17,2)
    ball('#702e25',s*.149,-.009,-.008,.014,.032,.01,s*-.17,2)
    ball('#d78656',s*.146,-.023,0,.008,.017,.007,s*.14)
  }
  head.add(outline(finish()))
  return {head,expression(t){
    material.map=frames[Math.round(2*Math.max(0,1-Math.abs(t%5.8-3.1)/.108))]
  }}
}
