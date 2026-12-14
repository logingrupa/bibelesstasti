function scopeSvgIds(svg,scope){
 return svg.replace(/\bid="([^"]+)"/g,'id="'+scope+'$1"')
   .replace(/url\(#([^)]+)\)/g,'url(#'+scope+'$1)')
   .replace(/(href="#)([^"]+)"/g,'$1'+scope+'$2"')
}
function createStage(frame,panel,settings,scope=''){
 const {scene,n}=panel
 const figure=portraits[actors[scene]]||''
 const color=scope+'light'+n
 const art=scopeSvgIds(sceneArt(scene),scope+'s'+n+'-')+scopeSvgIds(figure,scope+'a'+n+'-')
 frame.innerHTML=`<canvas></canvas><svg width="0" height="0"><defs><filter id="${color}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix"/></filter></defs></svg>
 <div class="art" style="filter:url(#${color})">${art}</div><canvas></canvas>`
 const layers=[...frame.querySelectorAll('canvas')]
 const width=Math.min(1152,Math.ceil(frame.clientWidth*Math.min(devicePixelRatio,2)))
 const contexts=layers.map(c=>{
   c.width=width;c.height=Math.round(width*1.25)
   const context=c.getContext('2d')
   context.setTransform(c.width/800,0,0,c.height/1000,0,0)
   return context
 })
 const lighting=frame.querySelector('feColorMatrix')
 let hour,season,weather,animate,time=.9
 function relight(){
   const nextHour=settings.hour??panel.hour
   const nextWeather=settings.weather==='story'?panel.weather:settings.weather
   if(hour===nextHour&&season===settings.season&&weather===nextWeather)return
   hour=nextHour
   season=settings.season
   weather=nextWeather
   animate=makeWorld(...contexts,lighting,n,hour,season,weather)
   animate(time)
 }
 const artSvgs=[...frame.querySelectorAll('.art svg')]
 let running
 const motion=play=>{
   if(play===running)return
   running=play
   for(const svg of artSvgs)play?svg.unpauseAnimations():svg.pauseAnimations()
   frame.classList.toggle('alive',play)
 }
 motion(false)
 relight()
 return {motion,relight,
   paint(t){
     if(!running)return
     time=Math.floor(t*12)/12
     animate(time)
   },
   release(){
     motion(false)
     for(const c of layers)c.width=c.height=0
     frame.replaceChildren()
   }}
}
function sceneDepth(root){
 let target,point,queued,timer
 function reset(){
   cancelAnimationFrame(queued)
   clearTimeout(timer)
   queued=0
   if(!target)return
   target.style.removeProperty('--dx')
   target.style.removeProperty('--dy')
   target.classList.remove('looking')
   target=null
 }
 function paint(){
   queued=0
   if(!target.classList.contains('alive'))return reset()
   const rect=target.getBoundingClientRect()
   const offset=ratio=>Math.max(-1,Math.min(1,ratio*2-1))
   target.style.setProperty('--dx',offset((point.clientX-rect.left)/rect.width))
   target.style.setProperty('--dy',offset((point.clientY-rect.top)/rect.height))
   target.classList.add('looking')
 }
 function aim(event){
   if(!event.isPrimary)return
   const tap=event.pointerType!=='mouse'
   if(tap!==(event.type==='pointerup'))return
   const frame=event.target.closest('.frame')
   const picture=frame&&!event.target.closest('button')&&frame.querySelector('.picture.alive')
   if(picture!==target)reset()
   if(!picture)return
   target=picture
   point=event
   if(!queued)queued=requestAnimationFrame(paint)
   if(tap){
     clearTimeout(timer)
     timer=setTimeout(reset,850)
   }
 }
 root.addEventListener('pointermove',aim)
 root.addEventListener('pointerup',aim)
 root.addEventListener('pointercancel',reset)
 root.addEventListener('pointerout',event=>{
   if(target&&event.pointerType==='mouse'&&!target.parentElement.contains(event.relatedTarget))reset()
 })
 return frame=>{if(frame===target)reset()}
}
function manageStages(root,settings,overlay,progress){
 const frames=[...root.querySelectorAll('.picture')]
 const articles=frames.map(frame=>frame.closest('article'))
 const active=new Map()
 const resetDepth=sceneDepth(root)
 let card
 let ticking=0,painted=0,last=0,elapsed=0
 function tick(now){
   ticking=0
   if(now-last>40){
     elapsed+=Math.min(.07,(now-last)/1000)
     last=now
     for(const view of active.values())view.paint(elapsed)
     card?.view?.paint(elapsed)
   }
   if(!settings.paused&&!document.hidden)ticking=requestAnimationFrame(tick)
 }
 function update(){
   painted=0
   const box=root.getBoundingClientRect()
   const positions=frames.map((frame,i)=>{
     const rect=frame.getBoundingClientRect()
     const distance=Math.max(rect.top-box.bottom,box.top-rect.bottom)
     const article=articles[i].getBoundingClientRect()
     return {frame,i,distance,top:article.top-box.top}
   })
   const covered=card?.viewport.matches(':modal')||(overlay.isConnected&&overlay.offsetWidth>=root.offsetWidth)
   for(const {frame,i,distance} of positions){
     const obscured=distance<0&&positions[i+1]?.top<=1
     if(frame.parentElement.inert!==obscured)frame.parentElement.inert=obscured
   }
   const atEnd=root.scrollTop+root.clientHeight>=root.scrollHeight-1
   const focus=atEnd?positions.at(-1):positions.findLast((p,i)=>!i||p.top<Math.min(box.height*.32,(p.top-positions[i-1].top)*.5))
   progress(focus.i+1)
   const near=positions.filter(p=>p.distance<155).sort((a,b)=>a.distance-b.distance).slice(0,card?5:6)
   for(const [frame,view] of active){
     if(!near.some(p=>p.frame===frame)){
       resetDepth(frame)
       view.release()
       active.delete(frame)
     }
   }
   const play=!settings.paused&&!document.hidden
   let visible=false
   for(const {frame,i,distance} of near){
     if(!active.has(frame))active.set(frame,createStage(frame,panels[i],settings))
     const view=active.get(frame)
     const inView=!covered&&distance<0&&!frame.parentElement.inert
     if(inView){
       visible=true
       view.relight()
     }
     if(!play||!inView)resetDepth(frame)
     view.motion(play&&inView)
   }
   let cardVisible=false
   if(card){
     const pane=card.viewport.getBoundingClientRect()
     const rect=card.picture.getBoundingClientRect()
     const inView=rect.top<pane.bottom&&rect.bottom>pane.top
     cardVisible=inView&&!card.table.classList.contains('reverse-side')
     if(inView&&!card.view)card.view=createStage(card.picture,card.panel,settings,'relic-')
     if(cardVisible)card.view.relight()
     card.view?.motion(play&&cardVisible)
   }
   const run=play&&(visible||cardVisible)
   if(!ticking&&run)ticking=requestAnimationFrame(tick)
   if(ticking&&!run){cancelAnimationFrame(ticking);ticking=0}
 }
 function schedule(){
   if(!painted)painted=requestAnimationFrame(update)
 }
 const paneObserver=new ResizeObserver(schedule)
 function setCard(table,panel,viewport){
   card?.viewport.removeEventListener('scroll',schedule)
   paneObserver.disconnect()
   card?.view?.release()
   card=table?{table,panel,viewport,picture:table.querySelector('.picture')}:null
   if(card){
     viewport.addEventListener('scroll',schedule,{passive:true})
     paneObserver.observe(viewport)
   }
   update()
 }
 function refresh(){
   for(const [frame,view] of active){
     resetDepth(frame)
     view.release()
   }
   active.clear()
   setCard(card?.table,card?.panel,card?.viewport)
 }
 const observer=new IntersectionObserver(schedule,{root,rootMargin:'150px'})
 for(const frame of frames)observer.observe(frame)
 root.addEventListener('scroll',schedule,{passive:true})
 let width=root.clientWidth
 new ResizeObserver(()=>{
   if(width!==root.clientWidth){width=root.clientWidth;refresh()}else schedule()
 }).observe(root)
 document.addEventListener('visibilitychange',schedule)
 update()
 return {update,setCard}
}
