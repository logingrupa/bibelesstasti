import { openingSeconds } from './parting.js'
import { swayUnits } from './geometry.js'
import { currentSpeed, heldEdge, waterLevel } from './dimensions.js'

function waveRate(along, across) {
  const frequency = Math.hypot(along, across)
  return Math.sqrt(9.81 * frequency * Math.tanh(frequency * waterLevel)).toFixed(5)
}
export function drainage(glsl) {
  const scalar = glsl ? 'float' : 'let'
  return `
 ${glsl ? 'float drawdown(float station)' : 'fn drawdown(station:f32)->f32'}{
 ${scalar} downstream=max(0.,station-(${heldEdge}));
 ${scalar} delay=4.5*downstream/(downstream+19.);
 return 3.85*smoothstep(1.+delay,3.4+delay,scene.eye.w*${openingSeconds.toFixed(1)});
 }`
}
function waterMotion(glsl) {
  const scalar = glsl ? 'float' : 'let'
  return `
 ${glsl ? 'vec3 waterPoint(vec3 point,float depth,bool draining)' : 'fn waterPoint(point:vec3f,depth:f32,draining:bool)->vec3f'}{
 ${glsl ? 'float' : 'var'} station=min(point.x,${heldEdge});
 ${glsl ? 'float' : 'var'} fraction=clamp((${waterLevel}-point.y)/${waterLevel + 0.4},0.,1.);
 if(draining){station=point.x;fraction=1.;}
 ${scalar} drop=drawdown(station)*fraction;
 ${scalar} seam=drawdown(${heldEdge})*fraction;
 ${scalar} level=${waterLevel}-drop;
 ${scalar} timeValue=scene.motion.x;
 ${scalar} flow=station-timeValue*${currentSpeed.toFixed(5)};
 ${scalar} pull=smoothstep(${heldEdge}-2.,${heldEdge},station)*(1.-smoothstep(${heldEdge},${heldEdge}+3.,station));
 ${scalar} shift=.85*seam/${waterLevel + 0.4}+.22*sin(.74*point.z+(${waterLevel}-seam)*.41+timeValue*.63)+.11*sin(point.z*2.7-timeValue*1.35);
 ${scalar} wave=smoothstep(0.,.4,depth-drop)*smoothstep(0.,2.,level)*(1.-smoothstep(14.,35.,abs(station)))*(
 .08*sin(1.75*flow+.65*point.z-${waveRate(1.75, 0.65)}*timeValue)+
 .04*sin(2.5*flow-1.7*point.z-${waveRate(2.5, -1.7)}*timeValue));
 return ${glsl ? 'vec3' : 'vec3f'}(station+pull*shift,level+wave,point.z);
 }`
}
export function displacement(glsl) {
  return `
${drainage(glsl)}
${waterMotion(glsl)}
${glsl ? 'vec3 displace(vec3 point,uint tint,float localHeight)' : 'fn displace(point:vec3f,tint:u32,localHeight:f32)->vec3f'}{
 ${glsl ? 'float' : 'let'} time=scene.motion.x;
 ${glsl ? 'vec3' : 'var'} result=point;
 if(tint==0x217e91u||tint==0x217e92u){return waterPoint(point,localHeight/35.,tint==0x217e92u);}
 if(localHeight>0.){
 if(scene.motion.w==0.){
 ${glsl ? 'float' : 'let'} strength=.033*localHeight/${swayUnits}*(1.+scene.conditions.w);
 ${glsl ? 'float' : 'let'} gust=sin(time*1.6+point.z*.92)+.46*sin(time*3.1+point.x*1.8);
 result.x+=strength*gust;
 result.z+=strength*.63*sin(time*2.7+point.x);
 }else{
 ${glsl ? 'float' : 'let'} strength=.016*localHeight/${swayUnits};
 ${glsl ? 'float' : 'let'} breeze=sin(time*1.47+point.z*.34+point.x*.18)+.31*sin(time*2.77-point.x*.4);
 result.x+=strength*breeze;
 result.z+=strength*.39*sin(time*1.55+point.x*.26);
 if((tint>>16u)==248u&&((tint>>8u)&255u)==${glsl ? 'uint' : 'u32'}(scene.tree.y)){
 result.z+=.074*scene.tree.w*smoothstep(0.,80.,localHeight);
 }
 for(${glsl ? 'uint' : 'var'} index=0u;index<2u;index++){
 ${glsl ? 'vec2' : 'let'} away=point.xz-scene.spheres[index].xz;
 ${glsl ? 'float' : 'let'} radius=length(away);
 ${glsl ? 'vec2' : 'let'} push=away*(1.-smoothstep(.15,.88,radius))*.28*localHeight/${swayUnits}/max(.08,radius);
 result.x+=push.x; result.z+=push.y;
 }
 }
 }
 return result;
}
`
}
export const rainGrid = 48
export const weather = `
fn noise(point:vec2f)->f32{
 let base=floor(point);
 let weight=smoothstep(vec2f(0),vec2f(1),fract(point));
 let lower=mix(random(base),random(base+vec2f(1,0)),weight.x);
 let upper=mix(random(base+vec2f(0,1)),random(base+vec2f(1)),weight.x);
 return mix(lower,upper,weight.y);
}
${displacement(false)}
fn dropPhase(cell:vec2f)->f32{
 return fract(scene.motion.x*1.35+random(cell));
}
fn impact(cell:vec2f)->vec2f{
 return cell+vec2f(.23)+vec2f(random(cell+2.),random(cell+7.))*.54;
}
@vertex fn rain(@builtin(vertex_index) index:u32)->Vertex{
 let seed=index/3u;
 let cell=vec2f(f32(seed%${rainGrid}u)-24.,f32(seed/${rainGrid}u)-28.);
 let remaining=(1.-dropPhase(cell))*.74;
 let altitude=remaining*(9.-4.905*remaining);
 let corner=index%3u;
 let length=select(0.,.065+random(cell+12.)*.092,corner==2u);
 let width=select(-.006,.006,corner==1u);
 let hit=impact(cell)*.3;
 let height=altitude+length;
 let position=vec3f(hit.x+width-height*.14,height,hit.y);
 return Vertex(scene.camera*vec4f(position,1),position,0u,vec3f(0));
}
@fragment fn mist(input:Vertex)->@location(0) vec4f{
 let distance=1./input.clip.w;
 let opacity=smoothstep(.7,1.8,distance)*(1.-smoothstep(5.,11.,distance));
 return vec4f(.74,.87,1.,opacity*.48*scene.conditions.w);
}
fn groundColor(point:vec2f,base:vec3f)->vec3f{
 let grain=noise(point*38.);
 let variance=noise(point*1.1)+noise(point*3.9)*.35+grain*.07;
 var paint=base*(.74+.28*grain+.16*variance);
 if(scene.conditions.w>0.){
 let cell=floor(point/.3);
 let age=dropPhase(cell);
 let radius=length(point/.3-impact(cell));
 let ripple=(1.-smoothstep(.012,.066,abs(radius-age*.56)))*(1.-age);
 let wet=smoothstep(.77,.85,variance);
 let reflection=mix(scene.horizon.rgb,scene.sky.rgb,.36+grain*.14);
 paint=mix(paint*.75,reflection*.64,wet)+ripple*(.09+.33*wet);
 }
 return paint;
}
`
