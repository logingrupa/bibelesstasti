import * as T from 'three'
import {batch,outline} from './geometry.js'
import {limbs,hide,brass,iron,skin} from './limbs.js'
import {hair} from './hair.js'
import {face} from './face.js'
import {collar} from './collar.js'
import {cloak} from './cloak.js'

function brooch() {
  const {ball,add,finish}=batch()
  const bronze='#94512e',gold='#ffcc75'
  ball(bronze,0,0,0,.118,.118,.022,0,3)
  ball('#43282a',0,0,.009,.101,.101,.020,0,3)
  for(const radius of [.11,.051]){
    add(new T.TorusGeometry(radius,.008,6,36),gold,0,0,.019)
  }
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    ball(i%3?'#d19045':gold,-.073*Math.sin(a),.073*Math.cos(a),.027,.013,.028,.008,a,0)
    ball(bronze,-.105*Math.sin(a),.105*Math.cos(a),.028,.005,.005,.004,0,0)
  }
  ball('#117067',0,0,.03,.044,.044,.023)
  ball('#97ebc5',-.012,.012,.051,.011,.008,.003)
  for(let j=0;j<8;j++){
    const a=.58*j+.31
    ball('#ffe3a2',.116*Math.sin(a),.106*Math.cos(a),.024,.012,.002,.001,a,0)
  }
  const pin=finish()
  pin.scale.setScalar(.81)
  pin.position.set(-.206,2.035,.242)
  pin.rotation.y=-.28
  return pin
}

function clothing(){
  const {ball,band,strip,finish}=batch()
  band(iron,0,1.164,0,.276,.333,.569,.68)
  band('#703d2d',0,.923,0,.33,.346,.085,.69)
  band(brass,0,.906,0,.347,.35,.017,.69)
  band('#562f28',0,1.732,0,.395,.24,.63,.61)
  for(let r=0;r<7;r++){
    const w=.271+r*.016
    for(let i=-5;i<=5;i++){
      const a=i*.243+(r%2)*.108
      ball((r+i)%3?'#98572d':'#ac6937',w*Math.sin(a),1.529+.07*r,.63*w*Math.cos(a),.051,.061,.022,0,0)
    }
  }
  band(hide,0,1.416,0,.285,.287,.15,.78)
  for(const y of [1.35,1.483])band(brass,0,y,0,.29,.29,.009,.78)
  for(let j=-4;j<=4;j++)ball(brass,.288*Math.sin(j*.31),1.42,.23*Math.cos(j*.31),.012,.013,.011)
  ball(brass,0,1.42,.226,.083,.061,.023)
  ball(iron,0,1.42,.238,.052,.04,.019)
  const left=[],right=[]
  for(let i=0;i<=18;i++){
    const t=i/18,x=.288-t*.53,y=1.958-.48*t,z=.168+.12*Math.sin(Math.PI*t)
    left.push([x-.056,y+.038,z])
    right.push([x+.056,y-.038,z])
  }
  strip(left,right,hide)
  strip(left,left.map(([x,y,z])=>[x+.009,y-.006,z+.002]),brass)
  band(skin,0,2.164,-.016,.098,.147,.263,.94)
  ball('#0c3535',0,2.022,-.048,.447,.113,.225,-.033,2)
  band('#703723',0,2.219,-.015,.104,.11,.082,.97)
  return outline(finish())
}

export function character(scene) {
  const {head,expression}=face()
  const robe=cloak()
  const root=new T.Group(),upper=new T.Group()
  const disc=new T.CircleGeometry(1,32)
  const tint=new T.Float32BufferAttribute(new Float32Array(disc.attributes.position.count*4),4)
  tint.setXYZW(0,1,1,1,.65)
  disc.setAttribute('color',tint)
  const shadow=new T.Mesh(disc,new T.MeshBasicMaterial({
    color:0x23162a,vertexColors:true,transparent:true,depthWrite:false
  }))
  shadow.rotation.x=-Math.PI/2
  shadow.scale.set(.72,.74,1)
  shadow.position.set(.045,.009,-.07)
  upper.add(clothing(),collar(),brooch(),robe.mesh,head)
  head.add(hair())
  root.add(upper,shadow)
  const stride=limbs(root,upper)
  scene.add(root)
  return (t,actor)=>{
    root.position.set(actor.x,0,actor.z)
    root.rotation.y=actor.yaw
    stride(actor)
    const breath=Math.sin(t*1.72)
    upper.scale.y=1+.002*breath
    head.rotation.y=(.087*Math.sin(.63*t)-.035)*(1-actor.blend)-upper.rotation.y*.7
    head.rotation.x=.021*Math.cos(t*.8)-.024
    head.rotation.z=.017*Math.sin(.56*t)-upper.rotation.z
    head.position.set(0,2.379+.004*breath,.043)
    expression(t)
    robe.move(t,actor.blend)
  }
}
