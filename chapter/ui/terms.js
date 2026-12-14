const terms=new Map()
function registerTerms(key,forms){
 for(const form of forms.split('|'))terms.set(form.toLowerCase(),key)
}
const aliases={
 1:'Tā Kunga eņģeli|eņģelis|eņģeli|eņģeļa',
 3:'slazda|slazdu',
 4:'Israēla bērni|Israēla bērniem|Israēla bērnus|Israēla|Israēlu|Israēlam|izraēlieši|tauta|tautā',
 5:'Bohimā|Bohimu',6:'Jozuas|Jozuu',7:'Jardanas|Jordānas|Jordānai|Jordānu',
 9:'Timnat-Herā|Timnat-Heremā',10:'jauna paaudze|paaudzi|paaudzes',
 11:'baaliem|baali',13:'aštartēm|aštartes',14:'labību|labības',
 16:'soģi|soģiem|soģus|soģa',20:'Savu derību|Manu derību|derības',22:'Manu ceļu|Tā Kunga ceļus|pārbaudījums',
 gilgala:'Gilgalas|Gilgalā',kungs:'Tā Kunga|Tam Kungam|To Kungu',
 vecaji:'vecajiem|vecajus',altaris:'altāri|altāriem|altārus|altāra'
}
for(const {n,name} of collection)registerTerms(n,name+'|'+aliases[n])
for(const {id,name} of glossary)registerTerms(id,name+'|'+aliases[id])
const dictionaryPattern=new RegExp('(?<![\\p{L}\\p{M}-])(?:'+
 [...terms.keys()].sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}\\p{M}-])','giu')
function linkTerms(element,text){
 const fragment=document.createDocumentFragment()
 let offset=0
 for(const match of text.matchAll(dictionaryPattern)){
   const word=match[0]
   const key=terms.get(word.toLowerCase())
   const button=document.createElement('button')
   button.className='term'
   button.dataset.entry=key
   button.textContent=word
   button.setAttribute('aria-expanded','false')
   fragment.append(text.slice(offset,match.index))
   offset=match.index+word.length
   const punctuation=text.slice(offset).match(/^[.,!?:;”"]+/)?.[0]
   if(punctuation){
     const group=document.createElement('span')
     group.className='punctuated'
     group.append(button,punctuation)
     fragment.append(group)
     offset+=punctuation.length
   }else fragment.append(button)
 }
 fragment.append(text.slice(offset))
 element.replaceChildren(fragment)
}

function lookup(key){
 return glossary.find(g=>g.id===key)||discover(Number(key))
}
function definition(item){
 return `<div role="status"><strong>${item.name}</strong><p>${item.about}</p></div>`
}
let activeTerm
function dismissTerm(restore=false){
 if(!activeTerm)return
 const button=activeTerm
 activeTerm=null
 button.setAttribute('aria-expanded','false')
 button.removeAttribute('aria-controls')
 $('#explanation').remove()
 if(restore)button.focus({preventScroll:true})
 stages.update()
}
function explain(button){
 const same=activeTerm===button
 const before=button.getBoundingClientRect().top
 dismissTerm()
 if(!same){
   const item=lookup(button.dataset.entry)
   const note=document.createElement('aside')
   note.id='explanation'
   note.className='annotation'
   note.setAttribute('aria-label',item.name)
   note.innerHTML=`<button data-dismiss aria-label="Aizvērt skaidrojumu">×</button>
    ${definition(item)}
    ${item.art?'<button data-preview="'+item.n+'">Apskatīt kartīti →</button>':''}`
   const anchor=button.closest('.quotation')||button.closest('.beat,blockquote')
   anchor.after(note)
   activeTerm=button
   button.setAttribute('aria-expanded','true')
   button.setAttribute('aria-controls',note.id)
 }
 const bounds=reader.getBoundingClientRect()
 const change=button.getBoundingClientRect().top-before
 if(reader.scrollTop>0)reader.scrollTop+=change
 if(same)return
 const rect=$('#explanation').getBoundingClientRect()
 if(rect.bottom>bounds.bottom)reader.scrollTop+=Math.min(rect.bottom-bounds.bottom+16,rect.top-bounds.top-8)
 stages.update()
}
reader.addEventListener('toggle',event=>{
 if(!event.target.open&&event.target.contains(activeTerm))dismissTerm()
},true)
