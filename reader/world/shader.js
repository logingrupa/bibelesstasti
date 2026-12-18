import { members } from './procession.js'
import { reflectionLimit } from './riverbank-flora.js'
import { riverShaders } from './river-shaders.js'
const { ridge, skin, water } = riverShaders(false)
import { weather } from './weather.js'
export const shader = `
struct Scene {
 camera:mat4x4f,
 sky:vec4f, horizon:vec4f, sun:vec4f,
 lamp:vec4f, conditions:vec4f,
 spheres:array<vec4f,8>,
 motion:vec4f,
 inverseCamera:mat4x4f,
 eye:vec4f,impact:vec4f,tree:vec4f,
 joints:array<mat4x4f,32>,
 cells:array<vec4f,256>,ridges:array<vec4f,360>,crowd:array<vec4f,${members}>,groves:array<vec4f,${reflectionLimit}>,
}
@group(0) @binding(0) var<uniform> scene:Scene;
@group(0) @binding(1) var<storage,read> palette:array<u32>;
@group(0) @binding(2) var atlas:texture_2d<f32>;
@group(0) @binding(3) var fabric:sampler;
fn rgb(tint:u32)->vec3f{
 return vec3f(f32((tint>>16u)&255u),f32((tint>>8u)&255u),f32(tint&255u))/255.;
}
fn pigment(color:vec3f)->vec4f{
 let size=STEPSu;
 let cell=vec3u(round(saturate(color)*f32(size-1u)));
 let tint=palette[cell.x+size*(cell.y+size*cell.z)];
 return vec4f(mix(saturate(color),rgb(tint),.46),1);
}
struct Vertex {
 @builtin(position) clip:vec4f,
 @location(0) position:vec3f,
 @location(1) @interpolate(flat) color:u32,
 @location(2) material:vec3f,
}
${weather}
${skin}
${ridge}
${water}
@vertex fn vertex(@location(0) original:vec3f,@location(1) packed:u32)->Vertex {
 let tag=packed>>24u;
 if(tag==127u){
 let moved=stride(original,packed);
 return Vertex(scene.camera*vec4f(moved,1),moved,0x90000000u,garment(packed));
 }
 if(tag>=144u){
 let code=tag-144u;
 let moved=deform(original,i32(code%32u));
 return Vertex(scene.camera*vec4f(moved,1),moved,0x90000000u+code/32u,rgb(packed));
 }
 if((packed&0x80000000u)!=0u){
 let uv=(vec2f(f32(packed&1023u),f32((packed>>10u)&1023u))+.5)/1024.;
 let light=f32((packed>>20u)&255u)/200.;
 return Vertex(scene.camera*vec4f(original,1),original,0x80000000u,vec3f(uv,light));
 }
 let tint=packed&0xffffffu;
 let point=displace(original,tint,f32(packed>>24u));
 return Vertex(scene.camera*vec4f(point,1),point,tint,select(vec3f(original.xy+original.z*vec2f(.71,.37),f32(tag)/126.),vec3f(f32(tag)/35.,original.y,0.),tint==0x217e91u));
}
@vertex fn background(@builtin(vertex_index) index:u32)->Vertex {
 let corner=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[index];
 let nearPoint=scene.inverseCamera*vec4f(corner,0,1);
 let farPoint=scene.inverseCamera*vec4f(corner,1,1);
 return Vertex(vec4f(corner,1,1),farPoint.xyz/farPoint.w-nearPoint.xyz/nearPoint.w,0u,vec3f(0));
}
fn random(point:vec2f)->f32{
 return fract(sin(dot(point,vec2f(35.712,74.103)))*4258.143);
}
fn radiance(pixel:vec2f,depth:f32)->vec3f{
 if(scene.sky.w==0.){return vec3f(0);}
 let center=scene.camera*vec4f(scene.lamp.xyz,1);
 if(center.w<=.04||center.z<0.||center.z>center.w||depth<center.w+.035){return vec3f(0);}
 let aspect=scene.conditions.y;
 let offset=(pixel*2./scene.horizon.w-vec2f(aspect,1))*vec2f(1,-1);
 let radius=length(offset*center.w-center.xy*vec2f(aspect,1))/scene.motion.z;
 let ring=exp(-pow(abs(radius-.229)*83.,2.));
 let glow=exp(-radius*radius*14.);
 return vec3f(1.,.72,.29)*(.31*ring+.59*glow);
}
fn intensity()->f32{return smoothstep(.005,.08,abs(scene.sun.w));}
@fragment fn sky(input:Vertex)->@location(0) vec4f{
 let ray=normalize(input.position);
 let height=saturate(ray.y*3.1);
 let day=scene.conditions.x;
 let sunlight=step(0.,scene.sun.w);
 let distance=length(ray-scene.sun.xyz);
 let glow=mix(vec3f(.22,.37,.69),vec3f(1,.57,.21),sunlight);
 var color=mix(scene.horizon.rgb,scene.sky.rgb,height);
 color+=glow*.42*exp(-distance*11.)*intensity();
 let disc=mix(vec3f(.72,.89,1),vec3f(1,.97,.74),sunlight);
 color=mix(color,disc,intensity()*(1.-smoothstep(.034,.037,distance)));
 let stars=step(.9985,random(floor(ray.xy*720.)))*(1.-day);
 let drift=ray.xz/max(.09,ray.y+.09)*vec2f(2.4,1.3)+vec2f(scene.motion.x*.019,0.);
 let cloud=noise(drift)+.48*noise(drift*2.7)+.21*noise(drift*5.7);
 let cover=smoothstep(1.13-.54*scene.conditions.z,1.51-.54*scene.conditions.z,cloud);
 color=mix(color+stars,mix(scene.sky.rgb,scene.horizon.rgb,.71)*1.12,cover*.74*smoothstep(0.,.08,ray.y));
 return pigment(valley(ray,color)+radiance(input.clip.xy,160.));
}
fn haze(depth:f32)->f32{
 if(scene.motion.w>0.){return smoothstep(110.,310.,depth);}
 return smoothstep(5.,40.,depth)*(.72+scene.conditions.z*.27);
}
fn visible(point:vec3f,direction:vec3f,limit:f32)->f32{
 for(var index=0u;index<8u;index++){
 let sphere=scene.spheres[index];
 if(sphere.w<=0.){break;}
 let delta=sphere.xyz-point;
 let along=dot(delta,direction);
 let perpendicular=dot(delta,delta)-along*along;
 if(along>0.04 && along<limit && perpendicular<sphere.w*sphere.w){return .28;}
 }
 return 1.;
}
@fragment fn shade(input:Vertex)->@location(0) vec4f{
 let tint=input.color;
 let base=rgb(tint);
 let point=input.position;
 let normal=normalize(cross(dpdy(point),dpdx(point)));
 let day=scene.conditions.x;
 if(tint==0x217e91u){
 let liquid=current(point,input.material.x,input.material.y);
 return vec4f(mix(liquid.rgb,mistColor(),haze(1./input.clip.w)),liquid.a);

 }
 if(tint>=0x90000000u){
 let diffuseLight=abs(dot(normal,normalize(vec3f(.48,.8,.64))));
 let shadeLight=.67+.146*smoothstep(-.05,.05,diffuseLight)+.15*smoothstep(.49,.54,diffuseLight);
 var coat=input.material*mix(vec3f(.29,.32,.49),vec3f(.98,.96,1.),day);
 if(tint==0x90000000u){coat*=shadeLight;}
 if(tint==0x90000001u){coat*=.945;}
 let beam=scene.lamp.xyz-point;
 coat+=vec3f(1.,.62,.22)*scene.lamp.w*(.14+input.material*.52)/(.5+dot(beam,beam));
 return vec4f(clamp(mix(coat,mistColor(),haze(1./input.clip.w)),vec3f(0.),vec3f(1.)),1.);

 }
 if(tint==0x80000000u){
 let skin=textureSampleLevel(atlas,fabric,input.material.xy,0.).rgb;
 let light=input.material.z;
 let ambient=mix(vec3f(.28,.32,.49)+.12*scene.horizon.rgb,vec3f(1.09,1.04,.98),day);
 var lit=skin*ambient*light;
 if(scene.lamp.w>0.){
 let delta=scene.lamp.xyz-point;
 let power=scene.lamp.w*mix(1.,.35,scene.sky.w*day)/(.5+dot(delta,delta));
 lit+=vec3f(1,.62,.22)*power*light*.49*(skin+.17);
 }
 let distance=1./input.clip.w;
 let fog=haze(distance);
 return vec4f(saturate(mix(lit,mistColor(),fog)+radiance(input.clip.xy,distance)),1);
 }
 let sun=normalize(scene.sun.xyz);
 let diffuse=max(0.,dot(normal,sun));
 var shadow=1.;
 if(point.y<.08||tint==0xad8060u){shadow=visible(point,sun,8.);}
 let key=diffuse*shadow*intensity();
 let fill=clamp(.53+.33*normal.y+.18*normal.x,.12,1.);
 let ambient=mix(vec3f(.24,.26,.4)+.24*scene.horizon.rgb*fill,vec3f(.65,.62,.65)+vec3f(.36,.33,.23)*fill,day);
 var color=base*(ambient+key*vec3f(1,.88,.61)*(.12+.46*day));
 if(scene.lamp.w>0.){
 let offset=scene.lamp.xyz-point;
 let direction=normalize(offset);
 let power=scene.lamp.w*mix(1.,.46,scene.sky.w*day)/(.5+dot(offset,offset));
 let amount=(.29+.71*max(0.,dot(direction,normal)))*visible(point,direction,length(offset));
 color+=vec3f(1,.62,.22)*power*amount*(base+.17);
 }
 if(tint==0xfff3b6u||tint==0xffdc40u||tint==0xff7722u){color=base;}
 if(tint==0xdca15fu||tint==0xca8b54u||tint==0xad8060u){color=groundColor(point.xz,color);}
 if(scene.motion.w>0.&&tint==0xad8060u){color=bankPaint(point,color);}
 if(scene.motion.w>0.&&foliage(tint)){
 let leaf=noise(input.material.xy*9.)+.52*noise(input.material.xy*21.);
 if(leaf<.48){discard;}
 color*=.58+.46*leaf+.21*input.material.z;
 }
 if(vegetation(tint)){color*=.88+.22*noise((point.xy+point.z*.56)*9.);}

 if(tint==0xf1c186u){
 let blocks=point.xy*vec2f(2.35,5.6);
 let brick=vec2f(blocks.x+.5*floor(blocks.y),blocks.y);
 let seam=step(.93,fract(brick.y))+.6*step(.96,fract(brick.x));
 color*=.9+.11*random(floor(brick))+.1*noise(point.xy*33.)-.084*seam;
 }
 let fog=haze(1./input.clip.w);
 var paint=mix(color,mistColor(),fog);
 return pigment(paint+radiance(input.clip.xy,1./input.clip.w));
}
`
