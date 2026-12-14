import {readFileSync} from 'node:fs'
const read = file => readFileSync(new URL(file,import.meta.url),'utf8').trim()
export const source = name => read('chapter/'+name)
export const verses = Object.fromEntries(['lv','story','web','kjv'].map(id=>{
  const data = JSON.parse(source('data/'+id+'.json'))
  if(data.length!==23 || data.some(s=>!s))throw Error(id)
  return [id,data]
}))
export const portraits = {
  angel:read('angel-c.svg'), woman:read('woman-c.svg'),
  judge:read('judge-c.svg'), joshua:read('c.svg')
}

export const world=[
  source('data/panels.js'),...['actors','journey','memories','objects'].map(name=>source('art/'+name+'.js')),
  'function makeWorld(land,wind,lighting,n,hour,season,weather){',
  ...['light','valley','air'].map(name=>source('engine/'+name+'.js')),
  'illuminate();landscape();return animateAir}'
].join('\n')
