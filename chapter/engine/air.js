function foreground(t){
 const lit=blend(p[9],p[6],dark*.74+cover*.18)
 const blades=[p[8],blend(p[7],p[8],.6),p[7],blend(p[7],lit,.46)]
 const flower=season==='spring', bare=season==='winter'
 seed=247
 for(let i=0;i<130;i++){
   const k=rand(),x=k*350-74-camX*.5,y=980+rand()*74-64*cos(k*4)
   const len=24+rand()**2*115
   const dx=(.6-.4*k+sin(t*1.6-k*4)*.23)*len
   const u=x+dx,v=y-len
   wind.fillStyle=blades[i%4]
   wind.beginPath();wind.moveTo(x-3,y)
   wind.quadraticCurveTo(x,y-len*.68,u,v)
   wind.quadraticCurveTo(x+10,y-len*.53,x+4,y);wind.fill()
   if(!bare&&i%7===0){
     const color=flower?'#ffc9ce':i%3?'#fff6dd':'#ffd36a'
     for(let j=0;j<5;j++)disk(wind,u+cos(j*1.26)*7,v+sin(j*1.26)*6,4.7,color)
     disk(wind,u,v,3.8,'#df8a30')
   }
 }
}
function animateAir(t){
 wind.clearRect(0,0,800,1000)
 if([1,6,10,16,18,22,23].includes(n))foreground(t)
 seed=785+n
 const kind=weather
 if(dark<.48&&cover<.66)for(let i=0;i<8;i++){
   let x=370-((50*t+rand()*200+160)%450),y=228-rand()*86-24*sin(.5*t+i*.55)
   let w=4+rand()*10,h=w*sin(t*5+i)
   polygon(wind,p[8],[[x-w,y-h*.65],[x-3,y-2],[x,y],[x+5,y-3],[x+w,y-h*.8],[x,y+3]])
 }
 if(kind==='mist'){
   for(let i=0;i<11;i++){
     let x=(t*27+rand()*1660)%1660-430,y=290+rand()*660
     wind.save();wind.translate(x,y);wind.scale(1,.23)
     const glow=wind.createRadialGradient(0,0,0,0,0,440)
     disk(wind,0,0,440,stops(glow,['#e7f2ff54','#edf2ff00']))
     wind.restore()
   }
 }
 const storm=kind==='storm'
 if(storm){
   const flash=clamp(1-((t+.03)%5.7)*1.5)
   if(flash>0){
     wind.globalAlpha=flash*.13
     wind.fillStyle='#caeeff';wind.fillRect(0,0,800,1000)
     wind.globalAlpha=flash
     wind.save()
     wind.shadowBlur=17;wind.shadowColor='#9bcbff'
     polygon(wind,'#efffff',[[245,0],[175,100],[194,94],[103,219],[133,210],[62,358],[119,226],[83,238],[181,103],[164,107],[233,0]])
     polygon(wind,'#bde6ff',[[128,175],[67,189],[70,206],[0,252],[65,203],[62,186]])
     wind.restore()
   }
 }

 const snow=kind==='snow', rain=kind==='rain'||storm
 const flower=season==='spring',leaves=season==='fall'
 const count=storm?425:rain?255:snow?174:67
 for(let i=0;i<count;i++){
   const d=rand(),speed=.38+d
   const x0=rand()*1000,y0=rand()*1150
   wind.globalAlpha=.18+.59*d
   if(rain){
     const x=(x0+t*speed*(storm?430:129))%1000-100,y=(y0+t*speed*1000)%1150-90
     const h=12+36*d
     polygon(wind,'#c7e4ffb4',[[x,y],[x+1+d,y],[x+h*(storm?.43:.129),y+h]])
   }else if(snow){
     const x=(x0+speed*37*t)%1000-100+sin(t+i)*23,y=(y0+t*speed*74)%1150-80
     wind.globalAlpha=.42+.52*d
     disk(wind,x,y,1+4*d*d,'#f3fcff')
   }else{
     const x=(x0+t*speed*45-camX*d+1000)%1000-100
     const y=(y0+t*speed*(flower||leaves?35:5))%1150-80+sin(t+i)*20
     if(i%2===0){
       wind.save();wind.translate(x,y);wind.rotate(i+t*2)
       wind.scale(speed,.58+.36*sin(i+t*3))
       polygon(wind,flower?'#ffe9ee':leaves?'#ffc253':'#d6ec8a',[[-7,0],[-2,-4],[7,-2],[4,2],[-1,4]])
       wind.restore()
     }else{
       wind.globalAlpha=.45+.4*sin(i+t*2)
       disk(wind,x,y,d*d*3+.4,dark>.5?'#c3fcff':'#ffe79d')
     }
   }
 }
 wind.globalAlpha=1
}
