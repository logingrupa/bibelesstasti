import { swayUnits } from './geometry.js'
import { rainGrid } from './weather.js'

const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler3D;
precision highp sampler2D;
layout(std140) uniform Scene {
 mat4 camera;
 vec4 sky, horizon, sun, lamp, conditions;
 vec4 spheres[8];
 vec4 motion;
 mat4 inverseCamera;
} scene;
`
const project = `
vec4 project(vec3 point){
 vec4 clip=scene.camera*vec4(point,1);
 clip.z=2.*clip.z-clip.w;
 return clip;
}
`
const drops = `
float hashPoint(vec2 point){
 return fract(sin(dot(point,vec2(35.712,74.103)))*4258.143);
}
float dropPhase(vec2 cell){
 return fract(scene.motion.x*1.35+hashPoint(cell));
}
vec2 impact(vec2 cell){
 return cell+vec2(.23)+vec2(hashPoint(cell+2.),hashPoint(cell+7.))*.54;
}
`
const paint = `
uniform sampler3D palette;
out vec4 fragment;
vec4 pigment(vec3 color){
 vec3 value=clamp(color,0.,1.);
 ivec3 cell=ivec3(roundEven(value*float(STEPS-1)));
 return vec4(mix(value,texelFetch(palette,cell,0).rgb,.46),1);
}
float grainNoise(vec2 point){
 vec2 base=floor(point);
 vec2 weight=smoothstep(vec2(0),vec2(1),fract(point));
 float lower=mix(hashPoint(base),hashPoint(base+vec2(1,0)),weight.x);
 float upper=mix(hashPoint(base+vec2(0,1)),hashPoint(base+vec2(1)),weight.x);
 return mix(lower,upper,weight.y);
}
vec3 radiance(vec2 pixel,float depth){
 if(scene.sky.w==0.){return vec3(0);}
 vec4 center=scene.camera*vec4(scene.lamp.xyz,1);
 if(center.w<=.04||center.z<0.||center.z>center.w||depth<center.w+.035){return vec3(0);}
 float aspect=scene.conditions.y;
 vec2 offset=(pixel*2./scene.horizon.w-vec2(aspect,1));
 float radius=length(offset*center.w-center.xy*vec2(aspect,1))/scene.motion.z;
 float ringDelta=(radius-.229)*83.;
 float ring=exp(-ringDelta*ringDelta);
 float glow=exp(-radius*radius*14.);
 return vec3(1.,.72,.29)*(.31*ring+.59*glow);
}
float intensity(){return smoothstep(.005,.08,abs(scene.sun.w));}
`
const background = `
out vec3 position;
void main(){
 vec2 corner=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 vec4 nearPoint=scene.inverseCamera*vec4(corner,0,1);
 vec4 farPoint=scene.inverseCamera*vec4(corner,1,1);
 position=farPoint.xyz/farPoint.w-nearPoint.xyz/nearPoint.w;
 gl_Position=vec4(corner,1,1);
}
`
const sky = `
in vec3 position;
void main(){
 vec3 ray=normalize(position);
 float height=clamp(ray.y*3.1,0.,1.);
 float day=scene.conditions.x;
 float sunlight=step(0.,scene.sun.w);
 float distance=length(ray-scene.sun.xyz);
 vec3 glow=mix(vec3(.22,.37,.69),vec3(1,.57,.21),sunlight);
 vec3 color=mix(scene.horizon.rgb,scene.sky.rgb,height);
 color+=glow*.42*exp(-distance*11.)*intensity();
 vec3 disc=mix(vec3(.72,.89,1),vec3(1,.97,.74),sunlight);
 color=mix(color,disc,intensity()*(1.-smoothstep(.034,.037,distance)));
 float stars=step(.9985,hashPoint(floor(ray.xy*720.)))*(1.-day);
 vec2 drift=ray.xz/max(.09,ray.y+.09)*vec2(2.4,1.3)+vec2(scene.motion.x*.019,0.);
 float cloud=grainNoise(drift)+.48*grainNoise(drift*2.7)+.21*grainNoise(drift*5.7);
 float cover=smoothstep(1.13-.54*scene.conditions.z,1.51-.54*scene.conditions.z,cloud);
 color=mix(color+stars,mix(scene.sky.rgb,scene.horizon.rgb,.71)*1.12,cover*.74*smoothstep(0.,.08,ray.y));
 fragment=pigment(color+radiance(gl_FragCoord.xy,160.));
}
`
const vertex = `
layout(location=0) in vec3 original;
layout(location=1) in uint packedTint;
flat out uint tint;
out vec3 material;
out vec3 position;
vec3 displace(vec3 point,uint tint,float localHeight){
 float time=scene.motion.x;
 vec3 result=point;
 if(localHeight>0.){
   float strength=.033*localHeight/float(${swayUnits})*(1.+scene.conditions.w);
   float gust=sin(time*1.6+point.z*.92)+.46*sin(time*3.1+point.x*1.8);
   result.x+=strength*gust;
   result.z+=strength*.63*sin(time*2.7+point.x);
 }
 if(tint==0x217e91u){
   float flow=point.x-time*.71;
   float edge=abs(point.x-.19*sin(point.z*1.7));
   float retreat=smoothstep(.71,2.01,edge-.5*scene.motion.y);
   result.y+=.034*sin(6.*flow+point.z*4.)+.019*sin(11.*point.z-3.*flow)-.65*(1.-retreat);
 }
 return result;
}
void main(){
 if((packedTint&0x80000000u)!=0u){
  tint=0x80000000u;
  position=original;
  material=vec3((vec2(packedTint&1023u,(packedTint>>10u)&1023u)+.5)/1024.,float((packedTint>>20u)&255u)/200.);
 }else{
  tint=packedTint&0xffffffu;
  position=displace(original,tint,float(packedTint>>24u));
  material=vec3(0.);
 }
 gl_Position=project(position);
}
`
const shade = `
uniform sampler2D atlas;
in vec3 material;
flat in uint tint;
in vec3 position;
vec3 rgb(uint tint){
 return vec3(float((tint>>16u)&255u),float((tint>>8u)&255u),float(tint&255u))/255.;
}
bool vegetation(uint tint){
 return tint==0x495937u||tint==0x657742u||tint==0x85924fu||tint==0xadb759u||tint==0x758542u;
}
vec3 groundColor(vec2 point,vec3 base){
 float grain=grainNoise(point*38.);
 float variance=grainNoise(point*1.1)+grainNoise(point*3.9)*.35+grain*.07;
 vec3 paint=base*(.74+.28*grain+.16*variance);
 if(scene.conditions.w>0.){
   vec2 cell=floor(point/.3);
   float age=dropPhase(cell);
   float radius=length(point/.3-impact(cell));
   float ripple=(1.-smoothstep(.012,.066,abs(radius-age*.56)))*(1.-age);
   float wet=smoothstep(.77,.85,variance);
   vec3 reflection=mix(scene.horizon.rgb,scene.sky.rgb,.36+grain*.14);
   paint=mix(paint*.75,reflection*.64,wet)+ripple*(.09+.33*wet);
 }
 return paint;
}
vec3 stream(vec2 point,vec3 color){
 vec2 flow=vec2(point.x-scene.motion.x*.66,point.y);
 float crest=grainNoise(flow*vec2(3.,16.))*.64+grainNoise(flow*vec2(7.,23.))*.36;
 float ripple=smoothstep(.69,.85,crest);
 vec3 reflection=mix(scene.sky.rgb,scene.horizon.rgb,crest);
 return mix(color,reflection,.18+.21*crest)+ripple*.44;
}
float visible(vec3 point,vec3 direction,float limit){
 for(uint index=0u;index<8u;index++){
   vec4 sphere=scene.spheres[index];
   if(sphere.w<=0.){break;}
   vec3 delta=sphere.xyz-point;
   float along=dot(delta,direction);
   float perpendicular=dot(delta,delta)-along*along;
   if(along>0.04 && along<limit && perpendicular<sphere.w*sphere.w){return .28;}
 }
 return 1.;
}
void main(){
 vec3 base=rgb(tint);
 vec3 point=position;
 vec3 normal=normalize(cross(dFdx(point),dFdy(point)));
 float day=scene.conditions.x;
 if(tint==0x80000000u){
  vec3 skin=textureLod(atlas,material.xy,0.).rgb;
  float light=material.z;
  vec3 ambient=mix(vec3(.28,.32,.49)+.12*scene.horizon.rgb,vec3(1.09,1.04,.98),day);
  vec3 lit=skin*ambient*light;
  if(scene.lamp.w>0.){
   vec3 delta=scene.lamp.xyz-point;
   float power=scene.lamp.w*mix(1.,.35,scene.sky.w*day)/(.5+dot(delta,delta));
   lit+=vec3(1,.62,.22)*power*light*.49*(skin+.17);
  }
  float depth=1./gl_FragCoord.w;
  float fog=smoothstep(5.,40.,depth)*(.72+scene.conditions.z*.27);
  fragment=vec4(clamp(mix(lit,scene.horizon.rgb,fog)+radiance(gl_FragCoord.xy,depth),0.,1.),1.);
  return;
 }
 vec3 sun=normalize(scene.sun.xyz);
 float diffuse=max(0.,dot(normal,sun));
 float shadow=1.;
 if(point.y<.08||tint==0xad8060u){shadow=visible(point,sun,8.);}
 float key=diffuse*shadow*intensity();
 float fill=clamp(.53+.33*normal.y+.18*normal.x,.12,1.);
 vec3 ambient=mix(vec3(.24,.26,.4)+.24*scene.horizon.rgb*fill,vec3(.65,.62,.65)+vec3(.36,.33,.23)*fill,day);
 vec3 color=base*(ambient+key*vec3(1,.88,.61)*(.12+.46*day));
 if(scene.lamp.w>0.){
   vec3 offset=scene.lamp.xyz-point;
   vec3 direction=normalize(offset);
   float power=scene.lamp.w*mix(1.,.46,scene.sky.w*day)/(.5+dot(offset,offset));
   float amount=(.29+.71*max(0.,dot(direction,normal)))*visible(point,direction,length(offset));
   color+=vec3(1,.62,.22)*power*amount*(base+.17);
 }
 if(tint==0xffdc40u||tint==0xff7722u){color=base;}
 if(tint==0xdca15fu||tint==0xca8b54u||tint==0xad8060u){color=groundColor(point.xz,color);}
 if(vegetation(tint)){color*=.88+.22*grainNoise((point.xy+point.z*.56)*9.);}
 if(tint==0x217e91u){color=stream(point.xz,color);}
 if(tint==0xf1c186u){
   vec2 blocks=point.xy*vec2(2.35,5.6);
   vec2 brick=vec2(blocks.x+.5*floor(blocks.y),blocks.y);
   float seam=step(.93,fract(brick.y))+.6*step(.96,fract(brick.x));
   color*=.9+.11*hashPoint(floor(brick))+.1*grainNoise(point.xy*33.)-.084*seam;
 }
 float haze=smoothstep(5.,40.,1./gl_FragCoord.w)*(.72+scene.conditions.z*.27);
 vec3 paint=mix(color,scene.horizon.rgb,haze);
 fragment=pigment(paint+radiance(gl_FragCoord.xy,1./gl_FragCoord.w));
}
`
const rain = `
void main(){
 uint index=uint(gl_VertexID);
 uint seed=index/3u;
 vec2 cell=vec2(float(seed%${rainGrid}u)-24.,float(seed/${rainGrid}u)-28.);
 float remaining=(1.-dropPhase(cell))*.74;
 float altitude=remaining*(9.-4.905*remaining);
 uint corner=index%3u;
 float streak=corner==2u ? .065+hashPoint(cell+12.)*.092:0.;
 float width=corner==1u ? .006:-.006;
 vec2 hit=impact(cell)*.3;
 float height=altitude+streak;
 gl_Position=project(vec3(hit.x+width-height*.14,height,hit.y));
}
`
const mist = `
out vec4 fragment;
void main(){
 float depth=1./gl_FragCoord.w;
 float opacity=smoothstep(.7,1.8,depth)*(1.-smoothstep(5.,11.,depth));
 fragment=vec4(.74,.87,1.,opacity*.48*scene.conditions.w);
}
`
export function shaders(steps) {
  const surface = header + drops + paint.replace('STEPS', steps)
  return {
    sky: [header + background, surface + sky],
    objects: [header + project + vertex, surface + shade],
    rain: [header + project + drops + rain, header + mist],
  }
}
