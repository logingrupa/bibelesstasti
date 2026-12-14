import {batch,outline} from './geometry.js'
import {stride} from './walk.js'

export const hide='#4f2c26',brass='#c3894a',iron='#2c2932',skin='#975032'
const hipY=1.17,ankleY=.106,length=.55

function leg(root,s){
  const {ball,band,finish}=batch()
  band('#382835',0,-.268,0,.151,.101,.58,.96)
  ball(iron,0,-length,0,.117,.121,.121)
  const hip=outline(finish())
  root.add(hip)
  band(hide,0,-.292,0,.113,.079,.55,1.08)
  for(let i=0;i<4;i++)band(i===3?brass:'#8c5734',0,-.468+i*.127,0,.089+i*.009,.091+i*.009,.04,1.05,.072*s)
  band(iron,0,-.025,0,.116,.121,.071,1.04)
  const knee=outline(finish())
  knee.position.y=-length
  hip.add(knee)
  ball(iron,0,-.044,.053,.114,.061,.205,0,2)
  ball('#6f3b2b',0,.007,.048,.106,.08,.189,0,2)
  const ankle=outline(finish())
  ankle.position.y=-length
  knee.add(ankle)
  return (phase,blend,bob)=>{
    const t=Math.max(0,phase*2-1)
    const forward=phase<.5 ? .25-phase : .5*t*t*(3-2*t)-.25
    const z=forward*stride*blend+.062*s*(1-blend)
    const lift=.157*Math.sin(t*Math.PI)**2*blend
    hip.position.set(.184*s,hipY+bob+.03*(1-blend),0)
    const drop=hip.position.y-ankleY-lift
    const reach=Math.min(.99999,Math.max(.00001,Math.hypot(drop,z)/(2*length)))
    const bend=Math.acos(reach)
    hip.rotation.x=-Math.atan2(z,drop)-bend
    knee.rotation.x=2*bend
    ankle.rotation.x=-hip.rotation.x-knee.rotation.x+lift*1.6
  }
}

function arm(upper,s){
  const {ball,band,finish}=batch()
  const x=.407*s,y=1.97
  ball(skin,.434*s,1.796,0,.129,.232,.13,.14*s,2)
  ball(skin,.47*s,1.594,0,.1,.106,.106)
  ball(iron,.362*s,1.974,-.008,.202,.16,.182,.02*s,2)
  for(let j=0;j<3;j++){
    const radius=.18-j*.016
    band(j%2?'#77412b':'#905530',s*(.401+j*.017),1.959-j*.077,0,radius-.019,radius,.084,1.09,s*.21)
    band(brass,s*(.407+j*.017),1.922-j*.077,0,radius,radius+.005,.015,1.09,s*.21)
  }
  const shoulder=finish()
  shoulder.geometry.translate(-x,-y,0)
  shoulder.position.set(x,y,0)
  upper.add(outline(shoulder))
  ball(skin,.472*s,1.446,.055,.101,.223,.118,.04*s,2)
  band(hide,.482*s,1.36,.097,.113,.079,.246,1,.045*s)
  for(const i of [0,1,2])band(i===1?'#935331':brass,.482*s,1.244+i*.109,.099,.085+.017*i,.087+.016*i,.028,1,.02*s)
  ball(skin,.487*s,1.143,.108,.079,.114,.087,.07*s,2)
  for(let j=0;j<4;j++)ball('#995132',.457*s,1.098,.159-.039*j,.049,.058,.024,.1*s)
  ball('#bb6942',.431*s,1.166,.16,.037,.061,.031,.42*s)
  const elbow=finish()
  elbow.geometry.translate(-.47*s,-1.594,0)
  elbow.position.set(.47*s-x,1.594-y,0)
  shoulder.add(outline(elbow))
  return (swing,blend)=>{
    shoulder.rotation.x=.33*swing+.035*blend
    elbow.rotation.x=-.14*blend+.09*swing
  }
}

export function limbs(root,upper){
  const sides=[-1,1].map(s=>({s,step:leg(root,s),swing:arm(upper,s)}))
  return ({phase,blend})=>{
    const a=phase*2*Math.PI
    const bob=(.046*Math.sin(a)**2-.036)*blend
    upper.position.y=bob
    upper.rotation.y=.085*Math.cos(a)*blend
    upper.rotation.z=.022*Math.sin(a)*blend
    for(const {s,step,swing} of sides){
      step((phase+(s<0 ? .5 : 0))%1,blend,bob)
      swing(s*Math.cos(a)*blend,blend)
    }
  }
}
