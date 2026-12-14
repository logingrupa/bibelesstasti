function comicLink(n){
 const base=!embedded&&/^https?:$/.test(location.protocol)?location.href:publicURL
 return base?new URL(selectionPath(n,state),base).href:null
}
async function share(n){
 const title=shareTitle(n,panels[n-1]?.title)
 const text=n?verses[state.lang][n-1]:panels[0].beats[0]
 const url=comicLink(n)
 const page=sheet.firstElementChild,verse=current
 const changed=()=>page!==sheet.firstElementChild||verse!==current||cardView.open||!menu.hidden
 const payload={title,text}
 if(url)payload.url=url
 try{
   if(navigator.share){await navigator.share(payload);return}
 }catch(error){if(error.name==='AbortError')return}
 if(changed())return
 const full=[title,text,url].filter(Boolean).join('\n')
 let copied=false
 try{await navigator.clipboard.writeText(full);copied=true}catch{}
 if(changed())return
 showPage(copied?'Nokopēts':'Dalīties',`<p>${url?'Komiksa saite':'Šai kopijai nav publiskas adreses. Vari nosūtīt tekstu.'}</p><textarea aria-label="Kopīgojamais teksts" readonly></textarea>`)
 const area=sheet.querySelector('textarea')
 area.value=full
 area.focus({preventScroll:true})
 area.select()
}
