import {createCanvas,GlobalFonts,loadImage} from '@napi-rs/canvas'
import {fileURLToPath} from 'node:url'
import {world,verses,portraits} from '../source.mjs'

const {panels,actors,sceneArt,makeWorld}=new Function('verses',world+'\nreturn {panels,actors,sceneArt,makeWorld}')(verses)
export const coverTitle=n=>n?panels[n-1].title:'Asaru ieleja'
for(const name of ['bangers','lora']){
  for(const subset of [0,1]){
    const path=new URL('../chapter/fonts/'+name+'-'+subset+'.woff2',import.meta.url)
    GlobalFonts.registerFromPath(fileURLToPath(path),name)
  }
}
function excerpt(ctx,text){
  const words=text.split(/\s+/)
  const lines=[]
  let line=''
  for(const word of words){
    const next=line?line+' '+word:word
    if(ctx.measureText(next).width>515){
      lines.push(line)
      if(lines.length===4){
        lines[3]=line.replace(/[,;:.?!]+$/,'')+'…'
        return lines
      }
      line=word
    }else line=next
  }
  return [...lines,line]
}
async function illustration(ctx,panel){
  const {scene,n,hour,weather}=panel
  const sky=createCanvas(800,1000),air=createCanvas(800,1000)
  const animate=makeWorld(sky.getContext('2d'),air.getContext('2d'),{setAttribute(){}},n,hour,'summer',weather)
  animate(1.7)
  const closeUp=scene==='farewell'||scene==='mantle'
  const landscape=closeUp?[480,-72,760,950]:[370,-115,840,1050]
  ctx.drawImage(sky,...landscape)
  const portrait=portraits[actors[scene]]
  const svg=portrait||sceneArt(scene).replace('<svg ','<svg width="800" height="1000" ')
  const art=await loadImage(Buffer.from(svg))
  if(portrait)ctx.drawImage(art,409,-38,816,1020)
  else ctx.drawImage(art,...landscape)
  ctx.drawImage(air,...landscape)
}
export async function renderCover({n,lang}){
  const canvas=createCanvas(1200,630)
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#151329'
  ctx.fillRect(0,0,1200,630)
  await illustration(ctx,panels[(n||1)-1])
  const veil=ctx.createLinearGradient(445,0,822,42)
  for(const [x,color] of [[0,'#151329'],[.34,'#151329'],[.67,'#151329b8'],[1,'#15132900']])veil.addColorStop(x,color)
  ctx.fillStyle=veil
  ctx.fillRect(0,0,1200,630)
  ctx.fillStyle='#dd917419'
  for(let row=0;row<48;row++)for(let col=0;col<Math.max(0,26-row);col++){
    ctx.beginPath();ctx.arc(col*14,row*14,3,0,2*Math.PI);ctx.fill()
  }
  ctx.strokeStyle='#ffd786ba';ctx.lineWidth=2;ctx.strokeRect(17,17,1166,596)
  ctx.fillStyle='#f0bd6d'
  ctx.font='25px lora'
  ctx.fillText(n?'SOĢU GRĀMATA   /   2:'+n:'SOĢU GRĀMATA   /   2. NODAĻA',70,84)
  ctx.save()
  ctx.translate(63,246)
  ctx.rotate(-.05)
  ctx.font='139px bangers'
  const title=coverTitle(n)
  const scale=Math.min(1,565/ctx.measureText(title).width)
  ctx.scale(scale,scale)
  ctx.lineWidth=10;ctx.lineJoin='round';ctx.strokeStyle='#160f20'
  ctx.strokeText(title,0,0)
  ctx.fillStyle='#ae5025';ctx.fillText(title,3,6)
  ctx.fillStyle='#fff0bb';ctx.fillText(title,0,0)
  ctx.restore()
  ctx.font='29px lora'
  ctx.fillStyle='#fff5df'
  const story=n?verses[lang][n-1]:panels[0].beats[0]
  excerpt(ctx,story).forEach((line,i)=>ctx.fillText(line,70,335+44*i,530))
  ctx.fillStyle='#e7b369'
  ctx.fillRect(72,537,67,3)
  ctx.font='22px lora'
  ctx.fillText('BĪBELES STĀSTI',159,546)
  return canvas.encode('png')
}
