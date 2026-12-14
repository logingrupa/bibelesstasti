import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {address,readSelection,selectionPath} from '../chapter/links.mjs'
import {coverTitle} from './cover.mjs'
import {comicHandler} from './http.mjs'

test('Chapter, verse and legacy addresses preserve verse and language with style C',()=>{
 const base=address('https://example.org/stasti')
 assert.equal(base,'https://example.org/stasti/')
 for(let n=0;n<=23;n++)for(const lang of ['lv','web','kjv']){
   const link=new URL(selectionPath(n,{lang}),base)
   assert.equal(link.searchParams.get('style'),'c')
   for(const style of 'abcd'){
     link.searchParams.set('style',style)
     assert.deepEqual(readSelection(link),{n,lang})
   }
 }
 assert.deepEqual(readSelection(new URL('#sogu-2-9-b-web',base)),{n:9,lang:'web'})
 assert.throws(()=>address('file:///index.html'))
})
test('Each verse has its own cover title',()=>{
 const titles=Array.from({length:23},(_,i)=>coverTitle(i+1))
 assert.ok(titles.every(t=>t.trim()&&t!==coverTitle(0)))
 assert.equal(new Set(titles).size,23)
})
test('Social crawlers receive the comic, absolute metadata and a distinct PNG per selection',async()=>{
 const base='https://example.org/stasti/'
 const server=createServer(comicHandler(base))
 server.listen(0,'127.0.0.1')
 try{
   await once(server,'listening')
   const local='http://127.0.0.1:'+server.address().port+'/'
   const get=(path,options)=>fetch(local+path,options)
   const images=[]
   for(const query of ['?style=c&lang=lv','?verse=4&style=c&lang=lv','?verse=14&style=d&lang=web']){
     const response=await get('stasti/'+query)
     assert.equal(response.status,200)
     const markup=(await response.text()).split('<style>')[0].replaceAll('&amp;','&')
     const canonical=query.replace('style=d','style=c')
     assert.ok(markup.includes('property="og:url" content="'+base+canonical+'"'))
     assert.ok(markup.includes('property="og:image" content="'+base+'og.png'+canonical+'"'))
     const verse=Number(new URLSearchParams(query).get('verse'))
     const title=verse?coverTitle(verse)+' · Soģu 2:'+verse:'Asaru ieleja · Soģu grāmatas 2. nodaļa'
     for(const property of ['og:title','og:image:alt'])assert.ok(markup.includes('property="'+property+'" content="'+title+'"'))
     const image=await get('stasti/og.png'+query)
     assert.equal(image.headers.get('content-type'),'image/png')
     const bytes=Buffer.from(await image.arrayBuffer())
     assert.equal(bytes.subarray(1,4).toString(),'PNG')
     assert.equal(bytes.readUInt32BE(16),1200)
     assert.equal(bytes.readUInt32BE(20),630)
     assert.ok(images.every(previous=>!previous.equals(bytes)))
     images.push(bytes)
   }
   assert.equal((await get('?style=e')).status,400)
   assert.equal((await get('?verse=24')).status,400)
   assert.equal((await get('og.png?lang=bad')).status,400)
   assert.equal((await get('package.json')).status,404)
   assert.equal((await get('index.html',{method:'HEAD'})).status,200)
   assert.equal((await get('',{method:'POST'})).status,405)
 }finally{
   server.closeAllConnections()
   await new Promise(resolve=>server.close(resolve))
 }
})
