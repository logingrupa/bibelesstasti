import { swayUnits } from './geometry.js'
export const rainGrid = 48
export const weather = `
fn noise(point:vec2f)->f32{
 let base=floor(point);
 let weight=smoothstep(vec2f(0),vec2f(1),fract(point));
 let lower=mix(random(base),random(base+vec2f(1,0)),weight.x);
 let upper=mix(random(base+vec2f(0,1)),random(base+vec2f(1)),weight.x);
 return mix(lower,upper,weight.y);
}
fn vegetation(tint:u32)->bool{
 return tint==0x495937u||tint==0x657742u||tint==0x85924fu||tint==0xadb759u||tint==0x758542u;
}
fn displace(point:vec3f,tint:u32,localHeight:f32)->vec3f{
 let time=scene.motion.x;
 var result=point;
 if(localHeight>0.){
 let strength=.033*localHeight/${swayUnits}*(1.+scene.conditions.w);
 let gust=sin(time*1.6+point.z*.92)+.46*sin(time*3.1+point.x*1.8);
 result.x+=strength*gust;
 result.z+=strength*.63*sin(time*2.7+point.x);
 }
 if(tint==0x217e91u){
 let flow=point.x-time*.71;
 let edge=abs(point.x-.19*sin(point.z*1.7));
 let retreat=smoothstep(.71,2.01,edge-.5*scene.motion.y);
 result.y+=.034*sin(6.*flow+point.z*4.)+.019*sin(11.*point.z-3.*flow)-.65*(1.-retreat);
 }
 return result;
}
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
fn stream(point:vec2f,color:vec3f)->vec3f{
 let flow=vec2f(point.x-scene.motion.x*.66,point.y);
 let crest=noise(flow*vec2f(3.,16.))*.64+noise(flow*vec2f(7.,23.))*.36;
 let ripple=smoothstep(.69,.85,crest);
 let reflection=mix(scene.sky.rgb,scene.horizon.rgb,crest);
 return mix(color,reflection,.18+.21*crest)+ripple*.44;
}
`
