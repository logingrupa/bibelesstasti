import {stage} from './stage.js'
import {controls} from './controls.js'
import {walker} from './walk.js'

const $=s=>document.querySelector(s)
const glass=$('#scene'),canvas=$('#model'),air=$('#air'),sky=$('#valley')
const orbit=$('#orbit'),zoom=$('#zoom'),weather=$('#weather')
const fig=$('#judge svg')
let draw,failed=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true
let mode='toon',time=0,last=0,raf=0,paint
try{
  draw=stage(canvas)
}catch(error){
  console.warn(error)
  failed=true
  $('#fallback').hidden=false
}

const actor=walker()
const stick=$('#stick')
let widening=false,steering=false
const redraw=()=>{if(!playing)show()}
const active=()=>mode==='toon'&&!failed&&visible&&!document.hidden&&playing
const input=controls(canvas,stick,orbit,redraw,active)

function advance(dt,angle){
  const {dx,dy}=input.read()
  if(!steering&&(dx||dy))widening=true
  steering=Boolean(dx||dy)
  if(widening){
    zoom.value=Math.max(0,zoom.valueAsNumber-250*dt)
    widening=zoom.valueAsNumber>0
  }
  actor.update(dt,dx,dy,angle)
}

function show(dt=0){
  if(!visible||document.hidden)return
  if(mode==='toon'){
    const angle=orbit.valueAsNumber*Math.PI/180
    if(dt)advance(dt,angle)
    draw?.(time,angle,zoom.valueAsNumber/100,weather.value,actor)
  }else{
    if(!paint){
      for(const c of [sky,air]){c.width=800;c.height=1000}
      paint=makeWorld(sky.getContext('2d'),air.getContext('2d'),{setAttribute(){}},18,9,'summer','sun')
    }
    paint(mode==='current'?Math.floor(time*12)/12:time)
  }
}

function tick(now){
  const dt=last?Math.min(.067,(now-last)/1000):0
  time+=dt
  last=now
  show(dt)
  raf=requestAnimationFrame(tick)
}

function sync(){
  cancelAnimationFrame(raf)
  last=0
  input.clear()
  steering=false
  stick.hidden=failed
  stick.inert=!active()
  const play=playing&&visible&&!document.hidden&&(!failed||mode!=='toon')
  $('#pause').textContent=playing?'Apturēt':'Atskaņot'
  if(play&&mode!=='toon')fig.unpauseAnimations();else fig.pauseAnimations()
  show()
  if(play)raf=requestAnimationFrame(tick)
}

function select(name){
  mode=glass.dataset.mode=name
  const toon=name==='toon'
  $('#judge').hidden=toon
  $('#three').hidden=!toon
  $('#settings').hidden=!toon||failed
  $('#weatherRow').hidden=!toon||failed
  $('#pause').hidden=toon&&failed
  $('#rate').hidden=toon
  $('#rate').textContent=name==='current'?'12 soļi sekundē · putni priekšplānā':'Ekrāna ritms · putni aiz soģa'
  for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(name===b.dataset.mode))
  sync()
}

document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>select(b.dataset.mode))
$('#pause').onclick=()=>{
  playing=!playing
  sync()
  if(active())canvas.focus({preventScroll:true})
}
$('#home').onclick=()=>{
  input.clear()
  actor.reset()
  widening=steering=false
  zoom.value=zoom.defaultValue
  orbit.value=orbit.defaultValue
  canvas.focus({preventScroll:true})
  show()
}
zoom.oninput=()=>{widening=false;redraw()}
weather.onchange=redraw
new ResizeObserver(()=>show()).observe(glass)
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(glass)
select('toon')
