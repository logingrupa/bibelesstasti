function bindTurn(table){
 const hit=table.querySelector('[data-flip]')
 const rotor=table.querySelector('.rotor')
 const front=rotor.firstElementChild,back=rotor.lastElementChild
 let angle=0,drag
 function pose(yaw,pitch=0){
   const turn=Math.sin(yaw*Math.PI/180)
   const scale=1-.14*Math.abs(turn)
   rotor.style.transform='rotateX('+pitch+'deg) rotateY('+yaw+'deg) scale('+scale+')'
   rotor.style.setProperty('--shine',(50+turn*48)+'%')
 }
 function settle(next){
   angle=next
   const reverse=angle%360!==0
   table.classList.remove('dragging')
   table.classList.toggle('reverse-side',reverse)
   front.setAttribute('aria-hidden',String(reverse))
   back.setAttribute('aria-hidden',String(!reverse))
   hit.setAttribute('aria-pressed',String(reverse))
   pose(angle)
   stages.update()
 }
 hit.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   hit.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,width:table.clientWidth,yaw:angle}
 }
 hit.onpointermove=e=>{
   if(e.pointerId!==drag?.id)return
   const dx=e.clientX-drag.x
   if(!drag.moved&&Math.abs(dx)<6)return
   drag.moved=true
   table.classList.add('dragging')
   drag.yaw=angle+dx*270/drag.width
   pose(drag.yaw,Math.max(-15,Math.min(15,(drag.y-e.clientY)*.18)))
 }
 hit.onpointerup=hit.onpointercancel=hit.onlostpointercapture=e=>{
   if(e.pointerId!==drag?.id)return
   const next=drag.moved?Math.round(drag.yaw/180)*180:angle+180
   drag=null
   settle(e.type==='pointerup'?next:angle)
 }
 hit.onclick=e=>{
   if(e.detail===0)settle(angle+180)
 }
 hit.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     settle(angle+(e.key==='ArrowRight'?180:-180))
   }
 }
}
