const {sin,cos,abs,pow,PI}=Math
let seed=23
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function polygon(ctx,c,pts){
 ctx.fillStyle=c
 ctx.beginPath()
 for(const p of pts)ctx.lineTo(...p)
 ctx.closePath()
 ctx.fill()
}
function stops(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function disk(ctx,x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()}
let p
const clamp=n=>Math.min(1,Math.max(0,n))
function blend(a,b,t){
 const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
 const end=rgb(b)
 return '#'+rgb(a).map((v,i)=>Math.round(v+(end[i]-v)*clamp(t)).toString(16).padStart(2,'0')).join('')
}
const seasons={
 spring:['#dae79b','#9eb262','#428577','#214b59'],
 summer:['#ffe495','#e7a44d','#b66442','#643251'],
 fall:['#ffd46a','#e47c27','#9b3829','#57203b'],
 winter:['#e8fdff','#9dc6d9','#6588b2','#393e67']
}
const night=['#090e31','#23246d','#8b65a1','#5053a0','#363883','#27285d','#181646','#090a25','#a1eaff']
const clouds=['#192841','#53627b','#b0c6d1','#859baf','#5d7087','#3e4d68','#242a45','#10132c','#a5d3db']
let dark,day,cover,altitude,lightX,lightY
function illuminate(){
 const phase=PI*(hour-6)/12
 altitude=sin(phase)
 dark=clamp((.02-altitude)*3.2)
 day=clamp((altitude-.13)*2.1)
 cover=({sun:0,cloud:.54,mist:.36,rain:.72,storm:1,snow:.52})[weather]
 lightX=181-67*cos(phase)*sin(phase)
 lightY=336-abs(altitude)*241
 const noon=['#094183','#3aace2','#fff8dd',...seasons[season],'#18182a','#fff3bf']
 const dusk=['#2986c5','#91d8eb','#ffedaf','#94baca','#729b9d','#5f9469','#457152','#293c44','#ffedaf']
 if(hour>12){
   dusk[0]=blend(dusk[0],'#270c57',.53)
   dusk[1]=blend(dusk[1],'#ff492e',.59)
   dusk[2]='#ff9939'
 }
 const amount={winter:.81,spring:.59,fall:.62,summer:0}[season]
 p=[null,...dusk.map((v,i)=>{
   let base=blend(v,noon[i],i>=3&&i<=6?Math.max(day,amount):day)
   base=blend(base,clouds[i],cover*(i<3?1:.76))
   return blend(base,night[i],dark*(i>=3&&i<=6?.93:1))
 })]
 const r=1-.49*dark-.28*cover+.18*dark*cover+.04*day,g=1-.40*dark-.16*cover+.11*dark*cover,b=1-.1*dark-.07*cover
 const cool=dark*.18+cover*.08
 lighting.setAttribute('values',[
  r,0,0,0,.03*dark, 0,g,0,0,.04*dark, cool*.5,cool*.55,b,0,.09*dark, 0,0,0,1,0
 ].join(' '))
}
