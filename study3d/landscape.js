import * as T from 'three'
import {batch,randomSequence} from './geometry.js'

import {bounds} from './walk.js'

export function landscape(scene) {
  const rand=randomSequence(31)
  const {add,ball,band,strip,finish}=batch()
  const fork=t=>t*.53+.51*Math.sin(t*.8)
  const height=(x,z)=>Math.max(0,Math.abs(x)-Math.max(bounds.x+2,3+Math.max(0,-z-2)*.56))*(.16+.064*Math.sin(z*.64+x*.2))
  let edge
  for(let z=38;z>=-38;z-=2){
    const row=[]
    for(let x=-38;x<=38;x+=2)row.push([x,height(x,z),z])
    if(edge)strip(row,edge,['#a89a39','#b1973a','#ab9032'][Math.abs(z)%3])
    edge=row
  }
  for(const s of [-1,1]){
    const l=[],r=[],rail=[],bright=[]
    for(let i=-80;i<90;i++){
      const t=Math.max(i*.35,0),z=-2-i*.35,x=s*fork(t)
      const w=(i<0?1.13:.76+.36*Math.exp(-t*1.65))+.045*Math.sin(i*1.33)
      l.push([x-w,.002,z]);r.push([x+w,.002,z])
      rail.push([x+s*(w+.08),.004,z]);bright.push([x+s*(w-.065),.004,z])
    }
    strip(l,r,'#efb973');strip(rail,bright,'#ffd989')
  }
  for(let i=0;i<880;i++){
    const s=i%2?1:-1,z=9-rand()*27,x=s*rand()*(3+Math.abs(z)*.86)
    const y=height(x,z),dist=Math.abs(x-s*fork(Math.max(0,-z-2)))
    const inside=Math.abs(x)<=bounds.x+.5&&z>=bounds.minZ-.5&&z<=bounds.maxZ+.5
    const w=.04+rand()**3*(inside ? .047 : .25)
    if(dist<1.17){
      if(rand()<.4)ball(rand()<.5?'#ce935c':'#f6d692',x,y+.004,z,w*.54,.003,w*.27,0,0)
      continue
    }
    if(i%4===0)ball(['#97504a','#ae6850','#d29958'][i%3],x,y,z,w*1.3,w*.83,w,rand()*.41,0)
    else for(let j=0;j<3;j++)band(['#49613d','#e1b543','#576b44'][j],x+.6*w*(j-1),y+w*.38,z,0,w*.21,w*(1+rand()),.8,(1-j)*.55,3)
  }
  for(const s of [-1,1]){
    for(let j=0;j<22;j++){
      const z=11-j*1.55-rand(),x=s*(Math.max(bounds.x+5.1,fork(Math.max(0,-z-2))+2)+rand()*3.8)
      const y=height(x,z),h=1.35+rand()*2.9
      band('#633438',x,y+h*.32,z,h*.023,h*.044,h*.65,1,0,6)
      for(let k=0;k<4;k++)ball(['#243746','#315044','#43593d','#596837'][k],x+.04*h*Math.sin(k),y+h*(.49+k*.12),z,.115*h*(1-.12*k),.28*h,.13*h,0,0)
    }
    for(let j=0;j<30;j++){
      const x=s*(2+rand()*17),z=-20-rand()*10,h=1+rand()*3
      add(new T.BoxGeometry(1.38,h,1.45),'#f8bc74',x,h*.5,z)
      add(new T.BoxGeometry(1.47,.1,1.54),'#ffc36a',x,h-.15,z)
      for(let k=-1;k<=1;k++)add(new T.BoxGeometry(.143,.24,.055),'#642a39',x+k*.36,h-.49,z+.735)
      add(new T.BoxGeometry(.36,.79,.06),'#70363a',x,.38,z+.735)
      if(j%3===0)ball('#e3814b',x,h,z,.69,.66,.69)
    }
  }
  const valley=finish()
  scene.add(valley)

  for(const [radius,base,color] of [[50,9,'#a47388'],[36,4.2,'#763f56']]){
    for(let i=0;i<57;i++){
      const a=i/57*Math.PI*2
      const x=Math.sin(a)*radius,z=Math.cos(a)*radius
      const h=base+rand()*6+Math.sin(a*7)*2
      band(color,x,h*.5-1,z,.7,9,h+2,1,rand()*.35,6)
    }
  }
  const peaks=finish()
  peaks.material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  scene.add(peaks)
  return snowCover(valley)
}

function snowCover(mesh) {
  const {color,normal,position}=mesh.geometry.attributes
  const frost=new T.Color('#c0d8ee')
  const tint=new T.Color()
  let snowy=false,winter
  return kind=>{
    if(snowy===(kind==='snow'))return
    snowy=!snowy
    if(!winter){
      winter=color.clone()
      for(let i=0;i<color.count;i++){
        const slope=Math.abs(normal.getY(i))
        const strength=position.getY(i)<.03 ? .84 : Math.max(0,slope-.12)
        tint.fromBufferAttribute(color,i).lerp(frost,strength)
        winter.setXYZ(i,tint.r,tint.g,tint.b)
      }
    }
    mesh.geometry.setAttribute('color',snowy?winter:color)
  }
}
