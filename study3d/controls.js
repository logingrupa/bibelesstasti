const keys={
  KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],
  KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]
}

function pointer(target,start,move,stop){
  let id
  function cancel(){
    if(id===undefined)return
    if(target.hasPointerCapture(id))target.releasePointerCapture(id)
    id=undefined
    stop()
  }
  target.onpointerdown=e=>{
    if(e.button!==0)return
    if(id!==undefined){
      if(target.tagName==='CANVAS')cancel()
      return
    }
    id=e.pointerId
    target.setPointerCapture(id)
    start(e)
  }
  target.onpointermove=e=>{if(id===e.pointerId)move(e)}
  target.onpointerup=target.onpointercancel=target.onlostpointercapture=e=>{
    if(id===e.pointerId)cancel()
  }
  return cancel
}

export function controls(canvas,stick,angle,redraw,enabled){
  let origin,startAngle
  const stopOrbit=pointer(canvas,e=>{
    origin=e.clientX
    startAngle=angle.valueAsNumber
    canvas.focus({preventScroll:true})
  },e=>{
    if(!canvas.clientWidth)return
    const degrees=startAngle-(e.clientX-origin)*230/canvas.clientWidth
    angle.value=((degrees+180)%360+360)%360-180
    redraw()
  },()=>{})
  angle.oninput=redraw

  let x=0,y=0,box
  function steer(e){
    if(!enabled())return
    const dx=e.clientX-box.x-box.width/2,dy=e.clientY-box.y-box.height/2
    const radius=box.width*.31
    const scale=Math.max(radius,Math.hypot(dx,dy))
    x=dx/scale
    y=dy/scale
    if(Math.hypot(x,y)<.1)x=y=0
    stick.firstElementChild.style.transform='translate('+x*radius+'px,'+y*radius+'px)'
  }
  const stopStick=pointer(stick,e=>{
    box=stick.getBoundingClientRect()
    steer(e)
  },steer,()=>{
    x=y=0
    stick.firstElementChild.style.transform=''
  })

  const held=new Set()
  window.addEventListener('keydown',e=>{
    if(!enabled()||!Object.hasOwn(keys,e.code)||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
    if(e.target.isContentEditable||e.target.closest('input,textarea,select,button,summary'))return
    if(e.code.startsWith('Arrow'))e.preventDefault()
    if(!e.repeat)held.add(e.code)
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  function clear(){
    held.clear()
    stopStick()
    stopOrbit()
  }
  window.addEventListener('blur',clear)
  return {clear,read(){
    let dx=x,dy=y
    for(const key of held){
      dx+=keys[key][0]
      dy+=keys[key][1]
    }
    return {dx,dy}
  }}
}
