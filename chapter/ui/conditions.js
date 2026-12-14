// IANA zone.tab reference locations. Device latitude takes precedence when available.
const southernZones={
 Africa:/^(Blantyre|Brazzaville|Bujumbura|Dar_es_Salaam|Gaborone|Harare|Johannesburg|Kigali|Kinshasa|Luanda|Lubumbashi|Lusaka|Maputo|Maseru|Mbabane|Nairobi|Windhoek)$/,
 America:/^(Araguaina|Argentina\/.+|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Asuncion|Bahia|Belem|Campo_Grande|Coyhaique|Cuiaba|Eirunepe|Fortaleza|Guayaquil|La_Paz|Lima|Maceio|Manaus|Montevideo|Noronha|Porto_Velho|Punta_Arenas|Recife|Rio_Branco|Santarem|Santiago|Sao_Paulo)$/,
 Asia:/^(Dili|Jayapura|Jakarta|Makassar|Pontianak)$/,
 Atlantic:/^(South_Georgia|St_Helena|Stanley)$/,
 Pacific:/^(Apia|Auckland|Bougainville|Chatham|Easter|Efate|Enderbury|Fakaofo|Fiji|Funafuti|Galapagos|Gambier|Guadalcanal|Kanton|Marquesas|Nauru|Niue|Norfolk|Noumea|Pago_Pago|Pitcairn|Port_Moresby|Rarotonga|Tahiti|Tongatapu|Wallis)$/
}
function isSouthern(zone){
 const region=zone.split('/')[0]
 return ['Australia','Antarctica','Indian'].includes(region)||southernZones[region]?.test(zone.slice(region.length+1))
}
let locationSouth,clockTimer

function readClock(){
 const format=timeZone=>new Intl.DateTimeFormat('en-GB',{timeZone,month:'numeric',hourCycle:'h23',hour:'2-digit',minute:'2-digit'})
 let zone,clock
 try{
   zone=Intl.DateTimeFormat().resolvedOptions().timeZone
   if(zone&&zone!=='Etc/Unknown')clock=format(zone)
 }catch{}
 if(!clock){
   zone='Europe/Riga'
   clock=format(zone)
 }
 const parts=clock.formatToParts(new Date())
 const value=type=>Number(parts.find(part=>part.type===type).value)
 const south=locationSouth??isSouthern(zone)
 const quarter=Math.floor(value('month')%12/3)
 const season=['winter','spring','summer','fall'][(quarter+(south?2:0))%4]
 return {hour:value('hour')+value('minute')/60,zone,season}
}

function scheduleClock(){
 clearTimeout(clockTimer)
 if(!document.hidden&&(state.live||state.autoSeason||weatherDue)){
   clockTimer=setTimeout(syncClock,60000-Date.now()%60000)
 }
}
function syncClock({redraw=false}={}){
 scheduleClock()
 if(document.hidden)return
 if(state.live||state.autoSeason){
   const {hour,zone,season}=readClock()
   redraw||=(state.live&&hour!==state.hour)||(state.autoSeason&&season!==state.season)
   state.zone=zone
   if(state.live)state.hour=hour
   if(state.autoSeason)state.season=season
 }
 if(redraw)stages.update()
 if(weatherDue&&Date.now()>=weatherDue)requestWeather()
 syncOptions()
}

function weatherKind(code){
 if(code===0||code===1)return 'sun'
 if(code===2||code===3)return 'cloud'
 if(code===45||code===48)return 'mist'
 if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return 'rain'
 if([71,73,75,77,85,86].includes(code))return 'snow'
 if([95,96,97,99].includes(code))return 'storm'
}

const weatherKey='sogu2-weather',weatherInterval=30*60000
let weatherRequest,weatherDue=0,weatherError=''
function canLocate(){
 const policy=document.permissionsPolicy??document.featurePolicy
 return isSecureContext&&navigator.geolocation&&(!policy||policy.allowsFeature('geolocation'))
}
function chooseWeather(value){
 weatherRequest?.abort()
 weatherRequest=null
 weatherDue=0
 weatherError=''
 try{localStorage.removeItem(weatherKey)}catch{}
 state.autoWeather=value==='auto'
 state.weather=state.autoWeather?'story':value
 syncClock({redraw:true})
}
async function resumeWeather(){
 try{
   if(!canLocate()||localStorage.getItem(weatherKey)!=='1')return
   const permission=await navigator.permissions.query({name:'geolocation'})
   if(permission.state!=='granted'||!state.autoWeather||localStorage.getItem(weatherKey)!=='1')return
   weatherDue=Date.now()
   syncClock()
 }catch{}
}
async function requestWeather(){
 if(!state.autoWeather||weatherRequest||!canLocate())return
 const request=new AbortController()
 weatherRequest=request
 const {signal}=request
 weatherError=''
 syncOptions()
 let timeout
 try{
   const {coords}=await new Promise((resolve,reject)=>{
     navigator.geolocation.getCurrentPosition(resolve,reject,{timeout:10000,maximumAge:300000})
   })
   if(request!==weatherRequest)return
   if(!Number.isFinite(coords.latitude)||!Number.isFinite(coords.longitude))throw Error()
   locationSouth=coords.latitude<0
   const latitude=coords.latitude.toFixed(1),longitude=coords.longitude.toFixed(1)
   timeout=setTimeout(()=>request.abort(),10000)
   const response=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code`,
     {signal,credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok)throw Error()
   const kind=weatherKind((await response.json()).current?.weather_code)
   if(request!==weatherRequest)return
   if(!kind||signal.aborted)throw Error()
   state.weather=kind
   weatherDue=Date.now()+weatherInterval
   try{localStorage.setItem(weatherKey,'1')}catch{}
 }catch(error){
   if(request!==weatherRequest)return
   weatherError=error.code===1?'Nav atļaujas noteikt atrašanās vietu.':'Laikapstākļus neizdevās ielādēt.'
   state.weather='story'
   weatherDue=weatherDue&&error.code!==1?Date.now()+weatherInterval:0
 }finally{
   clearTimeout(timeout)
   if(request===weatherRequest){
     weatherRequest=null
     syncClock({redraw:true})
   }
 }
}
