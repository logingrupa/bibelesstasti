export function address(value){
 const base=new URL(value)
 if(!['https:','http:'].includes(base.protocol)||base.username||base.password||base.search||base.hash)throw Error('Invalid PUBLIC_URL')
 if(!base.pathname.endsWith('/'))base.pathname+='/'
 return base.href
}
export function readSelection(url){
 const old=url.hash.match(/^#sogu-2-(\d{1,2})(?:-([abcd])-(lv|web|kjv))?$/)
 const get=name=>url.searchParams.get(name)
 const verse=old?.[1]??get('verse')
 const style=old?.[2]??get('style')??'c'
 const lang=old?.[3]??get('lang')??'lv'
 const valid=(!verse||/^(?:[1-9]|1\d|2[0-3])$/.test(verse))&&/^[abcd]$/.test(style)&&['lv','web','kjv'].includes(lang)
 if(!valid)return null
 return {n:Number(verse)||0,lang}
}
export function selectionPath(n,{lang}){
 const params=new URLSearchParams()
 if(n)params.set('verse',n)
 params.set('style','c')
 params.set('lang',lang)
 return '?'+params
}

export function shareTitle(n,title){
 return n?title+' · Soģu 2:'+n:'Asaru ieleja · Soģu grāmatas 2. nodaļa'
}
