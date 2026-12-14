import {batch} from './geometry.js'

export function collar(){
  const {strip,ball,finish}=batch()
  function surface(a,t){
    const x=Math.sin(a),z=Math.cos(a)
    const fold=.018*Math.sin(10*t+1.6*x)+.011*Math.sin(25*t-2*x)
    return [(.177+.285*t+fold)*x,2.184-t*(.182+.078*z)+.045*x+.023*Math.sin(3*a+t*3),(.162+.116*t+fold)*z]
  }
  const tones=['#0f3934','#245d51','#276654','#174438','#173733','#22564b','#386f59','#225346','#103937','#286351','#326957','#154338','#0e352e','#1c564a','#31604d','#ae8146','#daa459','#143d38']
  for(let i=0;i<tones.length;i++){
    const a=[],b=[]
    for(let j=0;j<=60;j++){
      const angle=Math.PI*j/30
      a.push(surface(angle,i/tones.length))
      b.push(surface(angle,(i+1)/tones.length))
    }
    strip(a,b,tones[i])
  }
  const seam=[]
  for(let j=0;j<12;j++){
    const a=.43+j*.016
    const t=.37+j*.037
    const [x,y,z]=surface(a,t)
    seam.push([x,y,z+.004])
    if(j%2===0)ball('#dba860',x,y,z+.009,.003,.014,.003,-.6,0)
  }
  strip(seam,seam.map(([x,y,z])=>[x,y-.009,z]),'#13242a')
  return finish()
}
