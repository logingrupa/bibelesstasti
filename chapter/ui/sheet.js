const sheet=document.createElement('aside')
sheet.className='collection-page'
sheet.tabIndex=-1
sheet.setAttribute('aria-labelledby','sheet-title')

function showSheet(title,content){
 sheet.classList.remove('split')
 sheet.innerHTML=`<h2 id="sheet-title">${title}</h2>
 ${content}
 <footer><button data-close-sheet aria-label="Aizvērt">×</button></footer>`
 if(!sheet.isConnected)$('main').append(sheet)
 sheet.focus({preventScroll:true})
 stages.setCard()
}

function removeSheet(restore=false){
 if(!sheet.isConnected)return
 sheet.remove()
 sheet.replaceChildren()
 stages.setCard()
 if(restore)gear.focus({preventScroll:true})
}
function revealEntry(button){
 const list=sheet.querySelector('.registry')
 const bounds=list.getBoundingClientRect()
 const rect=button.getBoundingClientRect()
 if(rect.top<bounds.top+5)list.scrollTop+=rect.top-bounds.top-5
 else if(rect.bottom>bounds.bottom-5)list.scrollTop+=rect.bottom-bounds.bottom+5
}
function selectEntry(button){
 const item=lookup(button.dataset.entry)
 const pane=sheet.querySelector('.card-page')
 sheet.querySelector('[data-entry][aria-pressed=true]')?.setAttribute('aria-pressed','false')
 button.setAttribute('aria-pressed','true')
 sheet.classList.add('split')
 pane.setAttribute('aria-label',item.name)
 pane.replaceChildren()
 pane.scrollTop=0
 if(item.art)mountCard(pane,item)
 else{
   pane.innerHTML=`<div class="annotation">${definition(item)}</div>`
   stages.setCard()
   pane.focus({preventScroll:true})
 }
 revealEntry(button)
}
function filterEntries(){
 const search=sheet.querySelector('input')
 const buttons=[...sheet.querySelectorAll('[data-entry]')]
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
 const forms=Object.create(null)
 for(const [term,key] of terms)(forms[key]??=[]).push(term)
 const keys=buttons.map(b=>fold([b.textContent,...(forms[b.dataset.entry]??[])].join(' ')))
 search.oninput=()=>{
   const q=fold(search.value.trim())
   buttons.forEach((button,i)=>button.hidden=!keys[i].includes(q))
   sheet.querySelector('#no-match').hidden=buttons.some(b=>!b.hidden)
   sheet.querySelector('.registry').scrollTop=0
 }
}
function album(){
 const words=[...glossary].sort((a,b)=>a.name.localeCompare(b.name,'lv'))
 showSheet(`Vārdnīca un kolekcija · ${found.size} / ${collection.length}`,`<div class="sheet-panes">
 <div class="card-page" role="region" tabindex="-1"></div>
 <div class="registry">
 <div class="marks" aria-hidden="true">${collection.map(c=>`<i class="${found.has(c.n)?'lit':''}"></i>`).join('')}</div>
 <p class="collect-hint">Pieskaries ✦ komiksā, lai iegūtu kartīti.</p>
 <input type="search" aria-label="Meklēt vārdnīcā" placeholder="Meklēt vārdu vai kartīti">
 <div class="album">${collection.map(thumbnail).join('')}</div>
 <div class="terms">
 <h3>Vārdnīca</h3>
 ${words.map(g=>`<button aria-pressed="false" data-entry="${g.id}">${g.name}</button>`).join('')}
 </div>
 <p hidden id="no-match" role="status">Nekas nav atrasts.</p></div></div>
 `)
 for(const svg of sheet.querySelectorAll('.crop svg'))svg.pauseAnimations()
 filterEntries()
}
