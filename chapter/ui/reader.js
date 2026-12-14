let current=1
function position(n){
 current=n
 $('#position').textContent=ref(n)
 if(!embedded){
   try{
     const path=location.protocol==='file:'?'#sogu-2-'+n+'-c-'+state.lang:selectionPath(n,state)
     history.replaceState(null,'',path)
   }catch{}
 }
}
function scrollToPanel(n){
 const article=$('#p'+n)
 reader.scrollTop+=article.getBoundingClientRect().top-reader.getBoundingClientRect().top
 position(n)
}
function go(n,keepSheet=false){
 if(!panels[n-1])return
 if(!keepSheet)removeSheet(true)
 scrollToPanel(n)
 stages.update()
}
function syncPause(){
 $('main').classList.toggle('paused',state.paused)
 const button=$('#pause')
 button.textContent=state.paused?'▶':'Ⅱ'
 button.setAttribute('aria-label',state.paused?'Atsākt kustību':'Apturēt kustību')
}
const embedded=window.self!==window.top||getComputedStyle(document.documentElement).getPropertyValue('--background')!==''
function fit(){
 const height=embedded?735:innerHeight-reader.getBoundingClientRect().top
 reader.style.setProperty('--view',height+'px')
 reader.style.height='var(--view)'
}
const start=readSelection(new URL(location.href))
if(start)state.lang=start.lang
book()
badges()
fit()
let width=innerWidth
window.addEventListener('resize',()=>{
 fit()
 if(width!==innerWidth)go(current,true)
 width=innerWidth
})

syncPause()
const initial=start?.n||1
scrollToPanel(initial)
const stages=manageStages(reader,state,sheet,n=>{
 if(n!==current)position(n)
})
if(start?.n)document.fonts.ready.then(()=>go(initial,true))
scheduleClock()
resumeWeather()
document.addEventListener('visibilitychange',syncClock)
window.addEventListener('pageshow',syncClock)
const gear=$('#gear'),menu=$('#gear-menu')
function showMenu(open,restore=false){
 menu.hidden=!open
 gear.setAttribute('aria-expanded',String(open))
 if(restore)gear.focus({preventScroll:true})
}
function dismissOutside({target}){
 if(!menu.hidden&&!target.closest('#tools'))showMenu(false)
 if(sheet.isConnected&&!sheet.contains(target))removeSheet()
}
document.addEventListener('focusin',dismissOutside)
document.addEventListener('click',event=>{
 dismissOutside(event)
 const button=event.target.closest('button')
 if(!button)return
 if(button===gear)return showMenu(menu.hidden)
 if(menu.contains(button))showMenu(false,true)
 if(button.id==='contents')contents()
 if(button.id==='settings')options()
 const d=button.dataset
 if(button.id==='pause'){
   state.paused=!state.paused
   syncPause()
   stages.update()
 }
 if(d.go)go(Number(d.go))
 if(button.id==='album')album()
 if(d.closeSheet!==undefined)removeSheet(true)
 if(d.reveal){
   const active=button.getAttribute('aria-pressed')!=='true'
   button.setAttribute('aria-pressed',String(active))
   document.getElementById(d.reveal).hidden=!active
   button.closest('article').classList.toggle('revealed',active)
 }
 if(d.card||d.preview)openCard(button)
 if(d.entry){
   if(sheet.contains(button))selectEntry(button)
   else explain(button)
 }
 if(d.dismiss!==undefined)dismissTerm(true)
 if(d.share!==undefined)share(Number(d.share))
})
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape'||cardView.open)return
 if(!menu.hidden)showMenu(false,true)
 else if(sheet.isConnected)removeSheet(true)
 else if(activeTerm)dismissTerm(true)
})
document.addEventListener('change',event=>{
 if(!event.target.matches('.lang'))return
 const anchor=$('#p'+current)
 const top=anchor.getBoundingClientRect().top
 state.lang=event.target.value
 syncVerses()
 reader.scrollTop+=anchor.getBoundingClientRect().top-top
 position(current)
 stages.update()
})
