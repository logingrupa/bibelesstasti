import {readFileSync as read, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {buildSync} from 'esbuild'
import {world,portraits} from '../source.mjs'

const file=path=>new URL(path,import.meta.url)
const script=buildSync({entryPoints:[fileURLToPath(file('./main.js'))],bundle:true,format:'iife',minify:true,write:false,legalComments:'none',target:'es2021'}).outputFiles[0].text
const license=read(file('./node_modules/three/LICENSE'),'utf8')
const markup=read(file('./template.html'),'utf8')
const make=world.slice(world.indexOf('function makeWorld'))
const code='/*'+license+'*/\n'+make+'\n'+script.replace(/<\/script/gi,'<\\/script')
writeFileSync(file('../sogu-2-izpete.html'),markup.replace('<!--judge-->',()=>portraits.judge).replace('<!--demo-->',()=>'<script>'+code+'</script>'))
