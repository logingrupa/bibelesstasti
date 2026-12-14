const $=s=>document.querySelector(s)
const reader=$('#reader')
const translations={lv:'Latviešu · manuskripts',kjv:'English · KJV',web:'English · WEB'}
const state={autoSeason:true,autoWeather:true,weather:'story',live:true,...readClock(),lang:'lv',
 paused:matchMedia('(prefers-reduced-motion: reduce)').matches}
const shareIcon=$('#gear-menu [data-share] svg').outerHTML
const discover=n=>collection.find(card=>card.n===n)
const ref=n=>'Soģu 2:'+n
function scriptLines({beats,scene}){
 return beats.map((text,i)=>{
   if(/^["“][^"“”]+["”]$/.test(text)){
     const label=scene==='camp'?'<small>Dievs</small>':''
     return `<div class="quotation">${label}<p class="beat">${text}</p></div>`
   }
   const kind=i===0&&text.length<=75?'accent':''
   return `<p class="beat ${kind}">${text}</p>`
 })
}
function discoveryButton({n,discovery}){
 if(!discovery)return ''
 const [question,answer]=discovery
 return `<button data-reveal="hint${n}" aria-pressed="false" aria-controls="hint${n}">${question}</button>
 <p class="hint" role="status" id="hint${n}" hidden>${answer}</p>`
}
function panelMarkup(panel){
 const {n,alt,scene}=panel
 const lines=scriptLines(panel)
 const split=({child:1,judge:2,fork:2})[scene]??0
 const wrap=[5,9,11,14,19].includes(n)
 const layout=split?'spread':wrap?'vignette':[2,4,6,8,13,15,18,21].includes(n)?'reverse':''
 const kind=actors[scene]?'portrait':'vista'
 const frame=`<div class="frame">
 <div role="img" aria-label="${alt}" class="picture"></div>
 ${n===1?'<div class="title"><small>SOĢU GRĀMATA · 2. NODAĻA</small><h1>Asaru<br>ieleja</h1></div>':''}
 ${discoveryButton(panel)}
 ${discover(n)?`<button class="secret" data-card="${n}"><span>✦</span></button>`:''}
 </div>`
 const lead=n===1?`<div class="words opening"><p class="epigraph">${epigraph}</p>${lines.shift()}</div>`:''
 const opening=split?'<div class="words opening">'+lines.slice(0,split).join('')+'</div>':''
 return `<article id="p${n}" class="${kind} ${scene} ${layout}" data-n="${n}">
 ${opening}${wrap?'':frame}${lead}
 <div class="words closing">
 ${wrap?frame:''}${lines.slice(split).join('')}
 <div class="source">
 <details><summary>${ref(n)}</summary><blockquote></blockquote></details>
 <button data-share="${n}" aria-label="Dalīties ar ${n}. pantu">${shareIcon}</button></div>
 </div></article>`
}
function syncVerses(){
 if(activeTerm?.closest("details"))dismissTerm()
 reader.querySelectorAll('article blockquote').forEach((quote,i)=>{
   if(state.lang==='lv')linkTerms(quote,verses.lv[i])
   else quote.textContent=verses[state.lang][i]
   quote.lang=state.lang==='lv'?'lv':'en'
 })
}
function chapterEnding(){
 const path=['Ļaudis aizmirst Dievu','uzbrūk laupītāji','ļaudis sauc palīgā','Dievs sūta soģi','iestājas miers','soģis nomirst','ļaudis atkal pielūdz elkus']
 const questions=[
   ['Kāds bija slazds, par kuru brīdināja eņģelis?',
    'Sākumā ļaudis nenojauca altārus. Vēlāk paši pie tiem pielūdza svešus dievus.',
    'Pirms seko citiem, padomā, kur tas tevi aizvedīs.'],
   ['Ko ļaudis varēja darīt pēc soģa nāves?',
    'Viņi varēja turēt solījumu un pielūgt tikai savu Dievu.',
    'Solījums jātur arī tad, kad neviens neatgādina.'],
   ['Ko tu teiktu, ja draugi apsmietu klasesbiedru?',
    '“Lieciet viņu mierā!” Tad es apsēstos viņam blakus.',
    'Tu vari aizstāvēt kādu arī tad, ja pārējie smejas.']
 ]
 return `<section id="end" aria-labelledby="ending-title">
   <h2 id="ending-title">Un tad viss sākas no jauna.</h2>
   <ol>${path.map(step=>`<li>${step}</li>`).join('')}</ol>
   ${questions.map(([question,example,lesson])=>`<details>
     <summary>${question}</summary>
     <div><p><strong>Piemērs</strong> ${example}</p>
     <p><strong>Mācība</strong> ${lesson}</p></div>
   </details>`).join('')}
 </section>`
}
function revealAnswer(event){
 if(!event.target.open)return
 const answer=event.target.getBoundingClientRect()
 const view=reader.getBoundingClientRect()
 if(answer.bottom>view.bottom)reader.scrollTop+=Math.min(answer.bottom-view.bottom+12,Math.max(0,answer.top-view.top))
}
function book(){
 const html=parts.map(([start,name],i)=>{
   const end=(parts[i+1]?.[0]??24)-1
   return `<section aria-label="${name}">${panels.slice(start-1,end).map(panelMarkup).join('')}</section>`
 }).join('')
 reader.innerHTML=html+chapterEnding()
 $('#end').addEventListener('toggle',revealAnswer,true)
 for(const line of reader.querySelectorAll('.beat'))linkTerms(line,line.textContent)
 syncVerses()
}
function selectLang(){
 return '<select aria-label="Bībeles tulkojums" class="lang">'+
  Object.entries(translations).map(([id,title])=>`<option value="${id}" ${state.lang===id?'selected':''}>${title}</option>`).join('')+'</select>'
}
