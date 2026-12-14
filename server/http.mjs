import {readFileSync} from 'node:fs'
import {address,readSelection,selectionPath,shareTitle} from '../chapter/links.mjs'
import {verses} from '../source.mjs'
import {renderCover,coverTitle} from './cover.mjs'

const template=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function metadata(base,key,{n,lang}){
 const title=shareTitle(n,coverTitle(n))
 const tags={
   'og:title':title,'og:type':'article','og:url':base+key,'og:site_name':'Bībeles stāsti',
   'og:description':n?verses[lang][n-1]:verses.story[0].split('. ')[0]+'.',
   'og:image':base+'og.png'+key,'og:image:width':'1200','og:image:height':'630',
   'og:image:type':'image/png','og:image:alt':title,'og:locale':'lv_LV'
 }
 return Object.entries(tags).map(([name,value])=>`<meta property="${name}" content="${escape(value)}">`).join('\n')+
   '\n<meta name="twitter:card" content="summary_large_image">'
}
export function comicHandler(origin){
 const base=address(origin)
 const prefix=new URL(base).pathname
 const cache=new Map()
 return async (req,res)=>{
   function send(status,type,content){
     res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff',
       'Content-Length':Buffer.byteLength(content),'Cache-Control':type==='image/png'?'public, max-age=86400':'no-cache'})
     res.end(req.method==='HEAD'?undefined:content)
   }
   const error=status=>send(status,'text/plain',String(status))
   if(!['GET','HEAD'].includes(req.method))return error(405)
   let url
   try{url=new URL(req.url,base)}catch{return error(400)}
   const selection=readSelection(url)
   if(!selection)return error(400)
   const key=selectionPath(selection.n,selection)
   const path=url.pathname.startsWith(prefix)?url.pathname.slice(prefix.length):url.pathname.slice(1)
   if(path===''||path==='index.html'){
     return send(200,'text/html; charset=utf-8',template.replace('<!--social-->',()=>metadata(base,key,selection)))
   }
   if(path!=='og.png')return error(404)
   try{
     if(!cache.has(key)){
       if(cache.size>=12)cache.delete(cache.keys().next().value)
       cache.set(key,renderCover(selection))
     }
     send(200,'image/png',await cache.get(key))
   }catch(err){
     cache.delete(key)
     console.error(err)
     error(500)
   }
 }
}
