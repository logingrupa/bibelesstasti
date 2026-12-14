const found=new Set()
try{
 const saved=JSON.parse(localStorage.getItem('sogu2-v1')||'[]')
 for(const n of saved)if(discover(n))found.add(n)
}catch{}
function badges(){
 for(const button of reader.querySelectorAll('[data-card]')){
   const n=Number(button.dataset.card)
   const have=found.has(n)
   button.classList.toggle('found',have)
   button.setAttribute('aria-label',(have?'Atvērt kartīti':'Atklāt noslēpumu')+' · '+ref(n))
   button.querySelector('span').textContent=have?'✓':'✦'
 }
}

const suits={
 Vēstnesis:['#675097','#d6cbff','M12 19L4 13 1 4 9 8 12 13 15 8 23 4 20 13ZM3 9L10 13M21 9L14 13'],
 Cilvēki:['#235192','#89dfff','M12 3a4 4 0 1 0 .01 0M4 21Q4 13 12 13T20 21ZM4 6a3 3 0 0 0 1 6M20 6a3 3 0 0 1-1 6'],
 Vieta:['#176455','#7ee9bc','M1 20L10 4 15 12 18 8 23 20ZM6 12L10 10 13 12'],
 Elki:['#743559','#ff9ec1','M3 4L8 7 12 5 16 7 21 4 18 12 16 14 17 21H7L8 14 6 12ZM8 10L11 12M16 10L13 12'],
 Priekšmets:['#954522','#ffc08a','M7 3H17L15 7Q23 11 15 21H9Q1 11 9 7ZM8 7H16M6 13H18'],
 Brīnums:['#966019','#ffde75','M12 1L15 9 23 12 15 15 12 23 9 15 1 12 9 9ZM3 3L6 6M21 3L18 6'],
 Notikums:['#483d90','#bdb2ff','M5 2H19C19 9 12 9 12 12S19 15 19 22H5C5 15 12 15 12 12S5 9 5 2ZM7 6H17M8 19H16']
}
function enamel(type){
 const [band,gem]=suits[type]
 return '--band:'+band+';--gem:'+gem
}
function crest(type){
 return `<span class="crest" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${suits[type][2]}"/></svg></span>`
}
function filigree(){
 const corner='<path d="M1 85V16L16 1H85L61 5H23L5 23V62ZM9 56V28L28 9H58L34 13 13 34ZM7 11L11 7 15 11 11 15Z"/><path d="M18 45Q16 18 45 18Q27 26 18 45ZM19 54L24 36 39 21Q34 42 19 54Z"/>'
 return `<svg class="filigree" viewBox="0 0 360 560" aria-hidden="true">
 <defs><linearGradient id="foil" x2=".8" y2="1"><stop stop-color="#fffad1"/><stop offset=".23" stop-color="#b87526"/><stop offset=".4" stop-color="#fff2ae"/><stop offset=".68" stop-color="#ab6322"/><stop offset="1" stop-color="#ffeba4"/></linearGradient></defs>
 <g fill="url(#foil)" stroke="#6b391c" stroke-width=".6">${['','translate(360) scale(-1 1)','translate(0 560) scale(1 -1)','translate(360 560) scale(-1 -1)'].map(t=>`<g transform="${t} scale(.8)">${corner}</g>`).join('')}</g>
 <path fill="none" stroke="url(#foil)" stroke-width="1.5" d="M36 8H324L352 36V524L324 552H36L8 524V36Z"/>
 <path fill="none" stroke="#ffe299" d="M77 12H283M77 548H283M12 84V480M348 84V480" stroke-dasharray="2 4"/></svg>`
}
const serial=n=>String(n).padStart(2,'0')
function collect(n){
 if(found.has(n))return
 found.add(n)
 try{localStorage.setItem('sogu2-v1',JSON.stringify([...found]))}catch{}
 badges()
}
const cardRim=`<div class="card-rim" aria-hidden="true">
 <i></i><i></i>
 ${repeat(4,i=>`<span style="transform:rotate(${i*90}deg)">${'<i></i>'.repeat(3)}</span>`)}
</div>`
function cardFace({n,type,name,number,about,fact}){
 const panel=panels[n-1]
 return `<div class="turntable">
 <div class="rotor">
 <div class="tcg" style="${enamel(type)}">
 ${scopeSvgIds(filigree(),'front-')}
 <div class="crown">${crest(type)}<h3>${name}</h3><span class="jewel"></span></div>
 <div class="portal ${actors[panel.scene]?'figure':''}"><div class="picture" role="img" aria-label="${panel.alt}"></div></div>
 <div class="ribbon">${type}</div>
 <div class="lore"><p>${about}</p><div class="rule">✧</div>
 <p>${fact}</p></div>
 <div class="imprint"><span>SOĢU 2:${n}</span><b>✦</b><span>${serial(number)} / ${collection.length}</span></div>
 </div>
 ${cardRim}
 <div class="card-back" aria-hidden="true">${scopeSvgIds(judgesBack,'back-')}</div>
 </div>
 <button data-flip aria-pressed="false" aria-label="Apgriezt kartīti · ${name}"></button>
 </div>`
}
function mountCard(pane,item){
 pane.insertAdjacentHTML('beforeend',cardFace(item))
 const table=pane.querySelector('.turntable')
 bindTurn(table)
 stages.setCard(table,panels[item.n-1],pane)
 table.querySelector('[data-flip]').focus({preventScroll:true})
}
const cardView=document.createElement('dialog')
cardView.className='card-view'
$('main').append(cardView)

function openCard(button){
 const {card,preview}=button.dataset
 const item=discover(Number(card||preview))
 if(card)collect(item.n)
 button.focus({preventScroll:true})
 cardView.setAttribute('aria-label',item.name)
 cardView.innerHTML=`<button data-close-card aria-label="Aizvērt kartīti">×</button>`
 cardView.showModal()
 mountCard(cardView,item)
}
function releaseCard(){
 if(cardView.open||!cardView.hasChildNodes())return
 cardView.replaceChildren()
 stages.setCard()
}
function closeCard(){
 cardView.close()
 releaseCard()
}
cardView.onclick=({target})=>{
 if(target===cardView||target.closest('[data-close-card]'))closeCard()
}
cardView.oncancel=event=>{
 event.preventDefault()
 closeCard()
}
cardView.onclose=releaseCard

function thumbnail(card){
 const {n,art,name,number,type}=card
 const portrait=portraits[art]
 const svg=scopeSvgIds(portrait||sceneArt(art),'mini'+n+'-')
 const owns=found.has(n)
 return `<button class="sample${owns?' owned':''}" data-entry="${n}" aria-pressed="false" style="${enamel(type)}">
 <span class="crop ${portrait?'face':''}" aria-hidden="true">${svg}</span>
 <span class="serial">${serial(number)}</span>${owns?'<span class="seal" aria-label="Atklāts">✦</span>':''}
 <span class="label">${name}</span><small>${type}</small></button>`
}
