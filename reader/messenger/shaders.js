export const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 pigment;
layout(location=3) in vec4 binding;
uniform mat4 camera, bones[25];
uniform vec4 motion;
uniform vec2 lips;
out vec3 surface, dye, facing;
flat out int kind;
vec3 portrait(vec3 pos){
 float blink=motion.x;
 float spread=abs(pos.x);
 float crease=-6.+.008*(spread-28.)*(spread-28.);
 float area=(1.-smoothstep(12.,20.,abs(pos.z+3.)))*(1.-smoothstep(14.,20.,abs(spread-29.)))*(1.-smoothstep(-2.,8.,pos.y));
 if(kind==1){
 pos.z=mix(pos.z,crease,area*blink);
 float jaw=smoothstep(48.,62.,-pos.z)*(1.-smoothstep(21.,37.,spread))*(1.-smoothstep(-5.,9.,pos.y));
 pos.z-=jaw*lips.x*6.;
 }else if(kind==3){
 pos.z=mix(pos.z,crease+.45*(pos.z-2.),blink);
 pos.y-=1.7*blink;
 }else if(kind==4){
 pos.z=mix(pos.z,crease,blink);
 pos.y+=5.*blink;
 }else if(kind==5){
 pos.z+=4.*motion.y*(1.-spread/55.);
 }else if(kind==6){
 pos.x+=motion.w*500.*smoothstep(0.,100.,100.-pos.z);
 }else if(kind==8){
 float along=pos.x/125.,level=pos.y/125.;
 float arch=pow(max(0.,1.-along*along),.68);
 float across=along*lips.y;
 float top=-56.+1.6*along*along+arch*(1.9*lips.x+.68);
 pos=vec3(across,-28.+.021*across*across,top-arch*level*(1.29+9.4*lips.x));
 dye=mix(vec3(.21,.068,.084),pigment,smoothstep(.15,.32,lips.x));
 }
 return pos*.001;
}
void main(){
 vec3 pos=point/16000.;
 kind=int(binding.w);
 dye=pigment;
 if(binding.x==2.)pos=portrait(pos*125.);
 if(kind==7){
 float loose=1.-smoothstep(.05,1.04,pos.z);
 pos.xy+=motion.z*loose*vec2(1.,.43*sin(pos.x*21.+pos.z*6.));
 }
 mat4 joint=bones[int(binding.x)]*(1.-binding.z/255.)+bones[int(binding.y)]*(binding.z/255.);
 surface=(joint*vec4(pos,1.)).xyz;
 if(kind==1)surface=mix(surface,(bones[24]*vec4(pos,1.)).xyz,smoothstep(.069,.122,-pos.z));
 facing=mat3(joint)*normal;
 vec4 clip=camera*vec4(surface,1.);
 clip.z=2.*clip.z-clip.w;
 gl_Position=clip;
}`
export const fragment = `#version 300 es
precision highp float;
in vec3 surface,dye,facing;
flat in int kind;
uniform vec3 halo,eye;
uniform float power;
out vec4 color;
void main(){
 vec3 viewDir=normalize(eye-surface);
 vec3 unitNormal=normalize(facing);
 if(dot(unitNormal,viewDir)<0.)unitNormal=-unitNormal;
 vec3 offset=halo-surface;
 float radius=length(offset);
 float spill=power/(1.+3.7*radius*radius);
 float side=max(0.,dot(unitNormal,offset/max(.01,radius)));
 float key=dot(unitNormal,normalize(vec3(-.48,-.64,.8)));
 float light=.67+.146*smoothstep(-.05,.05,key)+.15*smoothstep(.49,.54,key);
 float rim=pow(clamp(1.-abs(dot(unitNormal,viewDir)),0.,1.),3.);
 vec3 lit=dye*light*vec3(.98,.95,1.);
 lit+=spill*vec3(1.,.61,.21)*(.14*dye+.73*side+.48*rim);
 if(kind==1){
 float edge=smoothstep(.08,.47,side)*.24*spill;
 lit=dye*(vec3(.88,.84,.88)+vec3(.12,.12,.09)*spill)+edge*vec3(1.,.51,.19)*smoothstep(.064,.12,abs(halo.x-surface.x));
 }
 if(kind==4||kind==8||kind==3||kind==2||kind==5)lit=dye;
 if(kind==6)lit=mix(lit,dye,.54);
 color=vec4(lit,1.);
}`
export const skyVertex = `#version 300 es
uniform mat4 inverseCamera;
out vec3 target;
void main(){
 vec2 uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 vec4 point=inverseCamera*vec4(uv,.7,1.);
 target=point.xyz/point.w;
 gl_Position=vec4(uv,1.,1.);
}`
export const skyFragment = `#version 300 es
precision highp float;
in vec3 target;
uniform vec3 halo,eye;
uniform float time,power;
uniform vec2 feet[5];
out vec4 color;
float noiseAt(vec2 point){
 vec3 cell=fract(point.xyx*vec3(.1031,.103,.0973));
 cell+=dot(cell,cell.yzx+33.33);
 return fract((cell.x+cell.y)*cell.z);
}
float ridge(float angle){
 return .46*sin(12.*angle)+.26*sin(32.*angle+.55)+.12*sin(75.*angle)+.04*sin(178.*angle);
}
vec3 valley(vec3 ray){
 float angle=atan(ray.x,ray.y);
 float glow=1.-smoothstep(-.22,.19,ray.z);
 vec3 sky=mix(vec3(.069,.085,.195),vec3(.66,.394,.337),glow);
 vec2 grid=vec2(angle,ray.z)*61.;
 vec2 center=floor(grid);
 float star=noiseAt(center);
 float spark=length(fract(grid)-.23-.54*vec2(star,noiseAt(center+7.)));
 sky+=vec3(.99,.78,.42)*step(.91,star)*(1.-smoothstep(.0,.076,spark))*(.67+.29*sin(time*2.+896.*star));
 if(ray.z<-.012+.054*ridge(angle+.7))sky=vec3(.388,.295,.375);
 if(ray.z<-.058+.05*ridge(angle+.25))sky=vec3(.27,.225,.33);
 if(ray.z<-.113+.05*ridge(angle-.1))sky=vec3(.165,.154,.26);
 if(ray.z<-.001){
 vec3 ground=eye-ray*(eye.z/ray.z);
 float earth=1.-smoothstep(3.,7.,ground.y);
 float scatter=noiseAt(floor(ground.xy*vec2(12.,28.)));
 float dust=.012*sin(ground.y*29.+sin(ground.x*6.))+.018*scatter;
 vec3 sand=vec3(.34,.26,.27)+dust+power*vec3(.43,.285,.122)/(1.+dot(ground.xy,ground.xy)*.74);
 for(int index=0;index<5;index++){
 vec2 dist=(ground.xy-feet[index])*vec2(2.6,6.);
 sand*=.48+.52*smoothstep(.15,1.3,length(dist));
 }
 sky=mix(sky,sand,earth);
 }
 return sky;
}
void main(){
 vec3 ray=normalize(target-eye);
 vec3 sky=valley(ray);
 vec3 toward=halo-eye;
 vec3 up=vec3(0.,0.,1.);
 vec3 across=normalize(cross(toward,up));
 vec3 vertical=normalize(cross(across,toward));
 vec2 offset=vec2(dot(ray,across),dot(ray,vertical))*length(toward);
 float radius=length(offset);
 float angle=atan(offset.y,offset.x);
 float beam=pow(.5+.5*sin(angle*103.+time*.9+sin(19.*angle)),9.);
 float radial=abs(radius-.203);
 float rays=beam*smoothstep(.15,.202,radius)*(1.-smoothstep(.205,.427+.084*sin(angle*37.),radius));
 vec3 aura=vec3(1.,.51,.115)*(exp(-radial*11.)*.72+exp(-radius*3.)*.42+.17*rays);
 aura+=vec3(1.,.94,.66)*(exp(-radial*115.)*1.35+.072*rays);
 color=vec4(sky+aura*power,1.);
}`
