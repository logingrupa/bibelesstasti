function showPage(title,html){
 showSheet(title,'<div class="sheet-body">'+html+'</div>')
}
function contents(){
 showPage('Asaru ieleja',`
 ${parts.map(([n,name,intro],i)=>{
    const count=(parts[i+1]?.[0]||24)-n
    return `<h3>${name}</h3><p>${intro}</p><div class="jump">${Array.from({length:count},(_,j)=>`<button data-go="${n+j}" aria-current="${current===n+j}">${n+j}</button>`).join('')}</div>`
 }).join('')}
 `)
}
function syncOptions(){
 if(!$('#clock'))return
 showHour()
 for(const [id,auto] of [['season',state.autoSeason],['weather',state.autoWeather]]){
   const select=$('#'+id)
   const value=state[id]
   const label=auto?'Auto · '+select.querySelector('[value="'+value+'"]').textContent:'Automātiski'
   if(select.options[0].textContent!==label)select.options[0].textContent=label
   select.value=auto?'auto':value
 }
 $('#local-weather').hidden=!state.autoWeather
 const locate=$('#locate')
 const available=canLocate()
 if(document.activeElement===locate&&weatherRequest)$('#weather').focus({preventScroll:true})
 locate.disabled=!!weatherRequest
 locate.hidden=!available||(!!weatherDue&&!weatherError)
 locate.textContent=weatherError?'Mēģināt vēlreiz':'Izmantot manu atrašanās vietu'
 let message='Lai redzētu vietējos laikapstākļus, atļauj noteikt atrašanās vietu.'
 if(!available)message='Šeit nevar noteikt atrašanās vietu. Laikapstākļi atbilst stāstam.'
 else if(weatherRequest)message='Ielādē vietējos laikapstākļus…'
 else if(weatherError)message=weatherError+' Laikapstākļi atbilst stāstam.'
 else if(weatherDue)message='Komikss pārbauda vietējos laikapstākļus ik pēc 30 minūtēm.'
 if($('#weather-status').textContent!==message)$('#weather-status').textContent=message
 $('#weather-info').hidden=!available
}
function showHour(){
 $('#live').checked=state.live
 const minutes=Math.round((state.hour??panels[current-1].hour)*60)
 $('#clock').value=minutes
 $('#hour').textContent=state.hour===null?'Pēc stāsta':new Date(minutes*60000).toISOString().slice(11,16)
 $('#live-label').textContent=state.zone==='Europe/Riga'?'Sekot Rīgas laikam':'Sekot vietējam laikam'
}
function options(){
 showPage('Ainas iestatījumi',`<small>${ref(current)}</small>
 <label class="version translation">Pantu tulkojums ${selectLang()}</label>
 <hr><label>Diennakts laiks <output id="hour"></output>
 <input id="clock" type="range" min="0" max="1439" step="1"></label>
 <label class="follow"><input id="live" type="checkbox"> <span id="live-label"></span></label>
 <label class="version">Gadalaiks <select id="season"><option value="auto">Auto</option><option value="spring">Pavasaris</option><option value="summer">Vasara</option><option value="fall">Rudens</option><option value="winter">Ziema</option></select></label>
 <label class="version">Laikapstākļi <select id="weather"><option value="auto">Auto</option><option value="story">Pēc stāsta</option><option value="sun">Skaidrs</option><option value="cloud">Mākoņains</option><option value="mist">Migla</option><option value="rain">Lietus</option><option value="storm">Negaiss</option><option value="snow">Sniegs</option></select></label>
 <div id="local-weather">
 <p id="weather-status" role="status"></p>
 <p id="weather-info"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a> saņems tavas aptuvenās koordinātas. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a></p>
 <button id="locate"></button></div>
 <button id="reset">Pēc stāsta</button>`)
 syncOptions()
 let next
 $('#live').onchange=e=>{state.live=e.target.checked;syncClock()}
 $('#clock').oninput=e=>{
   state.live=false
   state.hour=Number(e.target.value)/60
   scheduleClock()
   showHour()
   cancelAnimationFrame(next)
   next=requestAnimationFrame(stages.update)
 }
 $('#season').onchange=e=>{
   state.autoSeason=e.target.value==='auto'
   if(!state.autoSeason)state.season=e.target.value
   syncClock({redraw:true})
 }
 $('#weather').onchange=e=>chooseWeather(e.target.value)
 $('#locate').onclick=requestWeather
 $('#reset').onclick=()=>{
   Object.assign(state,{season:'summer',autoSeason:false,hour:null,live:false})
   chooseWeather('story')
 }
}
