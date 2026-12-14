import * as T from 'three'
import {batch,outline} from './geometry.js'

export function hair() {
  const {ball,strip,finish}=batch()
  const dark='#241c23',brown='#39252a',walnut='#53352e'
  ball(dark,0,.052,-.086,.146,.15,.092,0,3)
  ball(brown,0,.143,-.035,.134,.069,.132,0,3)
  function wave(points,radius,color,shine){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    const frames=curve.computeFrenetFrames(16,false)
    const rails=[]
    for(let i=0;i<=10;i++){
      const angle=Math.PI*i/5
      const line=[]
      for(let j=0;j<=16;j++){
        const t=j/16
        const w=radius*Math.sin(Math.PI*t)**.52
        const p=curve.getPointAt(t)
        p.addScaledVector(frames.normals[j],w*Math.sin(angle))
        p.addScaledVector(frames.binormals[j],w*Math.cos(angle))
        line.push(p.toArray())
      }
      if(i)strip(rails[i-1],line,i===4||i===9?shine:color)
      rails.push(line)
    }
  }
  for(const s of [-1,1]){
    ball(brown,s*.103,.094,-.013,.051,.07,.073,0,3)
    for(let j=0;j<5;j++){
      const a=j*.34,x=Math.cos(a)*s,z=-Math.sin(a)
      wave([[.094*x,.155,.118*z-.028],[.124*x,.079,.127*z-.05],
        [.128*x,-.018,.116*z-.058],[.116*x,-.105+.018*Math.sin(j*4),.1*z-.089]],
        .036,j%2?brown:dark,walnut)
    }
    wave([[s*.09,.129,.054],[s*.12,.089,.047],[s*.13,.043,.012],[s*.137,.012,-.083]],.03,brown,'#756059')
    for(let j=0;j<4;j++){
      wave([[s*.115,.105-j*.01,.059],[s*.14,.087-j*.011,.022],
        [s*.15,.062-j*.008,-.042],[s*.137,.024-j*.008,-.114]],.009,
        j%2?'#8f8073':'#584949','#ae9b87')
    }
    wave([[s*.124,.093,.042],[s*.137,.051,.035],[s*.135,-.025,.037]],.012,'#423439','#80746b')
  }
  for(const [x,y,z,lean,r] of [[-.122,.084,.043,.012,.028],[-.091,.118,.077,.055,.036],
    [-.049,.119,.099,.056,.043],[.009,.11,.11,.045,.041],[.058,.12,.099,.028,.034],
    [.09,.11,.075,.016,.03],[.12,.08,.049,.004,.025]]){
    const crest=.195-.068*(x/.13)**2
    wave([[x,y,z],[x+lean*.57,crest-.017,z-.017],[x+lean,crest,-.023],
      [x+lean*.76,crest-.052,-.098],[x*.75,.057,-.152]],r,x<0?brown:dark,walnut)
  }
  wave([[-.125,.066,.059],[-.106,.132,.075],[-.045,.16,.098],[.043,.18,.063],[.084,.166,.013]],.02,brown,'#754a37')
  wave([[-.095,.114,.091],[-.058,.14,.115],[.006,.17,.1],[.056,.195,.034]],.009,walnut,'#956343')
  return outline(finish())
}
