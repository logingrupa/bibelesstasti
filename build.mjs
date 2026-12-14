import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

import {source,verses,portraits,world} from './source.mjs'
import {address} from './chapter/links.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const publicURL=process.env.PUBLIC_URL?address(process.env.PUBLIC_URL):null
const wrap = data => JSON.stringify(data).replaceAll('<','\\u003c')
const script = [
  'const verses='+wrap(verses)+', portraits='+wrap(portraits),
  'const publicURL='+wrap(publicURL),
  source('links.mjs').replace(/^export /gm,''),
  'const judgesBack='+wrap(source('art/judges-back.svg')),
  world,source('data/collection.js'),source('engine/stage.js'),
  ...['conditions','book','terms','cards','card-turn','sheet','extras','share','reader'].map(name=>source('ui/'+name+'.js'))
].join('\n')
new Function(script)
const fonts=['bangers','lora'].map(name=>{
  const license=source('fonts/'+name+'-OFL.txt')
  const faces=['U+0000-00FF,U+2000-206F','U+0100-024F'].map((range,i)=>{
    const bytes=readFileSync(`chapter/fonts/${name}-${i}.woff2`).toString('base64')
    return `@font-face{font-family:${name};src:url(data:font/woff2;base64,${bytes}) format('woff2');unicode-range:${range};font-display:swap}`
  })
  return '/*'+license+'*/\n'+faces.join('\n')
}).join('\n')
const output=source('shell.html').replace('<!--style-->',()=>'<style>'+fonts+'\n'+source('ui/reader.css')+'\n'+source('ui/cards.css')+'</style>')
 .replace('<!--reader-->',()=>'<script>\n(()=>{\n"use strict"\n'+script+'\n})()\n</script>')
writeFileSync('index.html',output+'\n')
