import { lane, axleHalf } from './stock.js'
import { groupSize } from './census.js'
import { grass, leaves, reflectionLimit } from './riverbank-flora.js'
import { shadowBounds, members, groupSpacing } from './procession.js'
import { cellSize } from './waves.js'
import { waterLevel, heldEdge, currentSpeed } from './dimensions.js'

// The two shaders share the same arithmetic and uniform offsets.
export function riverShaders(glsl) {
  const scalar = glsl ? 'float' : 'f32'
  const pair = glsl ? 'vec2' : 'vec2f',
    triple = glsl ? 'vec3' : 'vec3f',
    quad = glsl ? 'vec4' : 'vec4f'
  const integer = glsl ? 'int' : 'i32'
  const noise = glsl ? 'grainNoise' : 'noise'
  const local = (type, name) => (glsl ? type + ' ' + name : 'var ' + name + ':' + type)
  const signature = (type, name, args) => {
    const fields = Object.entries(args).map(([field, kind]) =>
      glsl ? kind + ' ' + field : field + ':' + kind,
    )
    return glsl ? type + ' ' + name + '(' + fields + ')' : 'fn ' + name + '(' + fields + ')->' + type
  }
  const types = { glsl, scalar, pair, triple, quad, integer, noise, local, signature }
  return {
    ridge: mountains(types),
    skin: surfaceData(types) + deformation(types) + travelers(types),
    water: shadows(types) + riparian(types) + canopy(types) + disturbances(types) + reflection(types),
  }
}
function surfaceData({ glsl, scalar, triple, signature }) {
  const unsigned = glsl ? 'uint' : 'u32'
  const colors = leaves.map((color) => '0x' + color.toString(16) + 'u').join(',')
  const array = glsl ? 'uint[' + leaves.length + ']' : 'array<u32,' + leaves.length + '>'
  return `
 ${signature(unsigned, 'surfaceTint', { word: unsigned })}{
 if(scene.motion.w>0.&&(word>>16u)==248u){
 return ${array}(${colors})[min((word>>2u)&7u,${leaves.length - 1}u)];
 }
 return word;
 }
 ${signature(triple, 'surfaceData', { point: triple, word: unsigned, tag: scalar })}{
 if(word==0x217e91u){return ${triple}(decodeDepth(tag)+waterRise(point),point.y,0.);}
 if(word==0x217e92u){return ${triple}(decodeDepth(tag)-drawdown(point.x),point.y,1.);}
 return ${triple}(${scalar}(word&1u),${scalar}((word>>1u)&1u),tag/126.);
 }`
}
function mountains({ glsl, scalar, pair, triple, quad, integer, noise, local, signature }) {
  return `
 ${signature(triple, 'mistColor', {})}{
 if(scene.motion.w==0.){return scene.horizon.rgb;}
 return scene.horizon.rgb*${triple}(.48,.54,.42);
 }
 ${signature(triple, 'valley', { ray: triple, skyColor: triple })}{
 if(scene.motion.w==0.||ray.y>.34){return skyColor;}
 ${local(scalar, 'bearing')}=fract(${glsl ? 'atan' : 'atan2'}(-ray.z,-ray.x)*.15915494+1.)*360.;
 ${local(integer, 'sector')}=${integer}(floor(bearing))%360;
 ${local(quad, 'line')}=mix(scene.ridges[sector],scene.ridges[(sector+1)%360],fract(bearing))*.001;
 ${local(scalar, 'altitude')}=ray.y+.002*${noise}(ray.xz*172.);
 ${local(scalar, 'farSlope')}=max(line.w,line.z)*3.25;
 ${local(scalar, 'middle')}=max(line.z,line.y)*2.65;
 ${local(scalar, 'nearSlope')}=line.x*1.65;
 ${local(scalar, 'grain')}=${noise}(${pair}(bearing*.84+altitude*33.,altitude*49.));
 ${local(triple, 'stone')}=mix(${triple}(.16,.16,.28),${triple}(.63,.48,.42),scene.conditions.x)*(.75+.4*grain);
 ${local(triple, 'land')}=mix(skyColor,mix(scene.horizon.rgb,stone,.42),1.-smoothstep(farSlope-.002,farSlope+.002,altitude));
 land=mix(land,mix(scene.horizon.rgb,stone,.64),1.-smoothstep(middle-.002,middle+.002,altitude));
 land=mix(land,mix(scene.horizon.rgb,stone,.85),1.-smoothstep(nearSlope-.002,nearSlope+.002,altitude));
 return mix(mistColor(),land,smoothstep(-.024,.012,ray.y));
 }`
}
function deformation({ integer, triple, quad, local, scalar, signature }) {
  return `
 ${signature(triple, 'deform', { point: triple, slot: integer })}{
 ${local(integer, 'part')}=slot%16;
 ${local(quad, 'rest')}=${quad}(point,1.);
 ${local(triple, 'moved')}=(scene.joints[slot]*rest).xyz;
 if(part==1){
 ${local(scalar, 'weight')}=smoothstep(1.27,1.38,point.y);
 if(slot==1){weight=smoothstep(1.39,1.46,point.y);}
 moved=mix((scene.joints[slot-1]*rest).xyz,moved,weight);
 }
 if(part==6||part==9){
 ${local(triple, 'shin')}=(scene.joints[slot+1]*rest).xyz;
 ${local(triple, 'sole')}=(scene.joints[slot+2]*rest).xyz;
 moved=mix(mix(sole,shin,smoothstep(.096,.19,point.y)),moved,smoothstep(.346,.42,point.y));
 }
 if(part==3&&point.y>=.89){return (scene.joints[slot-3]*rest).xyz;}
 if(part==3||(slot==0&&point.y<.89)){
 ${local(integer, 'root')}=slot-part;
 ${local(scalar, 'scale')}=length(scene.joints[root][0].xyz);
 ${local(scalar, 'loose')}=1.-smoothstep(.48,.89,point.y);
 ${local(quad, 'axis')}=${quad}(0.,point.y,0.,1.);
 ${local(scalar, 'center')}=scene.joints[root][3].z;
 ${local(scalar, 'bend')}=smoothstep(.32,.43,point.y);
 ${local(scalar, 'left')}=mix((scene.joints[root+7]*axis).z,(scene.joints[root+6]*axis).z,bend)-center;
 ${local(scalar, 'right')}=mix((scene.joints[root+10]*axis).z,(scene.joints[root+9]*axis).z,bend)-center;
 ${local(scalar, 'side')}=smoothstep(-.105,.105,point.x);
 ${local(scalar, 'leg')}=mix(left,right,side);
 ${local(scalar, 'front')}=smoothstep(-.07,.08,point.z);
 ${local(scalar, 'reach')}=mix(min(0.,leg),max(0.,leg),front);
 ${local(scalar, 'fold')}=mix(min(left,right),max(left,right),front);
 moved=mix((scene.joints[root]*rest).xyz,moved,loose);
 moved.z+=(mix(reach,fold,.48)+point.z*scale*.22)*loose;
 moved.x+=point.x*scale*.15*loose;
 if(root==16){moved.z+=scale*(front-.5)*.094*(1.-smoothstep(.59,.83,point.y));}
 moved.y+=.04*scale*(1.-smoothstep(.16,.4,point.y));
 }
 if(slot==5&&point.y>1.16&&point.z<.24){
 moved=mix(moved,(scene.joints[0]*rest).xyz,smoothstep(1.16,1.35,point.y));
 }
 return moved;
 }`
}
function disturbances({ integer, scalar, triple, pair, local, signature }) {
  return `
 ${signature(scalar, 'sampleWave', { row: integer, column: integer })}{
 ${local(integer, 'address')}=row*32+column;
 return scene.cells[address/4][address%4];
 }
 ${signature(scalar, 'disturbance', { point: triple })}{
 if(scene.impact.w==0.){return 0.;}
 ${local(triple, 'delta')}=point-scene.impact.xyz;
 ${local(pair, 'grid')}=${pair}(mix(delta.x,delta.y,scene.impact.w-1.),delta.z)/${cellSize}+15.5;
 if(min(grid.x,grid.y)<0.||max(grid.x,grid.y)>=31.){return 0.;}
 ${local(integer, 'row')}=${integer}(grid.x);
 ${local(integer, 'column')}=${integer}(grid.y);
 ${local(pair, 'weight')}=fract(grid);
 return mix(mix(sampleWave(row,column),sampleWave(row+1,column),weight.x),mix(sampleWave(row,column+1),sampleWave(row+1,column+1),weight.x),weight.y);
 }
`
}
function travelers({ glsl, scalar, triple, quad, integer, local, signature }) {
  const unsigned = glsl ? 'uint' : 'u32'
  return `
 ${signature(triple, 'garment', { word: unsigned })}{
 return ${triple}(${scalar}((word>>11u)&31u)/31.,${scalar}((word>>5u)&63u)/63.,${scalar}(word&31u)/31.);
 }
 ${signature(triple, 'stride', { rest: triple, word: unsigned })}{
 ${local(integer, 'member')}=min(${members - 1},${integer}((word>>16u)&127u));
 ${local(quad, 'pose')}=scene.crowd[member];
 if(pose.w<0.){return pose.xyz;}
 ${local(quad, 'leftFoot')}=scene.steps[member*2];
 ${local(quad, 'rightFoot')}=scene.steps[member*2+1];
 ${local(scalar, 'size')}=leftFoot.w;
 if((word&0x800000u)!=0u){return pose.xyz+size*(rest+${triple}(0.,rightFoot.w,rightFoot.x));}
 ${local(quad, 'foot')}=mix(leftFoot,rightFoot,step(0.,rest.x));
 ${local(triple, 'limb')}=rest;
 ${local(scalar, 'cycle')}=pose.w*3.14159265;
 ${local(scalar, 'swing')}=sign(rest.x)*cos(cycle);
 ${local(scalar, 'leg')}=1.-smoothstep(.10,.68,rest.y);
 ${local(scalar, 'arm')}=smoothstep(-.14,-.08,rest.z)*smoothstep(.19,.24,abs(rest.x))*smoothstep(.7,.82,rest.y)*(1.-smoothstep(.87,1.3,rest.y));
 limb.z+=leg*foot.x;
 limb.y+=leg*(foot.y+rest.z*foot.z);
 if(member%${groupSize}==0&&rest.x>.19){
 limb.z+=arm*rightFoot.x;
 limb.y+=arm*rightFoot.w;
 }else{limb.z-=.17*swing*arm*scene.tree.x;}
 limb.y+=.027*swing*swing*(1.-leg)*scene.tree.x;
 limb.x+=.028*sin(cycle)*smoothstep(.55,1.27,rest.y)*scene.tree.x;
 limb.y+=scene.tree.z*.009*smoothstep(.72,1.31,rest.y)*sin(scene.motion.x*1.78+cycle);
 return pose.xyz+size*limb;
 }`
}
function shadows({ signature, scalar, pair, triple, integer, quad, local }) {
  return `
 ${signature(scalar, 'groundShade', { point: triple })}{
 if(point.x> ${shadowBounds.start}&&point.x<${shadowBounds.end.toFixed(1)}&&scene.crowd[0].w>=0.){
 ${local(scalar, 'front')}=scene.crowd[0].z;
 ${local(integer, 'groupIndex')}=${integer}(clamp(floor((front-point.z+${shadowBounds.margin})/${groupSpacing}),0.,${members / groupSize - 1}.))*${groupSize};
 for(${local(integer, 'slot')}=0;slot<${groupSize};slot++){
 ${local(pair, 'offset')}=(point.xz-scene.crowd[groupIndex+slot].xz)*${pair}(2.57,3.98);
 if(dot(offset,offset)<1.){return .51+.49*smoothstep(.58,1.,dot(offset,offset));}
 }
 }
 if(point.x>=-2.||point.x< -61.||point.y<3.25){return 1.;}
 ${local(scalar, 'cover')}=1.;
 for(${local(integer, 'index')}=0;index<${reflectionLimit};index++){
 ${local(quad, 'tree')}=scene.groves[index];
 if(tree.w<=0.){break;}
 ${local(pair, 'offset')}=(point.xz-tree.xz)/tree.w;
 cover=min(cover,.52+.48*smoothstep(.06,1.4,dot(offset,offset)));
 }
 return cover;
 }`
}
function riparian({ triple, scalar, noise, local, signature, glsl }) {
  return `
 ${signature('bool', 'vegetation', { tint: glsl ? 'uint' : 'u32' })}{
 return tint==0x495937u||tint==0x657742u||tint==0x85924fu||tint==0xadb759u||tint==0x758542u;
 }
 ${signature('bool', 'foliage', { tint: glsl ? 'uint' : 'u32' })}{
 return ${leaves.map((color) => 'tint==0x' + color.toString(16) + 'u').join('||')};
 }
 ${signature('bool', 'blade', { tint: glsl ? 'uint' : 'u32' })}{
 return ${grass.map((color) => 'tint==0x' + color.toString(16) + 'u').join('||')};
 }
 ${signature(scalar, 'leafLight', { coord: triple })}{
 ${local(glsl ? 'vec2' : 'vec2f', 'uv')}=coord.xy*2.-1.;
 ${local(scalar, 'speckle')}=${noise}(coord.xy*16.);
 ${local(scalar, 'clump')}=${noise}(coord.xy*5.2);
 ${local(scalar, 'outline')}=length(uv)+.29*(.5-speckle)+.53*(.5-clump);
 if(outline>.9||speckle+.56*clump<.41){discard;}
 return .53+.39*clump+.23*speckle+.24*coord.y+.17*coord.z;
 }
 ${signature(triple, 'bankPaint', { point: triple, baseColor: triple, incision: scalar })}{
 ${local(scalar, 'grain')}=${noise}(point.xz*4.2);
 ${local(scalar, 'mottle')}=${noise}(point.xz*.75);
 ${local(scalar, 'above')}=point.y-${waterLevel};
 ${local(scalar, 'fringe')}=smoothstep(2.,3.8,-point.x);
 ${local(scalar, 'edge')}=1.-smoothstep(.09,.67,abs(above));
 ${local(scalar, 'mud')}=fringe*max(edge,1.-smoothstep(${heldEdge}+.85,${heldEdge}+2.7,point.x))*(1.-smoothstep(.09,.54,above));
 if(point.x>=${heldEdge}&&scene.eye.w<1.){
 ${local(scalar, 'exposed')}=above+drawdown(point.x);
 mud=max(mud,(1.-smoothstep(.05,.84,abs(exposed)))*(1.-smoothstep(.76,1.,scene.eye.w)));
 }
 ${local(scalar, 'channel')}=incision*smoothstep(2.,3.8,point.x);
 ${local(scalar, 'rivulet')}=${noise}(point.xz*${glsl ? 'vec2' : 'vec2f'}(.47,3.8)+mottle);
 mud=max(mud,smoothstep(.08,.84,channel*(.84+.42*rivulet)));
 ${local(scalar, 'pool')}=smoothstep(.54,.65,grain*.34+mottle*.65+.12*${noise}(point.xz*17.))*mud;
 ${local(scalar, 'understory')} =${noise}(point.xz*.083);
 ${local(scalar, 'trail')}=smoothstep(1.68,3.55,abs(point.x+.62)+mottle*1.6+grain*.48+1.4*understory-1.6);
 ${local(scalar, 'meadow')}=smoothstep(-.23,.7,above+grain*.21)*mix(trail,1.,smoothstep(65.,88.,abs(point.z)));

 ${local(triple, 'earth')}=baseColor*mix(.83,1.12,smoothstep(-3.,.5,above))*(.88+.22*mottle);
 earth=mix(earth,earth*${triple}(.38,.86,.54)*(.46+.33*mottle+.22*grain+.59*understory),meadow);
 earth*=.88+.16*understory+.085*${noise}(point.xz*${glsl ? 'vec2' : 'vec2f'}(1.1,.19));
 ${local(scalar, 'track')}=abs(abs(point.x-${lane.toFixed(1)})-${axleHalf});
 earth*=1.-.19*(1.-smoothstep(.035,.088,track))*(.36+.64*grain)*(1.-smoothstep(48.,66.,abs(point.z)));
 earth*=1.+.14*smoothstep(.01,.14,channel)*(1.-smoothstep(.15,.36,channel));
 earth=mix(earth,baseColor*${triple}(.39,.46,.54)*(.67+.53*grain),mud);
 pool=max(pool,smoothstep(.61,.98,channel)*smoothstep(.43,.82,rivulet+.22*grain)*.59);
 return mix(earth*groundShade(point),mix(scene.sky.rgb,scene.horizon.rgb,.37)*(.64+.17*grain),pool*.81);
 }`
}
function canopy({ scalar, integer, triple, quad, local, signature }) {
  return `
 ${signature(triple, 'mirror', { point: triple, ray: triple, wall: scalar })}{
 ${local(triple, 'skyTint')}=mix(scene.horizon.rgb,scene.sky.rgb,smoothstep(-.08,.46,ray.y));
 if(ray.y<=-.075||wall>.7){return skyTint;}
 skyTint=valley(ray,skyTint);
 if(ray.y<=0.||ray.y>.5||distance(point,scene.eye.xyz)>64.){return skyTint;}
 for(${local(integer, 'index')}=0;index<${reflectionLimit};index++){
 ${local(quad, 'tree')}=scene.groves[index];
 if(tree.w<=0.){break;}
 ${local(triple, 'delta')}=tree.xyz-point;
 ${local(scalar, 'along')}=dot(delta,ray);
 ${local(scalar, 'offset')}=dot(delta,delta)-along*along;
 if(along>0.&&offset<tree.w*tree.w){
 return mix(${triple}(.075,.17,.13)*(.25+.75*scene.conditions.x),skyTint,.13+.38*offset/(tree.w*tree.w));
 }
 }
 return skyTint;
 }`
}
function reflection({ scalar, triple, pair, quad, noise, local, signature }) {
  return `
 ${signature(quad, 'current', { point: triple, surface: triple })}{
 ${local(scalar, 'time')}=scene.motion.x;
 ${local(scalar, 'depth')}=max(0.,surface.x);
 ${local(scalar, 'level')}=surface.y;
 ${local(scalar, 'held')}=(1.-surface.z)*smoothstep(0.,.65,drawdown(${heldEdge}));
 ${local(scalar, 'wall')}=held*(1.-smoothstep(${waterLevel}-.31,${waterLevel},level));
 ${local(pair, 'flow')}=${pair}(mix(point.x-time*${currentSpeed.toFixed(5)},point.y-.34*time,wall),point.z);
 ${local(scalar, 'swell')}=${noise}(flow*${pair}(.75,1.38)+time*.14);
 flow.x+=.28*swell+.05*sin(point.z*2.7-time);
 flow.y+=.12*swell+.07*sin(flow.x*1.1+time);
 ${local(scalar, 'fine')}=${noise}(flow*${pair}(3.5,6.))*.65+${noise}(flow*${pair}(11.,18.))*.35;
 ${local(scalar, 'crest')}=0.;
 ${local(scalar, 'slope')}=0.;
 ${local(scalar, 'side')}=0.;
 if(surface.z<.5&&scene.impact.w>0.){
 ${local(scalar, 'strength')}=mix(1.-wall,wall,scene.impact.w-1.);
 crest=strength*disturbance(point);
 slope=strength*disturbance(point+${triple}(.12,.12,0.))-crest;
 side=strength*disturbance(point+${triple}(0.,0.,.12))-crest;
 }
 ${local(triple, 'eye')}=normalize(scene.eye.xyz-point);
 ${local(scalar, 'roll')}=.23*(swell-.5)+.17*(fine-.5)-slope*15.;
 ${local(scalar, 'crossSlope')}=(.16+.42*wall)*(${noise}(flow*${pair}(4.,2.))-.5)+.18*(fine-.5)-side*15.;
 ${local(triple, 'normal')}=normalize(${triple}(wall+roll,1.-wall+roll+.19*wall,crossSlope));
 ${local(triple, 'reflected')}=reflect(-eye,normal);
 ${local(scalar, 'reflection')}=.045+.91*pow(1.-min(1.,abs(dot(eye,normal))),4.);
 ${local(scalar, 'day')}=.22+.78*scene.conditions.x;
 ${local(triple, 'skyTint')}=mirror(point,reflected,wall)*${triple}(.78,.93,.97);
 ${local(triple, 'body')}=mix(${triple}(.41,.57,.45),${triple}(.052,.31,.32),smoothstep(.12,3.54,depth))*day*(.69+.38*swell+.27*fine);
 ${local(scalar, 'stream')}=${noise}(flow*${pair}(1.37,5.7)+swell*1.41);
 body+=wall*day*${triple}(.24,.39,.38)*smoothstep(.48,.96,stream+.14*fine)*(.12+.88*level/${waterLevel});
 ${local(scalar, 'rim')}=held*(1.-smoothstep(.025,.25,abs(level-${waterLevel})))*(1.-smoothstep(${heldEdge}+.38,${heldEdge}+.9,point.x));
 ${local(scalar, 'foam')}=max(rim*smoothstep(${heldEdge}-.72,${heldEdge}+.1,point.x),1.-smoothstep(.03,.34+surface.z*.28,depth))*smoothstep(.35,.76,fine*.68+swell*.32);
 ${local(scalar, 'glint')}=pow(max(0.,dot(reflected,scene.sun.xyz)),188.)*smoothstep(.3,.72,fine);
 ${local(scalar, 'ring')}=min(1.,length(${pair}(slope,side))*30.+abs(crest)*6.);
 ${local(triple, 'result')}=mix(body,skyTint,reflection)+day*(.53*foam+.65*glint+.83*ring);
 ${local(scalar, 'opacity')}=clamp(.21+.65*(1.-exp(-depth*.76))+.11*wall+.42*reflection+.38*ring+.26*foam,.16,.97);
 return ${quad}(result,opacity);
 }`
}
