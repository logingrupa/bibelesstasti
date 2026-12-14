const viewpoint=n*2.39
function cumulus(){
 const lit=blend('#fffbed',p[2],Math.max(dark,cover))
 const shade=blend('#a1c9de',p[1],.28+dark*.67)
 seed=726+n*37
 const cloud=(x,y,w,h)=>{
   land.save()
   land.translate(x-camX*.034,y-camY*.034)
   land.scale(w/300,h/130)
   const clumps=[]
   for(let i=0;i<38;i++){
     const a=rand()*280,b=sin(a/280*PI),r=(.15+b)*rand()*50+8
     clumps.push([a,-b*(37+rand()*39)+10,r])
   }
   for(const [a,b,r] of clumps){
     disk(land,a,b-5,r+1,lit)
     for(let j=0;j<4;j++)disk(land,a+(rand()-.5)*r*1.7,b-r*.78,rand()*r*.33,lit)
   }
   land.fillStyle=lit
   land.fillRect(22,-40,250,42)
   land.globalAlpha=.62
   for(const [a,b,r] of clumps){
     disk(land,a-3,b+15,r*.83,shade)
     for(let i=0;i<6;i++)disk(land,a+(rand()-.5)*r*1.52,b-r*.55+rand()*12,r*(.09+.18*rand()),shade)
   }
   land.globalAlpha=.57
   for(let i=0;i<40;i++){
     const a=rand()*340-20,b=rand()*33-6
     polygon(land,i%3===0?lit:shade,[[a-64,b+6],[a,b-6],[a+80,b-4],[a+13,b+1]])
   }
   land.restore()
 }
 cloud(-154,175,236,93)
 cloud(427,87,565,158)
 cloud(217,222,386,87)
 cloud(-75,268,168,41)
 cloud(527,263,338,59)
 if(cover>.38)cloud(-115,125,530,184)
}
function paintedValley(){
 seed=491+n*29
 const icy=season==='winter'||weather==='snow'
 const gold=blend(p[9],p[3],.24)
 const tint=blend(p[5],p[8],.28)
 const riverColor=blend('#51accc',p[5],.15+dark*.8)
 function ridge(n,edges){
   const tone=p[4+Math.min(3,n)]
   const surface=stops(land.createLinearGradient(0,245+n*67,0,500+n*70),[tone,blend(tone,p[3],.6)])
   const line=[]
   for(let i=1;i<edges.length;i++){
     const [a,b]=edges[i-1],[u,v]=edges[i]
     for(let j=a;j<u;j+=3){
       const f=(j-a)/(u-a)
       const h=b+(v-b)*f+46*sin(j*.009+viewpoint+n)+sin(f*PI)*(10*sin(j*.074)+4*cos(j*.16))+rand()*5
       line.push([j-camX*(n+1)*.059,h-camY*(n+1)*.039])
     }
   }
   land.save()
   polygon(land,surface,[...line,[955,820],[-115,820]])
   land.clip()
   const highlight=blend(tone,gold,icy?.7:.33),shadow=blend(tone,p[8],.23)
   for(let i=0;i<line.length-10;i+=2){
     const [u,v]=line[i],[x,y]=line[i+8]
     const length=12+rand()*65
     const dx=(u<200?-1:1)*length*(.23+rand()*.78)
     const sunSide=(y-v)*(200-u)>0
     land.globalAlpha=.23+rand()*.37
     polygon(land,sunSide?highlight:shadow,[[u,v-1],[x,y-2],[x+dx,y+length*.59],[u+dx*.5,v+length]])
     if(icy&&v<396)polygon(land,'#fcffff',[[u,v-4],[x,y-4],[x-8,y+12+rand()*24],[u+3,v+8]])
   }
   for(let i=0;i<630;i++){
     const [u,v]=line[Math.floor(rand()*line.length)],z=rand()*120
     land.globalAlpha=rand()*.43
     disk(land,u,v+z,rand()*6+.6,i%2?tone:highlight)
   }
   land.restore()
 }
 ridge(0,[[-70,235],[28,275],[76,296],[122,342],[203,367],[265,328],[363,266],[439,303],[560,224],[900,308]])
 ridge(1,[[-70,302],[11,312],[64,361],[110,365],[188,397],[287,364],[374,339],[465,317],[700,310],[900,245]])
 const bank=t=>[184+sin(18*t-1.6)*(12+137*t)+t*18-camX*t*.32,393+300*t-camY*t*.31]
 const right=[],left=[]
 for(let i=0;i<=200;i++){
   const t=i/200,[x,y]=bank(t),w=3+pow(t,1.3)*38+rand()*3
   right.push([x+w,y]);left.unshift([x-w,y])
 }
 polygon(land,stops(land.createLinearGradient(0,400,0,620),[p[9],riverColor,p[9]]),right.concat(left))
 for(let i=0;i<155;i++){
   const t=rand(),[x,y]=bank(t)
   land.fillStyle=i%3===0?gold:p[9]
   land.fillRect(x+(rand()-.5)*t*54,y,1+rand()*16*t,1+rand())
 }
 ridge(2,[[-75,346],[-6,374],[40,411],[71,440],[113,472],[171,494],[220,517],[297,465],[395,422],[664,356],[904,339]])
 for(let i=0;i<145;i++){
   const x=rand()*123-18,y=413+x*.6+rand()*49
   const w=4+rand()*9,h=4+rand()*8
   land.fillStyle=tint;land.fillRect(x,y,w,h)
   land.fillStyle=blend(gold,p[6],.15);land.fillRect(x+w*.58,y,w*.55,h)
   land.fillStyle=p[9];land.fillRect(x-1,y-2,w*1.25,2)
   land.fillStyle=p[8];land.fillRect(x+w*.7,y+h*.45,w*.17,h*.55)
 }
 for(let n=0;n<3;n++){
   const line=[]
   for(let x=-90;x<=900;x+=4)line.push([x,505+41*n+43*sin(x*.016+viewpoint+n*.51)+rand()*8])
   const hillside=blend(p[6],p[7],.28*n)
   polygon(land,hillside,line.concat([[900,810],[-90,810]]))
   for(let i=0;i<480;i++){
     const [u,v]=line[Math.floor(rand()*139)]
     const x=u+rand()*7,y=v+rand()**2*42,h=(rand()+.17)*(6+n*4)
     if(i%11===0){
       land.fillStyle=tint
       land.beginPath();land.ellipse(x,y-h,h*.28,h*1.5,0,0,2*PI);land.fill()
     }else{
       disk(land,x,y,h*.44,tint)
       disk(land,x+2,y-h*.33,h*.32,hillside)
       land.fillStyle=gold+'88';land.fillRect(x+2,y-h*.58,2,1.3)
     }
   }
 }
 const glow=stops(land.createRadialGradient(lightX,lightY,20,lightX,lightY,335),[gold+'9a',gold+'00'])
 land.fillStyle=glow;land.fillRect(0,204,630,550)
}
function lowSun(){return (n===8||n===23)&&altitude>=0&&altitude<.25}
function sky(){
 seed=414
 const ctx=land
 ctx.fillStyle=stops(ctx.createLinearGradient(0,0,0,430),p.slice(1,4))
 ctx.fillRect(0,0,800,1000)
 const x=lightX,y=lightY
 if(dark>0){
   for(let i=0;i<870;i++){
     let u=rand()*800,v=i<440?rand()*362:290-u*.53+(rand()+rand()-1)*120
     ctx.globalAlpha=dark*rand()*(1-.86*cover)
     disk(ctx,u,v,rand()**4*1.6+.4,'#dbedff')
     if(i%42===0)polygon(ctx,'#ffffff',[[u-1,v],[u,v-7],[u+1,v],[u,v+7]])
   }
 }
 ctx.globalAlpha=lowSun()?0:1-cover*.96
 const moon=altitude<0
 const glow=stops(ctx.createRadialGradient(x,y,15,x,y,moon?190:310),moon?['#a4efffbc','#578dfb49','#179cec00']:['#ffffcc',blend('#ffcb5a','#ffeeb3',day)+'99','#ff904400'])
 ctx.fillStyle=glow;ctx.fillRect(0,0,800,640)
 if(!moon)for(let i=0;i<30;i++){
   let edge=rand()*1400-600
   polygon(ctx,'#fff4b211',[[x,y],[edge,-10],[edge+rand()*60,-10]])
 }
 if(moon){
   disk(ctx,x,y,44,'#e1faff')
   disk(ctx,x+3,y-2,40,'#bde6ff')
   const marks=[[-13,-11,11],[14,17,9],[4,21,6],[-19,7,5],[9,-19,8],[21,-8,4],[25,10,3]]
   for(const [a,b,r] of marks){
     disk(ctx,x+a,y+b,r,'#82c4f16e')
     disk(ctx,x+a+2,y+b+1,r*.79,'#c7e9f98a')
   }
 }else{
   disk(ctx,x,y,56-day*14,'#fffadc')
   disk(ctx,x,y,49-day*14,'#ffffed')
 }
 ctx.globalAlpha=1
 cumulus()
}
function vertex(x,y,d){return [(x-400)*d,(y-370)*d,d]}
const camX=sin(n*3)*52,camY=cos(n)*14,camZ=-.03*(n%4)
function project([x,y,z]){
 const f=1/(z-camZ)
 return [400+(x-camX)*f,370+(y-camY)*f]
}
function pilgrims(){
 seed=938
 const ground=(x,y)=>project(vertex(x,y,1/(.4+(y-590)*.00165)))
 const road=t=>[211-145*t+sin(t*12-.6)*(37+67*t),582+465*t]
 const ridge=[]
 for(let i=-12;i<=90;i++){
   const x=i*9
   ridge.push(ground(x,594+sin(x*.024)*17+abs(x-175)*.32+rand()*12))
 }
 polygon(land,p[7],ridge.concat([[920,1100],[-180,1100]]))
 const near=[],far=[]
 for(let i=0;i<=120;i++){
    const t=i/120,[x,y]=road(t)
    const w=4+82*t*t+rand()*3
    near.push(ground(x+w,y));far.unshift(ground(x-w,y))
 }
 polygon(land,stops(land.createLinearGradient(0,570,0,1020),[p[5],p[9],p[6]]),[...near,...far])
 for(let i=0;i<460;i++){
   const t=rand(),[x,y]=road(t),w=4+82*t*t
   const [u,v]=ground(x+(rand()-.5)*w*2,y+rand()*3)
   polygon(land,p[7]+'70',[[u,v],[u+rand()*25*t,v],[u-3,v-3*t]])
 }
 for(let j=0;j<28;j++){
   let t=Math.pow(j/28,1.43),[x,y]=road(t)
   let [u,v]=ground(x+(rand()-.5)*60*t,y)
   let h=(10+84*t)*(.68+.45*rand()),w=h*.21
   const c=p[8]
   polygon(land,p[8]+'66',[[u-w,v],[u+w,v],[u-2*w,v+h*.45]])
   polygon(land,c,[[u-w,v-h*.1],[u-w*.66,v-h*.71],[u,v-h*.9],[u+w*.68,v-h*.7],[u+w,v-h*.1]])
   disk(land,u,v-h*.87,h*.118,c)
   polygon(land,p[9],[[u-w,v-h*.1],[u-w*.66,v-h*.72],[u,v-h*.82],[u-w*.44,v-h*.65]])
   land.fillStyle=c
   for(let s of [-1,1])land.fillRect(u+s*.43*w-.11*w,v-h*.2,.25*w,h*.2)
   if(dark>.2&&j%3===0){
    const glow=land.createRadialGradient(u+w,v-h,0,u+w,v-h,4+w*2)
    land.fillStyle=stops(glow,['#ffeb99','#ff7b2244','#ff762000']);land.fillRect(u-40,v-h-47,99,94)
    disk(land,u+w,v-h,1+w*.13,'#fff7b2')
   }
   if(j%6===2){
    land.fillRect(u+w,v-h*1.23,Math.max(1,w*.12),h*1.23)
    polygon(land,p[6],[[u+w,v-h*1.23],[u+w*3.1,v-h*1.4],[u+w*2.7,v-h*1.19],[u+w*3,v-h*1.13],[u+w,v-h*.99]])
   }
 }
 const bank=[]
 for(let i=0;i<=60;i++){
    const x=i*10-90,y=843+118*sin(x*.01)+rand()*21
    bank.push(ground(x,y))
 }
 polygon(land,p[8],bank.concat([[590,1300],[-250,1300]]))
 for(const [u,v] of bank)for(let s=0;s<4;s++){
   const h=10+rand()*57
   polygon(land,p[8],[[u-3,v+16],[u+8,v+16],[u-10+rand()*42,v-h]])
 }
}
function grove(){
 seed=931
 const spring=season==='spring',fall=season==='fall',winter=season==='winter'
 const leaves=spring?['#c63457','#ffd5c1','#fff1e0']:fall?['#9c242a','#ff6d17','#ffd83c']:['#234442','#697b49','#ffcf69']
 const colors=leaves.map(c=>blend(c,p[7],dark*.65+cover*.27))
 land.save()
 land.translate(-camX*.33,-camY*.32)
 function branch(x,y,angle,size,depth){
   const u=x+cos(angle)*size,v=y+sin(angle)*size,w=size*.07
   polygon(land,p[8],[[x-w,y],[x+w,y+2],[u+w*.6,v],[u-w*.7,v]])
   if(winter||weather==='snow')polygon(land,p[9]+'bd',[[x-w,y],[u-w*.7,v],[x-w*.68,y+3]])
   if(depth>0){
     branch(u,v,angle-.18-rand()*.52,size*(.58+rand()*.21),depth-1)
     branch(u,v,angle+.19+rand()*.6,size*(.63+rand()*.17),depth-1)
   }else if(!winter){
     for(let i=0;i<17;i++){
       const a=rand()*6.28,dx=rand()*28,dy=rand()*21
       const m=u+cos(a)*dx,n=v+sin(a)*dy
       const color=colors[i<8?0:i<14?1:2]
       if(spring)disk(land,m,n,2+rand()*5,color)
       else polygon(land,color,[[m,n],[m+6,n-7],[m+13,n-8],[m+8,n-2]])
     }
   }
 }
 branch(-53,705,-1.12,97,5)
 branch(-30,663,-.73,82,4)
 land.restore()
}
function landscape(){
 sky()
 land.save()
 if([4,8,11,16,19,21].includes(n)){land.translate(800,0);land.scale(-1,1)}
 paintedValley()
 land.restore()
 if(lowSun()){
   const x=n===8?523:375
   land.globalAlpha=1-cover
   disk(land,x,396,76,p[9])
   land.globalAlpha=1
 }
 land.fillStyle=stops(land.createLinearGradient(0,120,0,660),[p[3]+'00',p[3]+'1c',p[3]+'4f',p[3]+'08',p[3]+'00'])
 land.fillRect(0,120,800,560)
 if(weather==='mist'||weather==='snow'){
   const mist=blend('#edf9ff','#a2b9ec',dark)
   land.globalAlpha=weather==='mist'?.81:.33
   land.fillStyle=stops(land.createLinearGradient(0,180,0,770),[mist+'00',mist+'ff',mist+'ef',mist+'00'])
   land.fillRect(0,100,800,760);land.globalAlpha=1
 }
 land.fillStyle=stops(land.createLinearGradient(0,604,0,1000),[p[7]+'00',p[7],p[8]])
 land.fillRect(0,604,800,396)
 if(n===6||n===16)pilgrims()
 if([1,6,9,10,15,22].includes(n))grove()
}
