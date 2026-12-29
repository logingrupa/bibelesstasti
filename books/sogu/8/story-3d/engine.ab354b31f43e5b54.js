(()=>{var Jv=Object.defineProperty;var Ee=(n,t)=>{for(var e in t)Jv(n,e,{get:t[e],enumerable:!0})};var Ot=Math.PI*2;function Jt(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var tn=n=>Math.max(0,Math.min(1,n)),X=(n,t,e)=>{let i=tn((n-t)/(e-t));return i*i*(3-2*i)},Kv=(n,t,e)=>n+(t-n)*e,Le=(n,t,e)=>Kv(t,e,n()),ti=(n,t)=>t[Math.floor(n()*t.length)];var gi=(n,t)=>Math.atan2(t.x-n.x,t.z-n.z),Vn=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);var Oa={x:0,z:0,turn:0},ir={x:26,z:30,turn:.9},l0={x:.86,z:.1,heading:-.74,clip:"heart",turn:-.28};function f0(n){return{ephraimite:{x:-.2,z:-.28,heading:.86,attentive:!0,turn:.36-.08*n,pitch:.04+.37*n,tilt:.062*n},kinsman:{x:-1.06,z:-.29,heading:1.05,attentive:!0,pitch:.09+.22*n,turn:.29}}}var zf={x:26.56,z:29.3,turn:-.87},Lf=(n,t,e,i)=>({plan:"witnesses",count:n,focus:{x:t,y:e,z:i}}),h0=Lf(34,0,.14,0),fo={name:"cloak",x:0,z:0,state:()=>({weight:1})},Na=[{role:"israelite",x:-.43,z:-.77,heading:.64,release:2.55,landing:[-.16,.05]},{role:"donor",x:.59,z:-.74,heading:-.39,release:4.24,landing:[.09,-.04]}];function u0({x:n,z:t,heading:e,release:i},s){return{x:n,z:t,heading:e,clip:"drop",phase:X(s,i-.91,i),pitch:.16+.28*X(s,i-1.35,i+.26),calm:X(s,i+.51,i+1.37)}}function d0({role:n,landing:t,release:e}){return{name:"ring-fall",x:fo.x,z:fo.z,giver:n,options:{landing:t},state:({time:i})=>({elapsed:i-e})}}var A0=[{number:1,site:"jordan",built:!0,alt:"Divi Efraima v\u012Bri, viens za\u013C\u0101, otrs oran\u017E\u0101 t\u0113rp\u0101, uzrun\u0101 Gideonu pie Jard\u0101nas. Aust saule.",spread:"dawn",layout:"cover",seconds:5.2,poster:0,stand:Oa,actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:.86,z:.1,heading:-.62,turn:-.16-.1*X(n,2.6,4),pitch:.05+.09*X(n,2.8,4.4)},ephraimite:{x:-.2,z:-.28,heading:.92,clip:"scold",phase:X(n,.3,1.2)*(.72+.28*Math.sin(t*3.1))*(1-X(n,4.2,5.1)),turn:.1*i*e,pitch:.05},kinsman:{x:-.95,z:-.62,heading:.96,turn:.08*i,pitch:.04+.05*e}}),camera:({progress:n},t)=>({look:[t?.12:0,t?2:1.56,-.12],range:(t?5.6:4.4)*(1-.06*X(n,0,1)),angle:.1-.17*X(n,0,1),rise:.05}),speakers:[{role:"ephraimite",quote:0,from:.3,to:4.9}],crowd:{plan:"gathered",count:14,x:.7,z:-3.4,radius:5.2},sights:[{role:"gideon"},{role:"ephraimite"},{role:"kinsman",side:.4},{name:"Citi v\u012Bri",at:[-3.4,1.1,-1.9],range:3.8,angle:-.1,rise:.1}]},{number:2,site:"jordan",built:!0,spread:"dawn",layout:"slash close",seconds:4.8,poster:1.9,stand:Oa,alt:"Gideons pieliek roku pie kr\u016Bt\u012Bm un atbild abiem Efraima v\u012Briem.",actors:({time:n,sway:t})=>({...f0(0),kinsman:{x:-.62,z:-1.12,heading:.94,attentive:!0,pitch:.09},gideon:{...l0,phase:X(n,.25,1.65),pitch:.12+.04*t}}),camera:({progress:n},t)=>({look:[.16,1.49,0],range:(t?3.52:2.17)-.19*n,angle:-.31-.07*n,rise:.03}),speakers:[{role:"gideon",quote:0,from:.24,to:4.65}],sights:[{role:"gideon",side:.82,range:1.45},{role:"ephraimite",side:-1.02,range:1.64}]},{number:3,site:"jordan",built:!0,spread:"dawn",layout:"return",seconds:4.6,poster:1.7,stand:Oa,actors:({time:n})=>({...f0(X(n,1.1,3.8)),gideon:{...l0,phase:1-X(n,2.9,4.6),pitch:.07}}),camera:({progress:n},t)=>({look:[.06+.04*n,1.37,-.2],range:(t?3.92:2.6)-.36*n,angle:.51-.14*n,rise:.12}),speakers:[{role:"gideon",quote:0,from:.05,to:4.2}],sights:[{role:"ephraimite",side:-.26},{role:"kinsman",side:-.6}]},{number:4,site:"jordan",built:!0,spread:"crossing",layout:"side reverse",seconds:6,poster:2,stand:Oa,alt:"Noguru\u0161ie v\u012Bri brien p\u0101ri Jard\u0101nai. Gideons vi\u0146us gaida krast\u0101.",actors:({sway:n})=>({gideon:{x:2.45,z:.48,heading:-.78,turn:-.29+.09*n,pitch:.21,tilt:.05,attentive:!0}}),speakers:[],crowd:{plan:"wading",count:300},camera:({progress:n},t)=>({look:[1.51,.76,-2.2+n*.36],range:(t?7.24:7.03)-.5*n,angle:.02+.072*n,rise:.35-.11*n}),sights:[{name:"Jard\u0101nas brasls",at:[1,1.3,-15],range:13,angle:-1.05,rise:.46},{name:"Ce\u013C\u0161 aug\u0161up",at:[1,.9,-5],range:8,angle:-.81,rise:.36}]},{number:18,site:"jordan",built:!0,spread:"kings",layout:"duo",seconds:5.4,poster:1.6,stand:ir,alt:"Gideons izvaic\u0101 abus \u0137\u0113ni\u0146us. Zebahs vi\u0146am atbild, bet Calmunna klaus\u0101s.",actors:({time:n,sway:t})=>({gideon:{x:-.96,z:.32,heading:1.18,clip:"show",phase:.49*X(n,.2,1.3)*(1-X(n,2,3.2)),turn:.32,pitch:.06},zebah:{x:.35,z:-.31,heading:-.84,turn:-.21,pitch:.06+.05*t*X(n,2.45,3.2)},zalmunna:{x:1.31,z:-.35,heading:-.97,turn:-.29,pitch:.07}}),crowd:{plan:"gathered",count:8,x:.2,z:-3.4,radius:3.7},camera:({progress:n},t)=>({look:[.09+.05*n,1.28,0],range:(t?5.65:3.95)-.4*n,angle:-.19+.35*n,rise:.08}),speakers:[{role:"gideon",quote:0,from:.22,to:2.4},{role:"zebah",quote:1,from:2.68,to:5.25}],sights:[{role:"zebah",side:.53},{role:"zalmunna",side:.68},{role:"gideon",side:-.17}]},{number:19,site:"jordan",built:!0,spread:"kings",layout:"vignette close",seconds:5,poster:2,stand:ir,alt:"Gideons noliec galvu un pieliek roku pie kr\u016Bt\u012Bm.",actors:({time:n,sway:t})=>{let e=X(n,0,.93)*(1-X(n,2.2,4.65));return{gideon:{x:-.96,z:.32,heading:1.18,clip:"heart",phase:X(n,.32,1.53),attentive:!0,turn:.32,pitch:.07+.44*e+.03*t,eyes:e,shock:.08}}},camera:({progress:n},t)=>({look:[-.96,1.45+n*.04,.32],range:(t?1.85:1.49)-.21*n,angle:.79+.31*n,rise:.11}),speakers:[{role:"gideon",quote:0,from:1.05,to:4.94}],sights:[{role:"gideon",side:.55,range:1.26},{name:"Gideons viens",at:[-.96,1.12,.32],range:3.74,angle:-.03,rise:.21}]},{number:20,site:"jordan",built:!0,spread:"kings",layout:"reply",seconds:5.4,poster:2.4,stand:ir,actors:({time:n,sway:t})=>({gideon:{x:-.63,z:-.67,heading:.6,attentive:!0,turn:.17,pitch:.22+.06*t},jether:{x:.32,z:.45,heading:.34,attentive:!0,turn:-.58+.32*X(n,1.34,3),clip:"shrink",phase:X(n,1.24,3.46),pitch:.07+.13*X(n,2.3,4),eyes:.32*X(n,2.3,4),shock:.34}}),holdsPose:["jether"],things:[{name:"sword",holder:"jether"}],camera:({progress:n},t)=>({look:[-.04+.16*n,t?1.11:1.02,.23],range:(t?5.92:3.26)-.36*n,angle:-.22+.19*n,rise:.05}),speakers:[{role:"gideon",quote:0,from:.36,to:1.77}],sights:[{role:"jether",side:-.46,range:1.24},{name:"Zobens makst\u012B",at:[.1,.8,.41],range:2.45,angle:-.82,rise:.12}]},{number:21,site:"jordan",built:!0,spread:"kings",layout:"stand",seconds:5.2,poster:2,stand:ir,actors:({time:n,sway:t})=>({gideon:{x:.82,z:.32,heading:-.64,pitch:.21+.21*X(n,.52,2.2),turn:-.16+.04*t}}),things:[{name:"saddle-camel",x:-1,z:-.86,heading:.46,options:{crescents:!0},state:({time:n,clock:t})=>({glance:.22*X(n,.42,2.8)+.03*Math.sin(t)})},{name:"saddle-camel",x:-2.78,z:-1.96,heading:.22,options:{crescents:!0}}],camera:({progress:n},t)=>({look:[-.73+.08*n,1.32,-.18],range:(t?6.6:4.95)-.3*n,angle:.46-.16*n,rise:.03}),speakers:[{role:null,quote:0,from:.4,to:4.9}],silent:!0,sights:[{name:"Zelta m\u0113nesti\u0146\u0161",at:[-.53,1.46,.09],range:.93,angle:.34,rise:.01},{name:"Abi kamie\u013Ci",at:[-1.42,1.22,-.94],range:6.05,angle:.07,rise:.09}]},{number:22,site:"jordan",built:!0,alt:"Isra\u0113la v\u012Brs izstiept\u0101m rok\u0101m uzrun\u0101 Gideonu. Apk\u0101rt st\u0101v citi v\u012Bri.",spread:"throne",layout:"panorama",seconds:5.4,poster:2.1,stand:ir,actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:.78,z:-.08,heading:-.55,turn:-.22*e,pitch:.03+.04*Math.sin(t*.9),shock:.05+.22*X(n,1.6,2.6)},israelite:{x:-.52,z:.02,heading:.98,clip:"ask",phase:X(n,.2,1.3)*(.86+.14*Math.sin(t*2.3))*(1-X(n,4.6,5.4)),turn:.09*i,pitch:.03}}),camera:({progress:n},t)=>({look:[.13,t?1.12:1.2,-.1],range:(t?4.6:3.3)*(1-.07*X(n,0,1)),angle:.34-.3*X(n,0,1),rise:.09}),speakers:[{role:"israelite",quote:0,from:.4,to:4.9}],crowd:{plan:"gathered",count:46,x:-.3,z:-6.4,radius:9},sights:[{role:"israelite"},{role:"gideon"},{name:"Isra\u0113la v\u012Bri",at:[3.8,1.1,-5],range:4.8,angle:-.35,rise:.13},{name:"Jard\u0101nas ieleja",at:[3.5,1.4,-13],range:9,angle:-.3,rise:.1}]},{number:23,site:"jordan",built:!0,spread:"throne",layout:"shout close",seconds:5.2,poster:1.8,stand:{...ir,turn:-1.64},alt:"Gideons pieliek roku pie kr\u016Bt\u012Bm un skat\u0101s debes\u012Bs. Isra\u0113la v\u012Bri klaus\u0101s.",actors:({time:n,sway:t})=>({gideon:{x:.78,z:-.08,heading:-.27,clip:"heart",phase:.86*X(n,.32,1.77),turn:-.58+.36*X(n,1,2.8),pitch:.04-.52*X(n,.93,2.1)+.03*t},israelite:{x:-.72,z:-.26,heading:1.14,turn:.33,pitch:.04,attentive:!0}}),crowd:Lf(40,.78,1.58,-.08),camera:({progress:n},t)=>({look:[-.035,1.36+.11*n,0],range:(t?4.34:4.12)-.28*n,angle:.16-.12*n,rise:-.33}),speakers:[{role:"gideon",quote:0,from:.19,to:5}],sights:[{role:"gideon",range:1.42},{name:"Klaus\u012Bt\u0101ji",at:[-.72,1.29,-.26],range:3.3,angle:.38,rise:.07}]},{number:24,site:"jordan",built:!0,spread:"gold",layout:"messenger close",seconds:5,poster:1.6,stand:zf,alt:"Gideons pastiepj plaukstu. Isra\u0113la v\u012Brs skat\u0101s uz auskaru sav\u0101 rok\u0101.",actors:({time:n,sway:t})=>({gideon:{x:.91,z:-.14,heading:-.81,turn:-.29,clip:"show",phase:.63*X(n,.18,1.49),pitch:.16+.03*t},israelite:{...u0(Na[0],0),attentive:!0,turn:.38-.65*X(n,1.53,3.45),pitch:.11+.48*X(n,1.62,3.32)}}),holdsPose:["israelite"],crowd:Lf(35,.91,1.54,-.14),things:[fo,d0({...Na[0],release:1/0})],camera:({progress:n},t)=>({look:[.3-.06*n,1.26,-.29],range:(t?3.95:2.86)-.23*n,angle:.31-.25*n,rise:.04}),speakers:[{role:"gideon",quote:0,from:.32,to:4.69}],sights:[{name:"Auskars",at:[-.39,.97,-.33],range:.57,angle:.73,rise:-.09},{role:"gideon",side:.41,range:1.64}]},{number:25,site:"jordan",built:!0,spread:"gold",layout:"bank",seconds:6,poster:4.7,stand:zf,alt:"V\u012Bri cits p\u0113c cita nomet zelta auskarus uz apmet\u0146a.",actors:({time:n})=>Object.fromEntries(Na.map(t=>[t.role,u0(t,n)])),crowd:h0,things:[fo,...Na.map(d0),{name:"ring-fall",x:0,z:0,state:({time:n})=>({time:n-3.35,weight:1})}],camera:({time:n,progress:t,clock:e},i)=>{let s=X(n,1.08,2.65),r=X(n,3.12,5.45);return{look:[0,1.39-.86*s-.42*r,-.61+.47*s+.14*r],range:(i?3.61:2.67)*(1-s)+s*(1.96-1.13*r),angle:-.14+.3*t+r*.036*Math.sin(e*.64),rise:.04+.38*s+r*(.34+.017*Math.cos(e*.64))}},speakers:[{role:"israelite",quote:0,from:.21,to:1.34}],sights:[{name:"Uz apmet\u0146a",at:[-.03,.02,0],range:.83,angle:-.16,rise:1.12},{name:"Abi dev\u0113ji",at:[.08,1.31,-.73],range:2.94,angle:.14,rise:.09}]},{number:26,site:"jordan",built:!0,spread:"gold",layout:"stand tall",seconds:4.8,poster:2.6,stand:zf,alt:"Uz apmet\u0146a mirdz zelta auskari. Vien\u0101 svaru kaus\u0101 ir zelts, otr\u0101 akmens atsvari.",actors:({sway:n})=>({gideon:{x:-.37,z:-1.68,heading:.18,pitch:.44+.03*n},israelite:{x:.89,z:-1.58,heading:-.54,pitch:.35-.04*n}}),crowd:h0,things:[fo,{name:"ring-heap",x:0,z:0},{name:"balance",x:-.24,z:-.78,state:({time:n})=>({time:n})},{name:"purple",x:.78,z:-.78,heading:-.25},{name:"chains",x:1.1,z:-.11,heading:-.43}],camera:({progress:n},t)=>({look:[.17,(t?.78:.72)+.08*n,-.32],range:(t?4.7:3.75)-.21*n,angle:.14-.22*n,rise:.39+.06*n}),speakers:[],sights:[{name:"Zelta kaudze",at:[0,.08,0],range:.96,angle:.08,rise:.52},{name:"Svari",at:[-.24,.58,-.78],range:2.17,angle:-.28,rise:.61},{name:"Purpurs un kaklarotas",at:[.96,.09,-.43],range:1.58,angle:.31,rise:.95}]}];var Zv={x:0,z:0,turn:0},Ha=n=>9.5*X(n,0,4.4),p0=n=>X(n,4.5,5.5),$v=[5.6,6.2],m0=n=>X(n,...$v),g0=[{number:10,site:"karkor",built:!0,spread:"camp",layout:"panorama",seconds:5.4,poster:1.8,stand:{x:-34,z:-140,turn:0},actors:({time:n,sway:t})=>({zebah:{x:-.75,z:0,heading:.35,turn:.45*X(n,1.4,2.4)*(1-X(n,3.6,4.6))+.05*t},zalmunna:{x:.45,z:-.5,heading:-.3,turn:-.35*X(n,.6,1.5)}}),camera:({progress:n},t)=>({look:[t?.6:1.4,t?2.2:2.6,0],range:t?14:10.5,angle:-.3+.3*X(n,0,1),rise:.11}),speakers:[],crowd:{plan:"encamped",count:20,circles:[{x:7.9,z:-25.8,radius:2.2,count:6,sits:!0,bearings:[-1.9,1.9]},{x:-5,z:-12,radius:1.7,count:5,sits:!0},{x:4.6,z:-11,radius:1,count:3},{x:5,z:-19,radius:1.1,count:4}],walkers:[{from:[9,-8],to:[-8,-9]},{from:[-10,-5],to:[-13,-28]}],pace:1.1,seconds:5.4},sights:[{role:"zebah"},{role:"zalmunna"},{name:"Vakara ugunskurs",at:[7.9,.9,-25.8],range:7.5,angle:.55,rise:.16},{name:"Nometnes pla\u0161ums",at:[10,7,-60],range:44,angle:.5,rise:.12}]},{number:11,site:"karkor",built:!0,spread:"camp",layout:"army",seconds:6.6,poster:4.4,stand:{x:-32,z:-84,turn:0},alt:"Gideona v\u012Bri skrien p\u0101ri stepei uz tel\u0161u nometni. Nometn\u0113 k\u016Bp ugunskurs, un neviens v\u0113l neb\u0113g.",actors:()=>({}),camera:({progress:n},t)=>({look:[0,1.4,-4],range:24,angle:.1-.14*X(n,0,1),rise:t?.3:.24}),speakers:[],crowd:{plan:"charge",count:60,z:8,width:14,depth:18,free:1.2,pace:4.3,from:-.9,length:44},sights:[{name:"Mier\u012Bg\u0101 nometne",at:[7,1,-82],range:19,angle:.25,rise:.14},{name:"Gideona v\u012Bri",crowd:"runner",range:7,angle:2.5,rise:.12}]},{number:12,site:"karkor",built:!0,spread:"camp",layout:"chase",seconds:7,poster:3.4,stand:Zv,actors:({time:n,clock:t})=>{let e=Ha(n)-9.5,i=(s,r,o)=>({x:s+.75*o,z:r+e-.14*(1-o),heading:.06,seat:o<1?"camel":void 0,clip:o<1?"ride":void 0,calm:o,phase:(1-o)*(.5+.5*Math.sin(t*4.2*(1-X(n,3.6,4.6)))),turn:.6*X(n,1.2,1.8)*(1-X(n,2.6,3.2)),shock:.25+.3*X(n,3.6,4.6)});return{zebah:i(-.9,-1.1,m0(n)),zalmunna:i(1.2,-3.6,m0(n-.3))}},camera:({time:n,progress:t},e)=>({look:[.2,1.5,.6*Ha(n)-8],range:e?25:21,angle:-.5+.34*X(t,0,1),rise:.055}),speakers:[],crowd:{plan:"ring",count:40,x:.2,z:-2.4,radius:6.2,from:1.4,to:4.8,scattering:300},things:[{name:"saddle-camel",x:-.9,z:-1.1,heading:.06,state:({time:n})=>({travel:Ha(n)-9.5,kneel:p0(n)})},{name:"saddle-camel",x:1.2,z:-3.6,heading:.06,state:({time:n})=>({travel:Ha(n)-9.5,kneel:p0(n-.3)})}],sights:[{name:"Zebahs un Calmunna",at:[.2,1.5,-2.4],range:25,angle:.62,rise:.12},{name:"Gideona v\u012Bri",crowd:"runner",range:5,angle:.4,rise:.2},{name:"\u0136\u0113ni\u0146u nometne",at:[-25,1.4,-161],range:27,angle:.3,rise:.11}]}];var ho={x:0,z:0,turn:0},Uf=n=>6.3*X(n,0,4.9),v0=[{number:27,site:"ofra",built:!0,alt:"Ofr\u0101 uz koka stat\u012Bva uzlikts ar zeltu rot\u0101ts efods. \u013Baudis t\u0101 priek\u0161\u0101 klan\u0101s.",spread:"gold",layout:"stand",seconds:5.6,poster:2.4,stand:ho,actors:({lift:n,sway:t})=>({"gideon-old":{x:.98,z:-1.35,heading:-.68,turn:-.16+.08*t,pitch:.06+.24*n,shock:.21*n}}),speakers:[],crowd:{veils:!0,plan:"bowing",people:[[-1.22,.23,17],[-1.51,1.17,6,"kneel"],[-2.49,.48,3],[1.52,.67,16],[-2.74,-.75,4],[-1.73,-1.51,10],[-3.61,.24,0,"kneel"],[2.41,-.57,8,"kneel"],[-3.51,-1.79,1,"stand"],[-2.47,-2.35,17],[-1.14,-2.7,7,"stand"],[2.34,-1.88,2],[3.25,-1.38,9],[3.83,-.35,3],[3.08,.63,16],[-3.13,-3.76,11,"stand"],[-2.12,-3.73,1,"stand"],[-1.42,-4.74,4],[2.76,-3.35,7,"stand"],[3.7,-3.09,11,"stand"],[4.1,-2.19,17],[4.85,-1.61,10]]},things:[{name:"ephod",x:0,z:0}],camera:({progress:n},t)=>({look:[0,.9,0],range:t?6.85:5.45,angle:.18-.15*n,rise:.15}),sights:[{name:"Zelta efods",at:[0,.93,0],range:2.6,angle:.08,rise:.08},{name:"Gideons",at:[.98,1.42,-1.35],range:1.46,angle:-.14,rise:.06}]},{number:28,site:"ofra",built:!0,spread:"peace",layout:"panorama",seconds:5.6,poster:2,stand:{...ho,turn:-1.32},actors:()=>({}),speakers:[],crowd:{veils:!0,plan:"harvest",people:[[-.68,1.85,16,-.16],[-1.59,-.22,3,.31],[-3.2,-.4,6,.25],[-4.33,-.64,17,-.45],[-5.47,-.08,0,.08],[.14,-2.63,1,-.42],[-2.86,-2.05,7,.41],[-1.93,-2.61,9,.25]]},things:[{name:"wheat",x:-4.2,z:2.67},{name:"sheaves",x:.67,z:.19,heading:-.37},{name:"sheep",x:2.56,z:-.86,heading:-.95},{name:"sheep",x:1.4,z:-2.52,heading:1.18}],camera:({progress:n},t)=>({look:[-1.12,.91,.54],range:t?11.2:8.05,angle:-.21+.23*n,rise:.24}),sights:[{name:"Kvie\u0161u v\u0101rpas",at:[-1.04,.94,1.74],range:3.75,angle:.06,rise:.09},{name:"Aitas gan\u012Bb\u0101s",at:[2,.48,-1.64],range:4.62,angle:.1,rise:.23}]},{number:29,site:"ofra",built:!0,alt:"Gideons iet m\u0101jup uz savu namu Ofr\u0101. Blakus aug liels ozols.",spread:"peace",layout:"side",seconds:5.4,poster:1.8,stand:ho,actors:({time:n})=>({"gideon-old":{x:.35,z:-.97-Uf(n),heading:Math.PI,walk:Uf(n),calm:X(n,4.33,4.93)}}),speakers:[],camera:({time:n},t)=>({look:[-.62,1.24,-2.5-Uf(n)*.67],range:t?7.8:6.4,angle:.69-.49*X(n,2.8,5.4),rise:.13}),sights:[{name:"Nama durvis",at:[.35,1.05,-7.5],range:4.75,angle:-.26,rise:.07},{name:"Ozols pie nama",at:[-7.85,2.75,-9],range:13,angle:.32,rise:.16}]},{number:30,site:"ofra",built:!0,spread:"peace",layout:"bank",seconds:5,poster:1.9,stand:ho,actors:({clock:n,lift:t,sway:e})=>({"gideon-old":{x:1.05,z:-.35,heading:-.5,clip:"heart",phase:.36+.5*t,turn:-.26*t+.05*e,pitch:.05+.03*Math.sin(n*.8)}}),camera:({progress:n},t)=>({look:[t?-.28:-.35,t?1:1.06,-1.3],range:(t?6.6:4.7)*(1-.05*X(n,0,1)),angle:.28-.34*X(n,0,1),rise:.12}),speakers:[],crowd:{plan:"sons",people:[[-1.75,-1.2,.98],[-.7,-2,.9],[-.2,-1.5,.74],[-1.53,-3.3,1],[.3,-2.9,.83]]},sights:[{role:"gideon-old"},{name:"Gideona d\u0113li",at:[-.8,.92,-2.1],range:4.9,angle:.1,rise:.14},{name:"Ozols",at:[-9.5,3,-9],range:11,angle:.5,rise:.06},{name:"Gideona nams",at:[1.5,1.5,-9],range:7.5,angle:-.2,rise:.08}]},{number:32,site:"ofra",built:!0,spread:"farewell",layout:"side",seconds:5,poster:2,stand:{x:0,z:0,turn:1.4},actors:()=>({}),speakers:[],crowd:{veils:!0,plan:"mourning",target:[0,-.55],people:[[-1.31,.91,17],[1.6,1.05,3],[-2.27,1.52,6],[2.55,1.64,16],[-3.31,1.34,10],[3.39,1.09,7],[-3.93,2.87,4],[-1.85,2.77,8],[1.08,3.13,1],[3.85,2.43,9]]},things:[{name:"tomb",x:0,z:-3}],camera:({progress:n},t)=>({look:[-.3,1.03,.43],range:t?9.9:8.9,angle:.37-.11*n,rise:.12}),sights:[{name:"Jo\u0101\u0161a kaps",at:[0,.8,-.7],range:2.93,angle:.02,rise:.17},{name:"Gideona \u0123imene",at:[-1.65,1.04,1.3],range:3.08,angle:1.98,rise:.14}]},{number:34,site:"ofra",built:!0,spread:"forgotten",layout:"side reverse",seconds:4.6,poster:1.8,stand:{x:0,z:0,turn:1.46},actors:()=>({}),speakers:[],things:[{name:"altar",x:0,z:0}],camera:({progress:n})=>({look:[0,.52,0],range:4.62-.48*n,angle:.22-.38*n,rise:.09}),sights:[{name:"Alt\u0101ra akme\u0146i",at:[0,.54,0],range:3.34,angle:-.88,rise:.66},{name:"Gar\u0101 z\u0101le",at:[.34,.28,.83],range:1.76,angle:.67,rise:.08}]},{number:35,site:"ofra",built:!0,spread:"forgotten",layout:"panorama",seconds:5.4,poster:2.2,stand:ho,actors:()=>({}),speakers:[],things:[{name:"window",mount:"house",x:1.5,z:-10.5,options:{size:1.25}},{name:"horn",x:.12,z:-3.2,heading:.35}],lamp:{x:3.25,y:2.08,z:-7.24,power:.55,color:"#ffd27a"},alt:"Gideona nama log\u0101 v\u0113l deg gaisma. Tuk\u0161aj\u0101 pagalm\u0101 gu\u013C rags.",camera:({progress:n},t)=>({look:[1,1.18,-6.8],range:(t?11.6:8.4)+n,angle:-.13,rise:.071}),sights:[{name:"Rags pagalm\u0101",at:[.1,.1,-3.1],range:1.36,angle:-.11,rise:.59},{name:"Gaisma log\u0101",at:[3.25,2.06,-7.65],range:2.85,angle:-.32,rise:.04}]}];var kf={from:.5,takes:1.1};function sr({run:n},t,e){let i=e+kf.from,s=tn((n-i)/kf.takes);return t*(Math.min(n,i)+kf.takes*(s-s**2/2))}var x0={x:0,z:0,turn:0},Ff={x:2,z:21,turn:0},t3={x:-20,z:31.8,turn:-2.2455},uo={x:-5.5,z:-9,heading:.2},w0=[{number:8,site:"penuel",built:!0,spread:"tower",layout:"side reverse",seconds:5.6,poster:4,stand:Ff,actors:({time:n,clock:t,sway:e})=>({gideon:{x:.75,z:.5,heading:3.6,turn:.1*e},penuelite:{x:-.15,z:-.8,heading:.35,clip:"refuse",phase:X(n,.8,1.7)*(.93+.07*Math.sin(t*2.6))*(1-X(n,4.7,5.5)),turn:.05*e}}),camera:({progress:n})=>({look:[0,1.7,.6],range:14.6*(1-.06*X(n,0,1)),angle:.3-.12*X(n,0,1),rise:.22}),speakers:[],crowd:{plan:"column",count:18,way:[[7,57],[4.5,37],[2,19],[.6,2.6]],first:50.4,pace:.6,seconds:5.6},things:[{name:"tower",x:uo.x-Ff.x,z:uo.z-Ff.z,heading:uo.heading}],sights:[{role:"penuelite"},{name:"Gideona v\u012Bri",crowd:"walker",range:5.5,angle:-1.9,rise:.1},{name:"Penu\u0113las tornis",at:[-7.5,2.8,-30],range:13,angle:.35,rise:.02},{name:"Penu\u0113las nog\u0101ze",at:[-82,14,24],range:50,angle:-.4,rise:.12}]},{number:9,site:"penuel",built:!0,spread:"tower",layout:"stand tall",seconds:5,poster:2,stand:x0,actors:({time:n,lift:t,sway:e})=>({gideon:{x:.4,z:.3,heading:-1.3,clip:"show",phase:X(n,.2,1.4)*(1-X(n,4.4,5)),turn:.5*t},penuelite:{x:-2.3,z:-.4,heading:1.25,turn:.1*e}}),camera:({progress:n},t)=>({look:[-2.8,t?4.1:3.9,-5],range:(t?20:17.5)*(1-.06*X(n,0,1)),angle:.36-.12*X(n,0,1),rise:-.06}),speakers:[{role:"gideon",quote:0,from:.3,to:4.4}],things:[{name:"tower",...uo}],sights:[{role:"gideon"},{role:"penuelite"},{name:"Tor\u0146a durvis",at:[-5,1.3,-5.6],range:5.5,angle:-.35,rise:.05},{name:"Penu\u0113las m\u0101jas",at:[6,1.6,-15],range:10,angle:.15,rise:.1}]},{number:13,site:"penuel",built:!0,spread:"return",layout:"side",seconds:5.4,poster:2,stand:t3,actors:n=>{let t=sr(n,1.25,5.4);return{gideon:{x:.1,z:t-3,heading:0,walk:t,turn:.12*n.sway,pitch:.04}}},camera:(n,t)=>({look:[-.9,.9,sr(n,1.25,5.4)-4.6],range:t?7.4:6.4,angle:.42-.1*n.progress,rise:.12}),speakers:[],crowd:{plan:"column",count:26,way:[[-8.7,-41.7],[-4.7,-27],[-1.6,-16.7],[0,-7.7],[0,0],[0,7.7],[0,15.4]],first:36.5,pace:1.25,seconds:5.4},sights:[{role:"gideon"},{name:"Gideona v\u012Bri",crowd:"walker",range:6,angle:.25,rise:.12},{name:"Penu\u0113las nog\u0101ze",at:[47.8,8,38.6],range:46,angle:1.85,rise:.2}]},{number:17,site:"penuel",built:!0,spread:"ruin",layout:"panorama",seconds:5.4,poster:2.4,alt:"No Penu\u0113las tor\u0146a paliku\u0161as drupas, un virs akme\u0146iem nos\u0113\u017Eas putek\u013Ci. Gideons viens pats raug\u0101s uz t\u0101m.",stand:x0,actors:({time:n,clock:t})=>({gideon:{x:-6.7,z:-1.2,heading:2.7,turn:.25*X(n,.6,2.4),pitch:.08+.16*X(n,2.2,4)+.02*Math.sin(t*.9)}}),camera:({progress:n},t)=>({look:[-6.7,2.1,-5.4],range:(t?18:13)*(1-.06*X(n,0,1)),angle:.85-.15*X(n,0,1),rise:.1}),speakers:[],things:[{name:"broken-tower",...uo,state:({run:n})=>({fallen:.82*X(n,-.5,7)})}],sights:[{role:"gideon"},{name:"P\u0101rraut\u0101 siena",at:[-4.6,2.6,-6.4],range:8,angle:.55,rise:.06},{name:"Nog\u0101ztie akme\u0146i",at:[-4.2,.3,-3.6],range:3.6,angle:-.5,rise:.32}]}];var Of={Gideon:{skin:"#bc714b",cloth:"#1595a1",mature:!0,beard:!0,size:.245,neckDrop:.016,step:.094,blinkAt:1.4},Purah:{skin:"#ac6040",cloth:"#485db3",mature:!1,beard:!1,size:.225,neckDrop:.013,step:.119,blinkAt:2.2}},Pn={gideon:{body:"Gideon",name:"Gideons",curls:!0},"gideon-old":{body:"Gideon",name:"Gideons",motionsOf:"gideon",curls:!0,grey:.45},ephraimite:{features:[.126,.077,.025,-.18,-.045,.055,.034],body:"Gideon",name:"Efraima v\u012Brs",beard:5,cloth:"#6f8a3f",wrap:["#4f6a34","#a9b657"],skin:"#a9603f"},kinsman:{features:[-.065,-.075,.064,.05,-.03,.128,.004],shawl:{length:.28,slant:-.094},body:"Purah",name:"Otrs Efraima v\u012Brs",mature:!0,beard:7,cloth:"#b0603a",wrap:["#8a4129","#ee9a5b"],skin:"#bb7550"},leader:{features:[.112,.132,-.099,-.145,.082,-.147,.016],body:"Gideon",name:"Sukotas vadonis",mature:!0,beard:6,cloth:"#c9a468",wrap:["#a57c46","#f2dca4"],skin:"#b16f4c"},penuelite:{features:[.154,.019,-.084,-.13,.035,-.126,-.019],shawl:{length:.28,slant:.054},body:"Purah",name:"Penu\u0113las v\u012Brs",beard:3,cloth:"#5d7f86",wrap:["#41616a","#93b3b0"],skin:"#9a5a3c"},elder:{features:[-.108,.044,-.066,.15,.123,-.034,-.025],shawl:{length:.46,slant:.054},body:"Purah",name:"Sukotas vecajs",mature:!0,beard:4,cloth:"#7c7f96",wrap:["#565a73","#b9bccb"],skin:"#bf8159"},scribe:{features:[-.082,-.042,-.03,.095,.07,-.015,-.022],body:"Purah",name:"Puisis no Sukotas",beard:!1,size:.226,cloth:"#5f6f92",wrap:["#475476","#9fb0d2"],skin:"#ab6a48"},zebah:{features:[.158,.096,.069,-.22,-.12,.172,.051],body:"Gideon",name:"Zebahs",beard:5,cloth:"#7d2c6b",wrap:["#5b1f54","#c98bb4"],skin:"#8f5237",earring:!0},zalmunna:{features:[-.089,-.079,.014,-.183,.029,.087,.067],shawl:{length:.46,slant:.054},body:"Purah",name:"Calmunna",mature:!0,beard:4,cloth:"#8c2944",wrap:["#661c39","#e0a36c"],skin:"#a86546",earring:!0},jether:{body:"Purah",name:"Jeters",beard:!1,cloth:"#2f9aa0",skin:"#bc714b",features:[-.12,-.02,.03,.12,.05,.02,-.03]},israelite:{features:[.09,.11,.04,-.09,.05,-.06,.02],body:"Gideon",name:"Isra\u0113la v\u012Brs",beard:2,cloth:"#b7763c",wrap:["#8a5229","#efc07c"],skin:"#a45f3e"},mother:{features:[-.13,-.05,.02,.11,.09,-.03,-.03],body:"Purah",name:"Ab\u012Bmeleha m\u0101te",beard:!1,woman:!0,cloth:"#b4566e",wrap:["#8b3a55","#f0a5a0"],skin:"#b9774f"},donor:{actorOf:"israelite",motionsOf:"israelite",body:"Gideon",name:"Otrs Isra\u0113la v\u012Brs",features:[-.07,.05,.08,.12,-.02,.09,.04],beard:6,cloth:"#526b58",wrap:["#354a42","#ddba73"],skin:"#ad6542"}};var y0=[{number:31,site:"shechem",built:!0,alt:"Sieviete \u0160ehem\u0101 \u0161\u016Bpo rok\u0101s jaundzimu\u0161o Ab\u012Bmelehu.",spread:"farewell",layout:"vignette close",seconds:5.2,poster:2,stand:{x:0,z:0,turn:0},actors:({clock:n})=>({mother:{x:0,z:0,heading:0,clip:"cradle",phase:.5+.49*Math.sin(n*1.7),pitch:.27}}),keepsMoving:["mother"],camera:({progress:n})=>({look:[0,1.27,.14],range:1.46,angle:-.8+.42*n,rise:.21}),things:[{name:"newborn",holder:"mother"}],speakers:[],sights:[{name:"Ab\u012Bmelehs",at:[.04,1.31,.18],range:1.55,angle:-.22,rise:.44},{name:"M\u0101tes skatiens",at:[.02,1.43,.12],range:1.15,angle:.42,rise:.02},{name:"\u0160ehema",at:[0,2.4,-10],range:9,angle:0,rise:.23}]},{number:33,site:"shechem",built:!0,spread:"idols night",layout:"panorama",seconds:5.4,poster:2.2,stand:{x:0,z:0,turn:0},actors:()=>({}),speakers:[],crowd:{veils:!0,plan:"bowing",people:[[-1.64,.3,16],[-2.65,1.11,6],[1.69,.47,4],[2.62,1.65,17],[-1.62,1.72,8,"kneel"],[1.54,2.28,9,"kneel"],[-3.36,-.31,10],[-2.39,-1.02,0],[2.69,-1.15,3],[3.54,-.19,7],[3.42,-2.29,1,"stand"],[-2.72,-2.55,11,"stand"],[-.89,-4.15,2,"stand"],[1.46,-4.11,11,"stand"]]},things:[{name:"stone",x:0,z:0},{name:"lamp",x:-.65,z:.65},{name:"lamp",x:.72,z:.74}],lamp:{x:-.2,y:.85,z:.9,power:1.3,color:"#ffc463"},camera:({progress:n},t)=>({look:[0,.9,.75],range:t?10.6:8.2,angle:-.68+.27*n,rise:.64-.19*n}),sights:[{name:"Akmens stabs",at:[0,.83,0],range:3.92,angle:.07,rise:.04},{name:"E\u013C\u013Cas lampas",at:[0,.22,.67],range:2.85,angle:0,rise:.49}]}];var xs=(...n)=>[{name:"road",width:2.2,points:n}],rr={stage:{x:.2,z:-3,width:3.4,depth:10},tents:[],fires:[],houses:[],animals:[],worn:[[.3,-3,5,.3]],shores:[],landmarks:{},stone:"limestone"},Ga={jordan:{...rr,place:"jordan",middle:{x:-258,z:-472},turn:1,people:"israel",seed:8093,hasRiver:!0,river:"River Jordan",ford:{x:1,z:-18,radius:12,depth:.72},paths:xs([6,60],[2,22],[.6,5],[.4,-4],[.8,-8.5]),clearings:[{x:.6,z:.4,radius:5},{x:.6,z:-4,radius:3},{x:26,z:30,radius:13}],density:{willow:5,palm:0,reed:3,oak:.1,olive:0,shrub:.7,tuft:1.6,distantTree:1.6,rock:.8}},sukkot:{...rr,place:"sukkot",middle:{x:5,z:-130},turn:2,people:"israel",seed:5147,paths:xs([-3,44],[-1,18],[.2,4],[.6,-10],[5,-30],[14,-62],[22,-110]),houses:[[-7.5,-11,.35,1,"house"],[6.8,-13.5,-.3,1.1,"house"],[-14,-19,.6,1,"house"],[13.5,-22,-.5,1.05,"house"]],village:{x:18,z:-165,radius:70,count:46},clearings:[{x:0,z:0,radius:6},{x:0,z:9,radius:7}],density:{willow:0,palm:.7,reed:0,oak:0,olive:1.2,shrub:1,tuft:1.6,distantTree:.5,rock:.5}},penuel:{...rr,place:"penuel",middle:{x:-25,z:65},turn:0,people:"israel",seed:6421,paths:[...xs([9,78],[6.5,58],[4,40],[1.2,14],[.3,3],[-1.4,-8],[-2.1,-16],[-4,-26],[-9,-36]),...xs([34,57],[18,51],[4,45],[-6,41],[-14,36.6],[-20,31.8],[-26,27],[-32,22.2],[-41,13])],houses:[[2.4,-17.5,-.15,1,"house"],[9.5,-14,-.55,1.05,"house"],[-16.5,-12.5,.7,.95,"house"]],clearings:[{x:0,z:0,radius:6},{x:0,z:9,radius:6},{x:-5.5,z:-8,radius:7},{x:-27,z:28,radius:6}],density:{willow:0,palm:0,reed:0,oak:.7,olive:.5,shrub:1.5,tuft:1.6,distantTree:.4,rock:1.6}},karkor:{...rr,place:"karkor",middle:{x:0,z:0},turn:0,people:"midian",stone:"basalt",seed:9311,wide:!0,camp:{men:15e3,menInTent:8,tents:1875,groups:75,width:1200,depth:667,nearest:120,camels:7400,drawnCamels:160},paths:xs([2,60],[.8,24],[.2,4],[.6,-14],[4,-50],[10,-110]),clearings:[{x:0,z:-2.4,radius:20},{x:0,z:-14,radius:10}],density:{willow:0,palm:0,reed:0,oak:0,olive:0,shrub:1.3,tuft:1.1,distantTree:.05,rock:1.4}},ofra:{...rr,place:"ofra",middle:{x:35,z:-70},turn:0,people:"israel",seed:7219,paths:xs([-6,50],[-1.5,20],[.3,4],[1.2,-2.6],[6.6,-5.6],[8.3,-14],[11,-27],[21,-60]),houses:[[1.5,-10.5,0,1.25,"house"],[14,-17,-.4,1,"house"],[-17,-21,.5,1,"house"],[24,-31,-.7,.95,"house"]],landmarks:{oak:[[-9.5,-9,1.25]]},clearings:[{x:0,z:0,radius:7},{x:-9,z:-4,radius:4},{x:16,z:6,radius:8}],density:{willow:0,palm:0,reed:0,oak:1.2,olive:2.4,shrub:1.2,tuft:1.6,distantTree:.9,rock:1.1}},shechem:{...rr,place:"shechem",middle:{x:50,z:20},turn:3,people:"israel",seed:3391,paths:xs([5,52],[1.4,18],[.2,3],[-.6,-12],[-6,-40],[-10,-90]),houses:[[-6.4,-8.5,.4,1,"house"],[6,-12,-.25,1.1,"house"],[-14.5,-17,.55,1.05,"house"],[15,-20,-.5,1,"house"]],village:{x:6,z:-75,radius:48,count:38},clearings:[{x:0,z:0,radius:6},{x:24,z:10,radius:10}],density:{willow:0,palm:0,reed:0,oak:.8,olive:2,shrub:1,tuft:1.6,distantTree:1,rock:.9}}};var b0={x:0,z:0,turn:0},M0=[{number:5,site:"sukkot",built:!0,alt:"Gideons ar izstieptu roku l\u016Bdz maizi pie Sukotas m\u0101j\u0101m. Aiz vi\u0146a aps\u0113\u017Eas noguru\u0161i v\u012Bri.",spread:"crossing",layout:"bank",seconds:5.6,poster:2.2,stand:b0,actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:.62,z:.12,heading:-.42,clip:"show",phase:X(n,.25,1.6)*(.62+.05*i)*(1-X(n,4.6,5.5)),turn:-.2*e,pitch:.06+.03*Math.sin(t*.9),shock:.12},leader:{x:-.78,z:-.55,heading:.9,turn:.06*i,pitch:.02}}),camera:({progress:n},t)=>({look:[0,t?1.02:1.08,-.5],range:(t?5.6:4.1)*(1-.06*X(n,0,1)),angle:-.36+.3*X(n,0,1),rise:.13}),speakers:[{role:"gideon",quote:0,from:.3,to:5}],crowd:{plan:"resting",count:26,x:1.4,z:-5.6,radius:5.2,farther:60},things:[{name:"basket",x:-1.35,z:-.95,heading:.4}],sights:[{role:"gideon"},{role:"leader"},{name:"P\u0101rguru\u0161ie v\u012Bri",at:[-2.9,.5,-5.2],range:4.2,angle:-.25,rise:.24},{name:"Maizes grozs",at:[-1.35,.3,-.95],range:1.7,angle:.3,rise:.4},{name:"Sukotas m\u0101jas",at:[-2,2.2,-14],range:13,angle:.1,rise:.08}]},{number:6,site:"sukkot",built:!0,spread:"crossing",layout:"side",seconds:4.8,poster:1.7,stand:b0,actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:.62,z:.12,heading:-2.02,turn:.08*i,pitch:.03},leader:{x:-.78,z:-.55,heading:1.12,clip:"refuse",phase:X(n,.2,1.2)*(.94+.06*Math.sin(t*2.4))*(1-X(n,4.2,4.8)),turn:-.12*e,pitch:.02},elder:{x:-1.72,z:-.42,heading:1.25,turn:.1*i}}),camera:({progress:n},t)=>({look:[-.35,1.2,-.35],range:(t?4:3.7)*(1-.07*X(n,0,1)),angle:.8-.12*X(n,0,1),rise:.12}),speakers:[{role:"leader",quote:0,from:.3,to:4.3}],crowd:{plan:"waiting",count:22,x:1.4,z:-6,radius:5.2,toward:{x:0,z:0},sitting:[0,3,5,6,8],standing:[9]},things:[{name:"basket",x:-.76,z:.3,heading:.4}],sights:[{role:"leader"},{role:"gideon",side:-.6},{role:"elder"},{name:"Maizes grozs",at:[-.76,.3,.3],range:1.6,angle:.9,rise:.45}]},{number:7,site:"sukkot",built:!0,spread:"crossing",layout:"point",seconds:5,poster:2,stand:{x:0,z:0,turn:-1.2},actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:.3,z:-.3,heading:-.75,clip:"show",phase:X(n,.4,1.5)*(.8+.04*Math.sin(t*2))*(1-X(n,4.4,5)),turn:.12*e,pitch:.05,shock:0},leader:{x:-1.3,z:0,heading:1.7,turn:.06*i,shock:.2+.3*X(n,1.8,2.6)}}),camera:({progress:n},t)=>({look:[-.1,.98,0],range:(t?5:3.8)*(1-.06*X(n,0,1)),angle:.2-.25*X(n,0,1),rise:-.12}),speakers:[{role:"gideon",quote:0,from:.3,to:4.6}],crowd:{plan:"gathered",count:12,x:3.4,z:-5,radius:3},things:[{name:"thornbush",x:-.34,z:1.3,heading:.3},{name:"thornbush",x:1.3,z:1,heading:1.7,options:{seed:2}}],sights:[{role:"gideon"},{role:"leader"},{name:"\u0112rk\u0161\u0137i",at:[-.34,.4,1.3],range:1.5,angle:.4,rise:.25}]},{number:14,site:"sukkot",built:!0,spread:"return",layout:"side reverse",seconds:5,poster:2.2,stand:{x:-1.6,z:9.5,turn:2.4},actors:({clock:n,lift:t,sway:e})=>({gideon:{x:.56,z:-.3,heading:-.95,turn:-.22+.05*e,pitch:.12+.16*t},scribe:{x:-.3,z:0,heading:.3,clip:"write",phase:.5+.5*Math.sin(n*5.2),pitch:.2,turn:.03*e}}),camera:({progress:n},t)=>({look:[-.05,.93,0],range:(t?3.9:3.6)*(1-.1*X(n,0,1)),angle:-.4+.3*X(n,0,1),rise:.1}),speakers:[],keepsMoving:["scribe"],crowd:{plan:"gathered",count:9,x:1,z:-5,radius:4},things:[{name:"pen",holder:"scribe"},{name:"tablet",holder:"scribe"},{name:"sherds",x:-.78,z:.42,heading:.2}],sights:[{name:"Puisis no Sukotas",at:[-.2,1.2,.12],range:1.72,angle:.24,rise:.12},{role:"gideon"},{name:"M\u0101la lauskas",at:[-.78,.02,.42],range:.95,angle:.2,rise:.8}]},{number:15,site:"sukkot",built:!0,alt:"Gideons ar roku r\u0101da uz abiem sag\u016Bst\u012Btajiem \u0137\u0113ni\u0146iem. Sukotas vadonis klaus\u0101s.",spread:"return",layout:"panorama",seconds:6,poster:2,stand:{x:2,z:1,turn:.5},actors:({time:n,clock:t,lift:e,sway:i})=>({gideon:{x:-.4,z:-.2,heading:1.45,clip:"show",phase:X(n,.2,1.4)*(.96+.04*Math.sin(t*2))*(1-X(n,5.3,6)),turn:-.6*e,pitch:.03},leader:{x:-1.45,z:.1,heading:1.2,turn:.05*i,shock:.1+.6*X(n,.6,1.4)},zebah:{x:1.08,z:-.4,heading:-.7,turn:.06*i,pitch:.06},zalmunna:{x:1.8,z:-.2,heading:-.8,turn:-.05*i,pitch:.08}}),camera:({progress:n},t)=>({look:[t?.12:.2,t?1.05:1.1,-.2],range:(t?7:4.6)*(1-.05*X(n,0,1)),angle:.18-.2*X(n,0,1),rise:.07}),speakers:[{role:"gideon",quote:0,from:.3,to:5.6}],crowd:{plan:"waiting",count:24,x:1,z:-5,radius:6,toward:{x:1.4,z:0},standing:[1,3,4,6,9]},sights:[{role:"leader"},{role:"gideon"},{role:"zebah"},{role:"zalmunna"}]},{number:16,site:"sukkot",built:!0,spread:"return",layout:"vignette close",seconds:4.4,poster:1.6,stand:{x:-1,z:1,turn:-.5},actors:({time:n,clock:t})=>{let e=X(n,.2,1.9);return{elder:{x:-.42,z:-.35,heading:.45,turn:.1+.05*Math.sin(t*.53),pitch:.16+.3*e+.02*Math.sin(t*1.3),eyes:.75*e},leader:{x:.42,z:-.55,heading:-.2,turn:-.1+.06*Math.sin(t*.41),pitch:.1+.32*X(n,.8,2.4)+.02*Math.sin(t*1.1),eyes:.6*e}}},camera:({progress:n},t)=>({look:[0,.98,0],range:(t?4.2:3.6)*(1-.07*X(n,0,1)),angle:-.45+.2*X(n,0,1),rise:.17}),speakers:[],keepsMoving:["elder","leader"],things:[{name:"thornbush",x:.2,z:.54,heading:.4,options:{shape:"cut",seed:3}}],sights:[{role:"elder"},{role:"leader"},{name:"\u0112rk\u0161\u0137u zari",at:[.2,.1,.54],range:1.7,angle:.2,rise:.5}]}];var ws=Object.keys(Pn),eE=Object.keys(Ga),ys=["gideon","ephraimite","kinsman"],_0=[...A0,...M0,...w0,...g0,...v0,...y0].sort((n,t)=>n.number-t.number),e3=new Map(_0.map(n=>[n.number,n]));function we(n){let t=e3.get(n);if(!t)throw Error("No verse "+n);return t}var Xn=_0.filter(n=>n.built).map(({number:n})=>n);var Ao=n=>"mesh-"+n.toLowerCase(),Oi=n=>"actor-"+n,E0=(n,t)=>"motion-"+n+"-"+t,bs=n=>"skyline-"+n,Ni=n=>"land-"+n;var Hi={hills:200,wide:1200},n3={hills:{small:{fineness:92,outer:38},full:{fineness:150,outer:60}},wide:{small:{fineness:92,outer:40},full:{fineness:150,outer:64}}},C0=({wide:n})=>n?"wide":"hills",yn=Object.fromEntries(Object.entries(Ga).map(([n,t])=>[n,{...t,name:n,border:C0(t),fine:n3[C0(t)]}])),Va=n=>Hi[yn[n].border],B0=[(n,t)=>[n,t],(n,t)=>[t,-n],(n,t)=>[-n,-t],(n,t)=>[-t,n]],Ms=n=>yn[n].turn*Math.PI/2,Nf=(n,t,e)=>B0[yn[n].turn](t,e),P0=(n,t,e)=>B0[(4-yn[n].turn)%4](t,e),Ie=n=>we(n).site,po=n=>[Ni(Ie(n)),bs(Ie(n))];var[S0]=Xn,i3=new Set(ys.map(n=>Pn[n].body)),T0=(n,t)=>Object.fromEntries([...n].map(e=>[t(e),t(e)])),mo={engine:"engine",valley:"valley",crowd:"crowd",skyline:bs(Ie(S0)),land:Ni(Ie(S0)),...T0(i3,Ao),...T0(ys,Oi)};var vi=[{number:1,title:"Sav\u0113jie pret sav\u0113jiem",text:"Efraima v\u012Bri vi\u0146am teica: \u201CK\u0101p\u0113c tu mums t\u0101 esi dar\u012Bjis, ka nesauci m\u016Bs, kad devies c\u012Bn\u012Bties ar Midj\u0101nu!?\u201D \u2013 t\u0101 tie vi\u0146am skarbi p\u0101rmeta.",description:"Divi Efraima v\u012Bri, viens za\u013C\u0101, otrs oran\u017E\u0101 t\u0113rp\u0101, uzrun\u0101 Gideonu pie Jard\u0101nas. Aust saule.",hour:7,seconds:5.2,poster:0,speaker:"Efraima v\u012Bri",quotes:["K\u0101p\u0113c tu mums t\u0101 esi dar\u012Bjis, ka nesauci m\u016Bs, kad devies c\u012Bn\u012Bties ar Midj\u0101nu!?"],cues:[[.3,.37541,"k"],[.37541,.45082,"a"],[.45082,.52623,"p"],[.52623,.60164,"e"],[.60164,.67705,"c"],[.67705,.75246,"t"],[.75246,.82787,"u"],[.82787,.90328,"m"],[.90328,.97869,"u"],[.97869,1.0541,"m"],[1.0541,1.12951,"s"],[1.12951,1.20492,"t"],[1.20492,1.28033,"a"],[1.28033,1.35574,"e"],[1.35574,1.43115,"s"],[1.43115,1.50656,"i"],[1.50656,1.58197,"d"],[1.58197,1.65738,"a"],[1.65738,1.73279,"r"],[1.73279,1.8082,"i"],[1.8082,1.88361,"j"],[1.88361,1.95902,"i"],[1.95902,2.03443,"s"],[2.03443,2.10984,"k"],[2.10984,2.18525,"a"],[2.18525,2.26066,"n"],[2.26066,2.33607,"e"],[2.33607,2.41148,"s"],[2.41148,2.48689,"a"],[2.48689,2.5623,"u"],[2.5623,2.6377,"c"],[2.6377,2.71311,"i"],[2.71311,2.78852,"m"],[2.78852,2.86393,"u"],[2.86393,2.93934,"s"],[2.93934,3.01475,"k"],[3.01475,3.09016,"a"],[3.09016,3.16557,"d"],[3.16557,3.24098,"d"],[3.24098,3.31639,"e"],[3.31639,3.3918,"v"],[3.3918,3.46721,"i"],[3.46721,3.54262,"e"],[3.54262,3.61803,"s"],[3.61803,3.69344,"c"],[3.69344,3.76885,"i"],[3.76885,3.84426,"n"],[3.84426,3.91967,"i"],[3.91967,3.99508,"t"],[3.99508,4.07049,"i"],[4.07049,4.1459,"e"],[4.1459,4.22131,"s"],[4.22131,4.29672,"a"],[4.29672,4.37213,"r"],[4.37213,4.44754,"m"],[4.44754,4.52295,"i"],[4.52295,4.59836,"d"],[4.59836,4.67377,"j"],[4.67377,4.74918,"a"],[4.74918,4.82459,"n"],[4.82459,4.9,"u"]]},{number:2,title:"Divas ra\u017Eas",text:"Bet vi\u0146\u0161 tiem sac\u012Bja: \u201CKo gan es b\u016Btu veicis t\u0101du k\u0101 j\u016Bs? Vai tad Efraima iev\u0101kums nav lab\u0101ks par Ab\u012Bezera ra\u017Eu?",description:"Gideons pieliek roku pie kr\u016Bt\u012Bm un atbild abiem Efraima v\u012Briem.",hour:8,seconds:4.8,poster:1.9,speaker:"Gideons",quotes:["Ko gan es b\u016Btu veicis t\u0101du k\u0101 j\u016Bs? Vai tad Efraima iev\u0101kums nav lab\u0101ks par Ab\u012Bezera ra\u017Eu?"],cues:[[.24,.30211,"k"],[.30211,.36423,"o"],[.36423,.42634,"g"],[.42634,.48845,"a"],[.48845,.55056,"n"],[.55056,.61268,"e"],[.61268,.67479,"s"],[.67479,.7369,"b"],[.7369,.79901,"u"],[.79901,.86113,"t"],[.86113,.92324,"u"],[.92324,.98535,"v"],[.98535,1.04746,"e"],[1.04746,1.10958,"i"],[1.10958,1.17169,"c"],[1.17169,1.2338,"i"],[1.2338,1.29592,"s"],[1.29592,1.35803,"t"],[1.35803,1.42014,"a"],[1.42014,1.48225,"d"],[1.48225,1.54437,"u"],[1.54437,1.60648,"k"],[1.60648,1.66859,"a"],[1.66859,1.7307,"j"],[1.7307,1.79282,"u"],[1.79282,1.85493,"s"],[1.85493,1.91704,"v"],[1.91704,1.97915,"a"],[1.97915,2.04127,"i"],[2.04127,2.10338,"t"],[2.10338,2.16549,"a"],[2.16549,2.22761,"d"],[2.22761,2.28972,"e"],[2.28972,2.35183,"f"],[2.35183,2.41394,"r"],[2.41394,2.47606,"a"],[2.47606,2.53817,"i"],[2.53817,2.60028,"m"],[2.60028,2.66239,"a"],[2.66239,2.72451,"i"],[2.72451,2.78662,"e"],[2.78662,2.84873,"v"],[2.84873,2.91085,"a"],[2.91085,2.97296,"k"],[2.97296,3.03507,"u"],[3.03507,3.09718,"m"],[3.09718,3.1593,"s"],[3.1593,3.22141,"n"],[3.22141,3.28352,"a"],[3.28352,3.34563,"v"],[3.34563,3.40775,"l"],[3.40775,3.46986,"a"],[3.46986,3.53197,"b"],[3.53197,3.59408,"a"],[3.59408,3.6562,"k"],[3.6562,3.71831,"s"],[3.71831,3.78042,"p"],[3.78042,3.84254,"a"],[3.84254,3.90465,"r"],[3.90465,3.96676,"a"],[3.96676,4.02887,"b"],[4.02887,4.09099,"i"],[4.09099,4.1531,"e"],[4.1531,4.21521,"z"],[4.21521,4.27732,"e"],[4.27732,4.33944,"r"],[4.33944,4.40155,"a"],[4.40155,4.46366,"r"],[4.46366,4.52577,"a"],[4.52577,4.58789,"\u017E"],[4.58789,4.65,"u"]]},{number:3,title:"Niknums norimst",text:"J\u016Bsu rok\u0101s Dievs ir nodevis Midj\u0101na vado\u0146us Or\u0113bu un Ze\u0113vu. Ko gan es b\u016Btu sp\u0113jis paveikt t\u0101du k\u0101 j\u016Bs?\u201D Kad vi\u0146\u0161 t\u0101 run\u0101ja, vi\u0146u niknums norima.",description:"Efraima v\u012Brs nolaidis acis. Gideons st\u0101v vi\u0146am blakus ar roku pie kr\u016Bt\u012Bm.",hour:9,seconds:4.6,poster:1.7,speaker:"Gideons",quotes:["J\u016Bsu rok\u0101s Dievs ir nodevis Midj\u0101na vado\u0146us Or\u0113bu un Ze\u0113vu. Ko gan es b\u016Btu sp\u0113jis paveikt t\u0101du k\u0101 j\u016Bs?"],cues:[[.05,.10061,"j"],[.10061,.15122,"u"],[.15122,.20183,"s"],[.20183,.25244,"u"],[.25244,.30305,"r"],[.30305,.35366,"o"],[.35366,.40427,"k"],[.40427,.45488,"a"],[.45488,.50549,"s"],[.50549,.5561,"d"],[.5561,.60671,"i"],[.60671,.65732,"e"],[.65732,.70793,"v"],[.70793,.75854,"s"],[.75854,.80915,"i"],[.80915,.85976,"r"],[.85976,.91037,"n"],[.91037,.96098,"o"],[.96098,1.01159,"d"],[1.01159,1.0622,"e"],[1.0622,1.1128,"v"],[1.1128,1.16341,"i"],[1.16341,1.21402,"s"],[1.21402,1.26463,"m"],[1.26463,1.31524,"i"],[1.31524,1.36585,"d"],[1.36585,1.41646,"j"],[1.41646,1.46707,"a"],[1.46707,1.51768,"n"],[1.51768,1.56829,"a"],[1.56829,1.6189,"v"],[1.6189,1.66951,"a"],[1.66951,1.72012,"d"],[1.72012,1.77073,"o"],[1.77073,1.82134,"\u0146"],[1.82134,1.87195,"u"],[1.87195,1.92256,"s"],[1.92256,1.97317,"o"],[1.97317,2.02378,"r"],[2.02378,2.07439,"e"],[2.07439,2.125,"b"],[2.125,2.17561,"u"],[2.17561,2.22622,"u"],[2.22622,2.27683,"n"],[2.27683,2.32744,"z"],[2.32744,2.37805,"e"],[2.37805,2.42866,"e"],[2.42866,2.47927,"v"],[2.47927,2.52988,"u"],[2.52988,2.58049,"k"],[2.58049,2.6311,"o"],[2.6311,2.68171,"g"],[2.68171,2.73232,"a"],[2.73232,2.78293,"n"],[2.78293,2.83354,"e"],[2.83354,2.88415,"s"],[2.88415,2.93476,"b"],[2.93476,2.98537,"u"],[2.98537,3.03598,"t"],[3.03598,3.08659,"u"],[3.08659,3.1372,"s"],[3.1372,3.1878,"p"],[3.1878,3.23841,"e"],[3.23841,3.28902,"j"],[3.28902,3.33963,"i"],[3.33963,3.39024,"s"],[3.39024,3.44085,"p"],[3.44085,3.49146,"a"],[3.49146,3.54207,"v"],[3.54207,3.59268,"e"],[3.59268,3.64329,"i"],[3.64329,3.6939,"k"],[3.6939,3.74451,"t"],[3.74451,3.79512,"t"],[3.79512,3.84573,"a"],[3.84573,3.89634,"d"],[3.89634,3.94695,"u"],[3.94695,3.99756,"k"],[3.99756,4.04817,"a"],[4.04817,4.09878,"j"],[4.09878,4.14939,"u"],[4.14939,4.2,"s"]]},{number:4,title:"P\u0101ri Jard\u0101nai",text:"Gideons non\u0101ca pie Jard\u0101nas. Vi\u0146\u0161 p\u0101rg\u0101ja tai p\u0101ri, bet tie tr\u012Bs simti v\u012Bru, kas bija kop\u0101 ar vi\u0146u, bija p\u0101rguru\u0161i no vaj\u0101\u0161anas.",description:"Noguru\u0161ie v\u012Bri brien p\u0101ri Jard\u0101nai. Gideons vi\u0146us gaida krast\u0101.",hour:11,seconds:6,poster:2,quotes:[]},{number:5,title:"Mazliet maizes",text:"Vi\u0146\u0161 sac\u012Bja Sukotas v\u012Briem: \u201CJel dodiet kaut cik maizes tiem \u013Caud\u012Bm, kas man seko, jo tie ir p\u0101rguru\u0161i, un es pats vaj\u0101ju Midj\u0101na \u0137\u0113ni\u0146us Zebahu un Calmunnu.\u201D",description:"Gideons ar izstieptu roku l\u016Bdz maizi pie Sukotas m\u0101j\u0101m. Aiz vi\u0146a aps\u0113\u017Eas noguru\u0161i v\u012Bri.",hour:13,seconds:5.6,poster:2.2,speaker:"Gideons",quotes:["Jel dodiet kaut cik maizes tiem \u013Caud\u012Bm, kas man seko, jo tie ir p\u0101rguru\u0161i, un es pats vaj\u0101ju Midj\u0101na \u0137\u0113ni\u0146us Zebahu un Calmunnu."],cues:[[.3,.34608,"j"],[.34608,.39216,"e"],[.39216,.43824,"l"],[.43824,.48431,"d"],[.48431,.53039,"o"],[.53039,.57647,"d"],[.57647,.62255,"i"],[.62255,.66863,"e"],[.66863,.71471,"t"],[.71471,.76078,"k"],[.76078,.80686,"a"],[.80686,.85294,"u"],[.85294,.89902,"t"],[.89902,.9451,"c"],[.9451,.99118,"i"],[.99118,1.03725,"k"],[1.03725,1.08333,"m"],[1.08333,1.12941,"a"],[1.12941,1.17549,"i"],[1.17549,1.22157,"z"],[1.22157,1.26765,"e"],[1.26765,1.31373,"s"],[1.31373,1.3598,"t"],[1.3598,1.40588,"i"],[1.40588,1.45196,"e"],[1.45196,1.49804,"m"],[1.49804,1.54412,"\u013C"],[1.54412,1.5902,"a"],[1.5902,1.63627,"u"],[1.63627,1.68235,"d"],[1.68235,1.72843,"i"],[1.72843,1.77451,"m"],[1.77451,1.82059,"k"],[1.82059,1.86667,"a"],[1.86667,1.91275,"s"],[1.91275,1.95882,"m"],[1.95882,2.0049,"a"],[2.0049,2.05098,"n"],[2.05098,2.09706,"s"],[2.09706,2.14314,"e"],[2.14314,2.18922,"k"],[2.18922,2.23529,"o"],[2.23529,2.28137,"j"],[2.28137,2.32745,"o"],[2.32745,2.37353,"t"],[2.37353,2.41961,"i"],[2.41961,2.46569,"e"],[2.46569,2.51176,"i"],[2.51176,2.55784,"r"],[2.55784,2.60392,"p"],[2.60392,2.65,"a"],[2.65,2.69608,"r"],[2.69608,2.74216,"g"],[2.74216,2.78824,"u"],[2.78824,2.83431,"r"],[2.83431,2.88039,"u"],[2.88039,2.92647,"\u0161"],[2.92647,2.97255,"i"],[2.97255,3.01863,"u"],[3.01863,3.06471,"n"],[3.06471,3.11078,"e"],[3.11078,3.15686,"s"],[3.15686,3.20294,"p"],[3.20294,3.24902,"a"],[3.24902,3.2951,"t"],[3.2951,3.34118,"s"],[3.34118,3.38725,"v"],[3.38725,3.43333,"a"],[3.43333,3.47941,"j"],[3.47941,3.52549,"a"],[3.52549,3.57157,"j"],[3.57157,3.61765,"u"],[3.61765,3.66373,"m"],[3.66373,3.7098,"i"],[3.7098,3.75588,"d"],[3.75588,3.80196,"j"],[3.80196,3.84804,"a"],[3.84804,3.89412,"n"],[3.89412,3.9402,"a"],[3.9402,3.98627,"\u0137"],[3.98627,4.03235,"e"],[4.03235,4.07843,"n"],[4.07843,4.12451,"i"],[4.12451,4.17059,"\u0146"],[4.17059,4.21667,"u"],[4.21667,4.26275,"s"],[4.26275,4.30882,"z"],[4.30882,4.3549,"e"],[4.3549,4.40098,"b"],[4.40098,4.44706,"a"],[4.44706,4.49314,"h"],[4.49314,4.53922,"u"],[4.53922,4.58529,"u"],[4.58529,4.63137,"n"],[4.63137,4.67745,"c"],[4.67745,4.72353,"a"],[4.72353,4.76961,"l"],[4.76961,4.81569,"m"],[4.81569,4.86176,"u"],[4.86176,4.90784,"n"],[4.90784,4.95392,"n"],[4.95392,5,"u"]]},{number:6,title:"Sukotas atbilde",text:"Bet Sukotas vado\u0146i atbild\u0113ja: \u201CVai tad Zebahs un Calmunna jau ir tav\u0101 rok\u0101, ka mums b\u016Btu j\u0101dod maize tavam pulkam?\u201D",description:"Sukotas vadonis paceltu plaukstu atsaka Gideonam. Priek\u0161\u0101 groz\u0101 ir maize.",hour:13,seconds:4.8,poster:1.7,speaker:"Sukotas vado\u0146i",quotes:["Vai tad Zebahs un Calmunna jau ir tav\u0101 rok\u0101, ka mums b\u016Btu j\u0101dod maize tavam pulkam?"],cues:[[.3,.36061,"v"],[.36061,.42121,"a"],[.42121,.48182,"i"],[.48182,.54242,"t"],[.54242,.60303,"a"],[.60303,.66364,"d"],[.66364,.72424,"z"],[.72424,.78485,"e"],[.78485,.84545,"b"],[.84545,.90606,"a"],[.90606,.96667,"h"],[.96667,1.02727,"s"],[1.02727,1.08788,"u"],[1.08788,1.14848,"n"],[1.14848,1.20909,"c"],[1.20909,1.2697,"a"],[1.2697,1.3303,"l"],[1.3303,1.39091,"m"],[1.39091,1.45152,"u"],[1.45152,1.51212,"n"],[1.51212,1.57273,"n"],[1.57273,1.63333,"a"],[1.63333,1.69394,"j"],[1.69394,1.75455,"a"],[1.75455,1.81515,"u"],[1.81515,1.87576,"i"],[1.87576,1.93636,"r"],[1.93636,1.99697,"t"],[1.99697,2.05758,"a"],[2.05758,2.11818,"v"],[2.11818,2.17879,"a"],[2.17879,2.23939,"r"],[2.23939,2.3,"o"],[2.3,2.36061,"k"],[2.36061,2.42121,"a"],[2.42121,2.48182,"k"],[2.48182,2.54242,"a"],[2.54242,2.60303,"m"],[2.60303,2.66364,"u"],[2.66364,2.72424,"m"],[2.72424,2.78485,"s"],[2.78485,2.84545,"b"],[2.84545,2.90606,"u"],[2.90606,2.96667,"t"],[2.96667,3.02727,"u"],[3.02727,3.08788,"j"],[3.08788,3.14848,"a"],[3.14848,3.20909,"d"],[3.20909,3.2697,"o"],[3.2697,3.3303,"d"],[3.3303,3.39091,"m"],[3.39091,3.45152,"a"],[3.45152,3.51212,"i"],[3.51212,3.57273,"z"],[3.57273,3.63333,"e"],[3.63333,3.69394,"t"],[3.69394,3.75455,"a"],[3.75455,3.81515,"v"],[3.81515,3.87576,"a"],[3.87576,3.93636,"m"],[3.93636,3.99697,"p"],[3.99697,4.05758,"u"],[4.05758,4.11818,"l"],[4.11818,4.17879,"k"],[4.17879,4.23939,"a"],[4.23939,4.3,"m"]]},{number:7,title:"\u0112rk\u0161\u0137i un dzelk\u0161\u0146i",text:"Un Gideons teica: \u201CKad Kungs nodos Zebahu un Calmunnu man\u0101 rok\u0101, es kul\u0161u j\u016Bsu miesas ar tuksne\u0161a \u0113rk\u0161\u0137iem un dzelk\u0161\u0146iem!\u201D",description:"Gideona seja ir barga. Priek\u0161\u0101 redzami tuksne\u0161a \u0113rk\u0161\u0137u zari.",hour:14,seconds:5,poster:2,speaker:"Gideons",quotes:["Kad Kungs nodos Zebahu un Calmunnu man\u0101 rok\u0101, es kul\u0161u j\u016Bsu miesas ar tuksne\u0161a \u0113rk\u0161\u0137iem un dzelk\u0161\u0146iem!"],cues:[[.3,.35119,"k"],[.35119,.40238,"a"],[.40238,.45357,"d"],[.45357,.50476,"k"],[.50476,.55595,"u"],[.55595,.60714,"n"],[.60714,.65833,"g"],[.65833,.70952,"s"],[.70952,.76071,"n"],[.76071,.8119,"o"],[.8119,.8631,"d"],[.8631,.91429,"o"],[.91429,.96548,"s"],[.96548,1.01667,"z"],[1.01667,1.06786,"e"],[1.06786,1.11905,"b"],[1.11905,1.17024,"a"],[1.17024,1.22143,"h"],[1.22143,1.27262,"u"],[1.27262,1.32381,"u"],[1.32381,1.375,"n"],[1.375,1.42619,"c"],[1.42619,1.47738,"a"],[1.47738,1.52857,"l"],[1.52857,1.57976,"m"],[1.57976,1.63095,"u"],[1.63095,1.68214,"n"],[1.68214,1.73333,"n"],[1.73333,1.78452,"u"],[1.78452,1.83571,"m"],[1.83571,1.8869,"a"],[1.8869,1.9381,"n"],[1.9381,1.98929,"a"],[1.98929,2.04048,"r"],[2.04048,2.09167,"o"],[2.09167,2.14286,"k"],[2.14286,2.19405,"a"],[2.19405,2.24524,"e"],[2.24524,2.29643,"s"],[2.29643,2.34762,"k"],[2.34762,2.39881,"u"],[2.39881,2.45,"l"],[2.45,2.50119,"\u0161"],[2.50119,2.55238,"u"],[2.55238,2.60357,"j"],[2.60357,2.65476,"u"],[2.65476,2.70595,"s"],[2.70595,2.75714,"u"],[2.75714,2.80833,"m"],[2.80833,2.85952,"i"],[2.85952,2.91071,"e"],[2.91071,2.9619,"s"],[2.9619,3.0131,"a"],[3.0131,3.06429,"s"],[3.06429,3.11548,"a"],[3.11548,3.16667,"r"],[3.16667,3.21786,"t"],[3.21786,3.26905,"u"],[3.26905,3.32024,"k"],[3.32024,3.37143,"s"],[3.37143,3.42262,"n"],[3.42262,3.47381,"e"],[3.47381,3.525,"\u0161"],[3.525,3.57619,"a"],[3.57619,3.62738,"e"],[3.62738,3.67857,"r"],[3.67857,3.72976,"k"],[3.72976,3.78095,"\u0161"],[3.78095,3.83214,"\u0137"],[3.83214,3.88333,"i"],[3.88333,3.93452,"e"],[3.93452,3.98571,"m"],[3.98571,4.0369,"u"],[4.0369,4.0881,"n"],[4.0881,4.13929,"d"],[4.13929,4.19048,"z"],[4.19048,4.24167,"e"],[4.24167,4.29286,"l"],[4.29286,4.34405,"k"],[4.34405,4.39524,"\u0161"],[4.39524,4.44643,"\u0146"],[4.44643,4.49762,"i"],[4.49762,4.54881,"e"],[4.54881,4.6,"m"]]},{number:8,title:"Otr\u0101 pils\u0113ta",text:"No turienes vi\u0146\u0161 dev\u0101s aug\u0161up uz Penu\u0113lu un run\u0101ja ar tiem to pa\u0161u, un Penu\u0113las v\u012Bri vi\u0146am atbild\u0113ja t\u0101pat, k\u0101 bija atbild\u0113ju\u0161i Sukotas v\u012Bri.",description:"Gideona v\u012Bri k\u0101pj aug\u0161up pa nog\u0101zi. Kalna gal\u0101 redzams Penu\u0113las tornis.",hour:16,seconds:5.6,poster:4,quotes:[]},{number:9,title:"Tornis",text:"Tad ar\u012B Penu\u0113las v\u012Briem vi\u0146\u0161 sac\u012Bja: \u201CKad es atgriez\u012B\u0161os ar uzvaru, es nog\u0101z\u012B\u0161u \u0161o torni!\u201D",description:"Gideons ar plaukstu r\u0101da uz augsto Penu\u0113las torni.",hour:17,seconds:5,poster:2,speaker:"Gideons",quotes:["Kad es atgriez\u012B\u0161os ar uzvaru, es nog\u0101z\u012B\u0161u \u0161o torni!"],cues:[[.3,.38333,"k"],[.38333,.46667,"a"],[.46667,.55,"d"],[.55,.63333,"e"],[.63333,.71667,"s"],[.71667,.8,"a"],[.8,.88333,"t"],[.88333,.96667,"g"],[.96667,1.05,"r"],[1.05,1.13333,"i"],[1.13333,1.21667,"e"],[1.21667,1.3,"z"],[1.3,1.38333,"i"],[1.38333,1.46667,"\u0161"],[1.46667,1.55,"o"],[1.55,1.63333,"s"],[1.63333,1.71667,"a"],[1.71667,1.8,"r"],[1.8,1.88333,"u"],[1.88333,1.96667,"z"],[1.96667,2.05,"v"],[2.05,2.13333,"a"],[2.13333,2.21667,"r"],[2.21667,2.3,"u"],[2.3,2.38333,"e"],[2.38333,2.46667,"s"],[2.46667,2.55,"n"],[2.55,2.63333,"o"],[2.63333,2.71667,"g"],[2.71667,2.8,"a"],[2.8,2.88333,"z"],[2.88333,2.96667,"i"],[2.96667,3.05,"\u0161"],[3.05,3.13333,"u"],[3.13333,3.21667,"\u0161"],[3.21667,3.3,"o"],[3.3,3.38333,"t"],[3.38333,3.46667,"o"],[3.46667,3.55,"r"],[3.55,3.63333,"n"],[3.63333,3.71667,"i"]]},{number:10,title:"Karkora",text:"Zebahs un Calmunna bija Karkor\u0101 un kop\u0101 ar tiem vi\u0146u karasp\u0113ks \u2013 ap piecpadsmit t\u016Bksto\u0161i v\u012Bru, visi, kas bija atliku\u0161i no austrumnieku d\u0113lu karasp\u0113ka, jo simts divdesmit t\u016Bksto\u0161i v\u012Bru, zobena nes\u0113ji, bija kritu\u0161i.",description:"Zebahs violet\u0101 un Calmunna sarkan\u0101 t\u0113rp\u0101 st\u0101v telt\u012Bm piepild\u012Btas nometnes priek\u0161\u0101.",hour:18,seconds:5.4,poster:1.8,quotes:[]},{number:11,title:"Tel\u0161u iem\u012Btnieku ce\u013C\u0161",text:"Gideons dev\u0101s aug\u0161up pa tel\u0161u iem\u012Btnieku ce\u013Cu austrumos no Nobahas un Jogbohas. Vi\u0146\u0161 sak\u0101va to karasp\u0113ku, jo karasp\u0113ks jut\u0101s dro\u0161\u012Bb\u0101.",description:"Gideona v\u012Bri skrien p\u0101ri stepei uz tel\u0161u nometni. Nometn\u0113 k\u016Bp ugunskurs, un neviens v\u0113l neb\u0113g.",hour:18,seconds:6.6,poster:4.4,quotes:[]},{number:12,title:"Abi \u0137\u0113ni\u0146i",text:"Zebahs un Calmunna met\u0101s b\u0113gt, un vi\u0146\u0161 tos vaj\u0101ja. Vi\u0146\u0161 sa\u0146\u0113ma g\u016Bst\u0101 abus Midj\u0101na \u0137\u0113ni\u0146us Zebahu un Calmunnu un iedzina \u0161ausmas vis\u0101 karasp\u0113k\u0101.",description:"Zebahs un Calmunna b\u0113g uz kamie\u013Ciem. Vi\u0146iem paka\u013C skrien Gideona v\u012Bri.",hour:19,seconds:7,poster:3.4,quotes:[]},{number:13,title:"Atpaka\u013Cce\u013C\u0161",text:"Gideons, Jo\u0101\u0161a d\u0113ls, atgriez\u0101s no kara, iedams gar Heresas nog\u0101zi.",description:"Zemu st\u0101v saule. Gideons iet pa kalnu ce\u013Cu, un vi\u0146am seko v\u012Bru rinda.",hour:17,seconds:5.4,poster:2,quotes:[]},{number:14,title:"Septi\u0146desmit septi\u0146i",text:"Vi\u0146\u0161 notv\u0113ra k\u0101du puisi no sukotie\u0161iem un izjaut\u0101ja to, un tas vi\u0146am uzrakst\u012Bja Sukotas vado\u0146us un vecajus \u2013 septi\u0146desmit septi\u0146us v\u012Brus.",description:"Puisis no Sukotas raksta uz m\u0101la lauskas. Gideons st\u0101v vi\u0146am blakus.",hour:10,seconds:5,poster:2.2,quotes:[]},{number:15,title:"Neaizmirstie v\u0101rdi",text:"Tad vi\u0146\u0161 n\u0101ca pie sukotie\u0161iem un teica: \u201CRedzi, Zebahs un Calmunna, par kuriem j\u016Bs mani izsm\u0113j\u0101t, sac\u012Bdami: vai tad Zebahs un Calmunna jau ir tav\u0101 rok\u0101, ka mums b\u016Btu j\u0101dod maize taviem p\u0101rguru\u0161ajiem v\u012Briem?\u201D",description:"Gideons ar roku r\u0101da uz abiem sag\u016Bst\u012Btajiem \u0137\u0113ni\u0146iem. Sukotas vadonis klaus\u0101s.",hour:11,seconds:6,poster:2,speaker:"Gideons",quotes:["Redzi, Zebahs un Calmunna, par kuriem j\u016Bs mani izsm\u0113j\u0101t, sac\u012Bdami: vai tad Zebahs un Calmunna jau ir tav\u0101 rok\u0101, ka mums b\u016Btu j\u0101dod maize taviem p\u0101rguru\u0161ajiem v\u012Briem?"],cues:[[.3,.33985,"r"],[.33985,.3797,"e"],[.3797,.41955,"d"],[.41955,.4594,"z"],[.4594,.49925,"i"],[.49925,.5391,"z"],[.5391,.57895,"e"],[.57895,.6188,"b"],[.6188,.65865,"a"],[.65865,.6985,"h"],[.6985,.73835,"s"],[.73835,.7782,"u"],[.7782,.81805,"n"],[.81805,.85789,"c"],[.85789,.89774,"a"],[.89774,.93759,"l"],[.93759,.97744,"m"],[.97744,1.01729,"u"],[1.01729,1.05714,"n"],[1.05714,1.09699,"n"],[1.09699,1.13684,"a"],[1.13684,1.17669,"p"],[1.17669,1.21654,"a"],[1.21654,1.25639,"r"],[1.25639,1.29624,"k"],[1.29624,1.33609,"u"],[1.33609,1.37594,"r"],[1.37594,1.41579,"i"],[1.41579,1.45564,"e"],[1.45564,1.49549,"m"],[1.49549,1.53534,"j"],[1.53534,1.57519,"u"],[1.57519,1.61504,"s"],[1.61504,1.65489,"m"],[1.65489,1.69474,"a"],[1.69474,1.73459,"n"],[1.73459,1.77444,"i"],[1.77444,1.81429,"i"],[1.81429,1.85414,"z"],[1.85414,1.89398,"s"],[1.89398,1.93383,"m"],[1.93383,1.97368,"e"],[1.97368,2.01353,"j"],[2.01353,2.05338,"a"],[2.05338,2.09323,"t"],[2.09323,2.13308,"s"],[2.13308,2.17293,"a"],[2.17293,2.21278,"c"],[2.21278,2.25263,"i"],[2.25263,2.29248,"d"],[2.29248,2.33233,"a"],[2.33233,2.37218,"m"],[2.37218,2.41203,"i"],[2.41203,2.45188,"v"],[2.45188,2.49173,"a"],[2.49173,2.53158,"i"],[2.53158,2.57143,"t"],[2.57143,2.61128,"a"],[2.61128,2.65113,"d"],[2.65113,2.69098,"z"],[2.69098,2.73083,"e"],[2.73083,2.77068,"b"],[2.77068,2.81053,"a"],[2.81053,2.85038,"h"],[2.85038,2.89023,"s"],[2.89023,2.93008,"u"],[2.93008,2.96992,"n"],[2.96992,3.00977,"c"],[3.00977,3.04962,"a"],[3.04962,3.08947,"l"],[3.08947,3.12932,"m"],[3.12932,3.16917,"u"],[3.16917,3.20902,"n"],[3.20902,3.24887,"n"],[3.24887,3.28872,"a"],[3.28872,3.32857,"j"],[3.32857,3.36842,"a"],[3.36842,3.40827,"u"],[3.40827,3.44812,"i"],[3.44812,3.48797,"r"],[3.48797,3.52782,"t"],[3.52782,3.56767,"a"],[3.56767,3.60752,"v"],[3.60752,3.64737,"a"],[3.64737,3.68722,"r"],[3.68722,3.72707,"o"],[3.72707,3.76692,"k"],[3.76692,3.80677,"a"],[3.80677,3.84662,"k"],[3.84662,3.88647,"a"],[3.88647,3.92632,"m"],[3.92632,3.96617,"u"],[3.96617,4.00602,"m"],[4.00602,4.04586,"s"],[4.04586,4.08571,"b"],[4.08571,4.12556,"u"],[4.12556,4.16541,"t"],[4.16541,4.20526,"u"],[4.20526,4.24511,"j"],[4.24511,4.28496,"a"],[4.28496,4.32481,"d"],[4.32481,4.36466,"o"],[4.36466,4.40451,"d"],[4.40451,4.44436,"m"],[4.44436,4.48421,"a"],[4.48421,4.52406,"i"],[4.52406,4.56391,"z"],[4.56391,4.60376,"e"],[4.60376,4.64361,"t"],[4.64361,4.68346,"a"],[4.68346,4.72331,"v"],[4.72331,4.76316,"i"],[4.76316,4.80301,"e"],[4.80301,4.84286,"m"],[4.84286,4.88271,"p"],[4.88271,4.92256,"a"],[4.92256,4.96241,"r"],[4.96241,5.00226,"g"],[5.00226,5.04211,"u"],[5.04211,5.08195,"r"],[5.08195,5.1218,"u"],[5.1218,5.16165,"\u0161"],[5.16165,5.2015,"a"],[5.2015,5.24135,"j"],[5.24135,5.2812,"i"],[5.2812,5.32105,"e"],[5.32105,5.3609,"m"],[5.3609,5.40075,"v"],[5.40075,5.4406,"i"],[5.4406,5.48045,"r"],[5.48045,5.5203,"i"],[5.5203,5.56015,"e"],[5.56015,5.6,"m"]]},{number:16,title:"Bargs sods",text:"Un vi\u0146\u0161 sa\u0146\u0113ma pils\u0113tas vecajus un \u0146\u0113ma tuksne\u0161a \u0113rk\u0161\u0137us un dzelk\u0161\u0146us un lika tos mat\u012Bt Sukotas v\u012Briem.",description:"Divi Sukotas v\u012Bri st\u0101v nolaist\u0101m ac\u012Bm. Vi\u0146u priek\u0161\u0101 ir \u0113rk\u0161\u0137u zari.",hour:11,seconds:4.4,poster:1.6,quotes:[]},{number:17,title:"Penu\u0113la",text:"Vi\u0146\u0161 nog\u0101za Penu\u0113las torni un nok\u0101va pils\u0113tas v\u012Brus.",description:"No Penu\u0113las tor\u0146a paliku\u0161as drupas, un virs akme\u0146iem nos\u0113\u017Eas putek\u013Ci. Gideons viens pats raug\u0101s uz t\u0101m.",hour:14,seconds:5.4,poster:2.4,quotes:[]},{number:18,title:"Jaut\u0101jums par T\u0101boru",text:"Tad vi\u0146\u0161 vaic\u0101ja Zebaham un Calmunnam: \u201CK\u0101di bija tie v\u012Bri, kurus j\u016Bs nok\u0101v\u0101t T\u0101bor\u0101?\u201D Tie sac\u012Bja: \u201CTie visi bija t\u0101di k\u0101 tu, tie izskat\u012Bj\u0101s k\u0101 \u0137\u0113ni\u0146a d\u0113li!\u201D",description:"Gideons izvaic\u0101 abus \u0137\u0113ni\u0146us. Zebahs vi\u0146am atbild, bet Calmunna klaus\u0101s.",hour:15,seconds:5.4,poster:1.6,quotes:["K\u0101di bija tie v\u012Bri, kurus j\u016Bs nok\u0101v\u0101t T\u0101bor\u0101?","Tie visi bija t\u0101di k\u0101 tu, tie izskat\u012Bj\u0101s k\u0101 \u0137\u0113ni\u0146a d\u0113li!"],cues:[[.22,.28056,"k"],[.28056,.34111,"a"],[.34111,.40167,"d"],[.40167,.46222,"i"],[.46222,.52278,"b"],[.52278,.58333,"i"],[.58333,.64389,"j"],[.64389,.70444,"a"],[.70444,.765,"t"],[.765,.82556,"i"],[.82556,.88611,"e"],[.88611,.94667,"v"],[.94667,1.00722,"i"],[1.00722,1.06778,"r"],[1.06778,1.12833,"i"],[1.12833,1.18889,"k"],[1.18889,1.24944,"u"],[1.24944,1.31,"r"],[1.31,1.37056,"u"],[1.37056,1.43111,"s"],[1.43111,1.49167,"j"],[1.49167,1.55222,"u"],[1.55222,1.61278,"s"],[1.61278,1.67333,"n"],[1.67333,1.73389,"o"],[1.73389,1.79444,"k"],[1.79444,1.855,"a"],[1.855,1.91556,"v"],[1.91556,1.97611,"a"],[1.97611,2.03667,"t"],[2.03667,2.09722,"t"],[2.09722,2.15778,"a"],[2.15778,2.21833,"b"],[2.21833,2.27889,"o"],[2.27889,2.33944,"r"],[2.33944,2.4,"a"],[2.68,2.73841,"t"],[2.73841,2.79682,"i"],[2.79682,2.85523,"e"],[2.85523,2.91364,"v"],[2.91364,2.97205,"i"],[2.97205,3.03045,"s"],[3.03045,3.08886,"i"],[3.08886,3.14727,"b"],[3.14727,3.20568,"i"],[3.20568,3.26409,"j"],[3.26409,3.3225,"a"],[3.3225,3.38091,"t"],[3.38091,3.43932,"a"],[3.43932,3.49773,"d"],[3.49773,3.55614,"i"],[3.55614,3.61455,"k"],[3.61455,3.67295,"a"],[3.67295,3.73136,"t"],[3.73136,3.78977,"u"],[3.78977,3.84818,"t"],[3.84818,3.90659,"i"],[3.90659,3.965,"e"],[3.965,4.02341,"i"],[4.02341,4.08182,"z"],[4.08182,4.14023,"s"],[4.14023,4.19864,"k"],[4.19864,4.25705,"a"],[4.25705,4.31545,"t"],[4.31545,4.37386,"i"],[4.37386,4.43227,"j"],[4.43227,4.49068,"a"],[4.49068,4.54909,"s"],[4.54909,4.6075,"k"],[4.6075,4.66591,"a"],[4.66591,4.72432,"\u0137"],[4.72432,4.78273,"e"],[4.78273,4.84114,"n"],[4.84114,4.89955,"i"],[4.89955,4.95795,"\u0146"],[4.95795,5.01636,"a"],[5.01636,5.07477,"d"],[5.07477,5.13318,"e"],[5.13318,5.19159,"l"],[5.19159,5.25,"i"]]},{number:19,title:"Br\u0101\u013Ci",text:"Un vi\u0146\u0161 teica: \u201CTie bija mani br\u0101\u013Ci, manas m\u0101tes d\u0113li! Dz\u012Bvs Kungs! \u2013 b\u016Btu j\u016Bs vi\u0146us atst\u0101ju\u0161i dz\u012Bvus, es j\u016Bs nenokautu!\u201D",description:"Gideons noliec galvu un pieliek roku pie kr\u016Bt\u012Bm.",hour:15,seconds:5,poster:2,speaker:"Gideons",quotes:["Tie bija mani br\u0101\u013Ci, manas m\u0101tes d\u0113li! Dz\u012Bvs Kungs! \u2013 b\u016Btu j\u016Bs vi\u0146us atst\u0101ju\u0161i dz\u012Bvus, es j\u016Bs nenokautu!"],cues:[[1.05,1.09802,"t"],[1.09802,1.14605,"i"],[1.14605,1.19407,"e"],[1.19407,1.2421,"b"],[1.2421,1.29012,"i"],[1.29012,1.33815,"j"],[1.33815,1.38617,"a"],[1.38617,1.4342,"m"],[1.4342,1.48222,"a"],[1.48222,1.53025,"n"],[1.53025,1.57827,"i"],[1.57827,1.6263,"b"],[1.6263,1.67432,"r"],[1.67432,1.72235,"a"],[1.72235,1.77037,"\u013C"],[1.77037,1.8184,"i"],[1.8184,1.86642,"m"],[1.86642,1.91444,"a"],[1.91444,1.96247,"n"],[1.96247,2.01049,"a"],[2.01049,2.05852,"s"],[2.05852,2.10654,"m"],[2.10654,2.15457,"a"],[2.15457,2.20259,"t"],[2.20259,2.25062,"e"],[2.25062,2.29864,"s"],[2.29864,2.34667,"d"],[2.34667,2.39469,"e"],[2.39469,2.44272,"l"],[2.44272,2.49074,"i"],[2.49074,2.53877,"d"],[2.53877,2.58679,"z"],[2.58679,2.63481,"i"],[2.63481,2.68284,"v"],[2.68284,2.73086,"s"],[2.73086,2.77889,"k"],[2.77889,2.82691,"u"],[2.82691,2.87494,"n"],[2.87494,2.92296,"g"],[2.92296,2.97099,"s"],[2.97099,3.01901,"b"],[3.01901,3.06704,"u"],[3.06704,3.11506,"t"],[3.11506,3.16309,"u"],[3.16309,3.21111,"j"],[3.21111,3.25914,"u"],[3.25914,3.30716,"s"],[3.30716,3.35519,"v"],[3.35519,3.40321,"i"],[3.40321,3.45123,"\u0146"],[3.45123,3.49926,"u"],[3.49926,3.54728,"s"],[3.54728,3.59531,"a"],[3.59531,3.64333,"t"],[3.64333,3.69136,"s"],[3.69136,3.73938,"t"],[3.73938,3.78741,"a"],[3.78741,3.83543,"j"],[3.83543,3.88346,"u"],[3.88346,3.93148,"\u0161"],[3.93148,3.97951,"i"],[3.97951,4.02753,"d"],[4.02753,4.07556,"z"],[4.07556,4.12358,"i"],[4.12358,4.1716,"v"],[4.1716,4.21963,"u"],[4.21963,4.26765,"s"],[4.26765,4.31568,"e"],[4.31568,4.3637,"s"],[4.3637,4.41173,"j"],[4.41173,4.45975,"u"],[4.45975,4.50778,"s"],[4.50778,4.5558,"n"],[4.5558,4.60383,"e"],[4.60383,4.65185,"n"],[4.65185,4.69988,"o"],[4.69988,4.7479,"k"],[4.7479,4.79593,"a"],[4.79593,4.84395,"u"],[4.84395,4.89198,"t"],[4.89198,4.94,"u"]]},{number:20,title:"Jeters",text:"Vi\u0146\u0161 teica savam pirmdzimtajam Jeteram: \u201CCelies, nokauj tos!\u201D Bet jauneklis neizvilka zobenu, jo bija nobijies, vi\u0146\u0161 bija v\u0113l z\u0113ns.",description:"Z\u0113ns Jeters st\u0101v ar zobenu makst\u012B. Aiz vi\u0146a ir t\u0113vs Gideons.",hour:16,seconds:5.4,poster:2.4,speaker:"Gideons",quotes:["Celies, nokauj tos!"],cues:[[.36,.44333,"c"],[.44333,.52667,"e"],[.52667,.61,"l"],[.61,.69333,"i"],[.69333,.77667,"e"],[.77667,.86,"s"],[.86,.94333,"n"],[.94333,1.02667,"o"],[1.02667,1.11,"k"],[1.11,1.19333,"a"],[1.19333,1.27667,"u"],[1.27667,1.36,"j"],[1.36,1.44333,"t"],[1.44333,1.52667,"o"],[1.52667,1.61,"s"]]},{number:21,title:"M\u0113nesti\u0146i",text:"Tad Zebahs un Calmunna teica: \u201CCelies pats un uzbr\u016Bc mums, jo, k\u0101ds ir v\u012Brs, t\u0101ds vi\u0146a sp\u0113ks.\u201D Un Gideons c\u0113l\u0101s un nok\u0101va Zebahu un Calmunnu, un vi\u0146\u0161 pa\u0146\u0113ma m\u0113nesti\u0146us, kas bija ap vi\u0146u kamie\u013Cu kakliem.",description:"Ap kamie\u013Ca kaklu kar\u0101jas zeltaini m\u0113nesti\u0146i. Gideons nolaidis acis.",hour:17,seconds:5.2,poster:2,speaker:"Zebahs un Calmunna",quotes:["Celies pats un uzbr\u016Bc mums, jo, k\u0101ds ir v\u012Brs, t\u0101ds vi\u0146a sp\u0113ks."]},{number:22,title:"L\u016Bgums Gideonam",text:"Isra\u0113la v\u012Bri sac\u012Bja Gideonam: \u201CValdi p\u0101r mums! Tu un tavs d\u0113ls, un tavs d\u0113la d\u0113ls, jo tu esi m\u016Bs izpest\u012Bjis no Midj\u0101na.\u201D",description:"Isra\u0113la v\u012Brs izstiept\u0101m rok\u0101m uzrun\u0101 Gideonu. Apk\u0101rt st\u0101v citi v\u012Bri.",hour:9,seconds:5.4,poster:2.1,speaker:"Isra\u0113la v\u012Bri",quotes:["Valdi p\u0101r mums! Tu un tavs d\u0113ls, un tavs d\u0113la d\u0113ls, jo tu esi m\u016Bs izpest\u012Bjis no Midj\u0101na."],cues:[[.4,.46716,"v"],[.46716,.53433,"a"],[.53433,.60149,"l"],[.60149,.66866,"d"],[.66866,.73582,"i"],[.73582,.80299,"p"],[.80299,.87015,"a"],[.87015,.93731,"r"],[.93731,1.00448,"m"],[1.00448,1.07164,"u"],[1.07164,1.13881,"m"],[1.13881,1.20597,"s"],[1.20597,1.27313,"t"],[1.27313,1.3403,"u"],[1.3403,1.40746,"u"],[1.40746,1.47463,"n"],[1.47463,1.54179,"t"],[1.54179,1.60896,"a"],[1.60896,1.67612,"v"],[1.67612,1.74328,"s"],[1.74328,1.81045,"d"],[1.81045,1.87761,"e"],[1.87761,1.94478,"l"],[1.94478,2.01194,"s"],[2.01194,2.0791,"u"],[2.0791,2.14627,"n"],[2.14627,2.21343,"t"],[2.21343,2.2806,"a"],[2.2806,2.34776,"v"],[2.34776,2.41493,"s"],[2.41493,2.48209,"d"],[2.48209,2.54925,"e"],[2.54925,2.61642,"l"],[2.61642,2.68358,"a"],[2.68358,2.75075,"d"],[2.75075,2.81791,"e"],[2.81791,2.88507,"l"],[2.88507,2.95224,"s"],[2.95224,3.0194,"j"],[3.0194,3.08657,"o"],[3.08657,3.15373,"t"],[3.15373,3.2209,"u"],[3.2209,3.28806,"e"],[3.28806,3.35522,"s"],[3.35522,3.42239,"i"],[3.42239,3.48955,"m"],[3.48955,3.55672,"u"],[3.55672,3.62388,"s"],[3.62388,3.69104,"i"],[3.69104,3.75821,"z"],[3.75821,3.82537,"p"],[3.82537,3.89254,"e"],[3.89254,3.9597,"s"],[3.9597,4.02687,"t"],[4.02687,4.09403,"i"],[4.09403,4.16119,"j"],[4.16119,4.22836,"i"],[4.22836,4.29552,"s"],[4.29552,4.36269,"n"],[4.36269,4.42985,"o"],[4.42985,4.49701,"m"],[4.49701,4.56418,"i"],[4.56418,4.63134,"d"],[4.63134,4.69851,"j"],[4.69851,4.76567,"a"],[4.76567,4.83284,"n"],[4.83284,4.9,"a"]]},{number:23,title:"Gideona atbilde",text:"Un Gideons vi\u0146iem atbild\u0113ja: \u201CEs pats p\u0101r jums nevald\u012B\u0161u, un ar\u012B mans d\u0113ls p\u0101r jums nevald\u012Bs \u2013 p\u0101r jums vald\u012Bs Kungs!\u201D",description:"Gideons pieliek roku pie kr\u016Bt\u012Bm un skat\u0101s debes\u012Bs. Isra\u0113la v\u012Bri klaus\u0101s.",hour:10,seconds:5.2,poster:1.8,speaker:"Gideons",quotes:["Es pats p\u0101r jums nevald\u012B\u0161u, un ar\u012B mans d\u0113ls p\u0101r jums nevald\u012Bs \u2013 p\u0101r jums vald\u012Bs Kungs!"],cues:[[.19,.26074,"e"],[.26074,.33147,"s"],[.33147,.40221,"p"],[.40221,.47294,"a"],[.47294,.54368,"t"],[.54368,.61441,"s"],[.61441,.68515,"p"],[.68515,.75588,"a"],[.75588,.82662,"r"],[.82662,.89735,"j"],[.89735,.96809,"u"],[.96809,1.03882,"m"],[1.03882,1.10956,"s"],[1.10956,1.18029,"n"],[1.18029,1.25103,"e"],[1.25103,1.32176,"v"],[1.32176,1.3925,"a"],[1.3925,1.46324,"l"],[1.46324,1.53397,"d"],[1.53397,1.60471,"i"],[1.60471,1.67544,"\u0161"],[1.67544,1.74618,"u"],[1.74618,1.81691,"u"],[1.81691,1.88765,"n"],[1.88765,1.95838,"a"],[1.95838,2.02912,"r"],[2.02912,2.09985,"i"],[2.09985,2.17059,"m"],[2.17059,2.24132,"a"],[2.24132,2.31206,"n"],[2.31206,2.38279,"s"],[2.38279,2.45353,"d"],[2.45353,2.52426,"e"],[2.52426,2.595,"l"],[2.595,2.66574,"s"],[2.66574,2.73647,"p"],[2.73647,2.80721,"a"],[2.80721,2.87794,"r"],[2.87794,2.94868,"j"],[2.94868,3.01941,"u"],[3.01941,3.09015,"m"],[3.09015,3.16088,"s"],[3.16088,3.23162,"n"],[3.23162,3.30235,"e"],[3.30235,3.37309,"v"],[3.37309,3.44382,"a"],[3.44382,3.51456,"l"],[3.51456,3.58529,"d"],[3.58529,3.65603,"i"],[3.65603,3.72676,"s"],[3.72676,3.7975,"p"],[3.7975,3.86824,"a"],[3.86824,3.93897,"r"],[3.93897,4.00971,"j"],[4.00971,4.08044,"u"],[4.08044,4.15118,"m"],[4.15118,4.22191,"s"],[4.22191,4.29265,"v"],[4.29265,4.36338,"a"],[4.36338,4.43412,"l"],[4.43412,4.50485,"d"],[4.50485,4.57559,"i"],[4.57559,4.64632,"s"],[4.64632,4.71706,"k"],[4.71706,4.78779,"u"],[4.78779,4.85853,"n"],[4.85853,4.92926,"g"],[4.92926,5,"s"]]},{number:24,title:"Viens auskars",text:"Gideons vi\u0146iem teica: \u201CEs jums ko pras\u012B\u0161u \u2013 ikviens lai man dod auskaru no sava laup\u012Bjuma!\u201D Jo tie n\u0113s\u0101ja zelta auskarus, t\u0101p\u0113c ka bija isma\u0113lie\u0161i.",description:"Gideons pastiepj plaukstu. Isra\u0113la v\u012Brs skat\u0101s uz auskaru sav\u0101 rok\u0101.",hour:11,seconds:5,poster:1.6,speaker:"Gideons",quotes:["Es jums ko pras\u012B\u0161u \u2013 ikviens lai man dod auskaru no sava laup\u012Bjuma!"],cues:[[.32,.40245,"e"],[.40245,.48491,"s"],[.48491,.56736,"j"],[.56736,.64981,"u"],[.64981,.73226,"m"],[.73226,.81472,"s"],[.81472,.89717,"k"],[.89717,.97962,"o"],[.97962,1.06208,"p"],[1.06208,1.14453,"r"],[1.14453,1.22698,"a"],[1.22698,1.30943,"s"],[1.30943,1.39189,"i"],[1.39189,1.47434,"\u0161"],[1.47434,1.55679,"u"],[1.55679,1.63925,"i"],[1.63925,1.7217,"k"],[1.7217,1.80415,"v"],[1.80415,1.8866,"i"],[1.8866,1.96906,"e"],[1.96906,2.05151,"n"],[2.05151,2.13396,"s"],[2.13396,2.21642,"l"],[2.21642,2.29887,"a"],[2.29887,2.38132,"i"],[2.38132,2.46377,"m"],[2.46377,2.54623,"a"],[2.54623,2.62868,"n"],[2.62868,2.71113,"d"],[2.71113,2.79358,"o"],[2.79358,2.87604,"d"],[2.87604,2.95849,"a"],[2.95849,3.04094,"u"],[3.04094,3.1234,"s"],[3.1234,3.20585,"k"],[3.20585,3.2883,"a"],[3.2883,3.37075,"r"],[3.37075,3.45321,"u"],[3.45321,3.53566,"n"],[3.53566,3.61811,"o"],[3.61811,3.70057,"s"],[3.70057,3.78302,"a"],[3.78302,3.86547,"v"],[3.86547,3.94792,"a"],[3.94792,4.03038,"l"],[4.03038,4.11283,"a"],[4.11283,4.19528,"u"],[4.19528,4.27774,"p"],[4.27774,4.36019,"i"],[4.36019,4.44264,"j"],[4.44264,4.52509,"u"],[4.52509,4.60755,"m"],[4.60755,4.69,"a"]]},{number:25,title:"Uz apmet\u0146a",text:"Un vi\u0146i sac\u012Bja: \u201CDosim labpr\u0101t!\u201D Vi\u0146i izkl\u0101ja apmetni, un ikviens nometa uz t\u0101 auskaru no sava laup\u012Bjuma.",description:"V\u012Bri cits p\u0113c cita nomet zelta auskarus uz apmet\u0146a.",hour:12,seconds:6,poster:4.7,speaker:"Isra\u0113la v\u012Bri",quotes:["Dosim labpr\u0101t!"],cues:[[.21,.29333,"d"],[.29333,.37667,"o"],[.37667,.46,"s"],[.46,.54333,"i"],[.54333,.62667,"m"],[.62667,.71,"l"],[.71,.79333,"a"],[.79333,.87667,"b"],[.87667,.96,"p"],[.96,1.04333,"r"],[1.04333,1.12667,"a"],[1.12667,1.21,"t"]]},{number:26,title:"Cik daudz zelta?",text:"Vi\u0146\u0161 sav\u0101ca zelta auskarus t\u016Bksto\u0161 septi\u0146i simti m\u0113ru svar\u0101, neskaitot m\u0113nesti\u0146us, piekari\u0146us un purpura dr\u0101nas, ko valk\u0101ja Midj\u0101na \u0137\u0113ni\u0146i, un neskaitot karu\u013Cus, kas bija ap vi\u0146u kamie\u013Cu kakliem.",description:"Uz apmet\u0146a mirdz zelta auskari. Vien\u0101 svaru kaus\u0101 ir zelts, otr\u0101 akmens atsvari.",hour:13,seconds:4.8,poster:2.6,quotes:[]},{number:27,title:"Efods",text:"Gideons no t\u0101 darin\u0101ja efodu un novietoja to sav\u0101 pils\u0113t\u0101 Ofr\u0101 \u2013 tur viss Isra\u0113ls ar to dzina mauc\u012Bbu. Tas k\u013Cuva par slazdu Gideonam un vi\u0146a namam.",description:"Ofr\u0101 uz koka stat\u012Bva uzlikts ar zeltu rot\u0101ts efods. \u013Baudis t\u0101 priek\u0161\u0101 klan\u0101s.",hour:15,seconds:5.6,poster:2.4,quotes:[]},{number:28,title:"Miers",text:"T\u0101 Midj\u0101ns tika pazemots Isra\u0113la d\u0113lu priek\u0161\u0101, un vi\u0146i vairs nec\u0113la savas galvas. Tad zemei Gideona dien\u0101s bija miers \u2013 \u010Detrdesmit gadus.",description:"Saull\u0113kt\u0101 sieviete za\u013C\u0101 apmetn\u012B st\u0101v pie nobriedu\u0161iem kvie\u0161iem. Aiz vi\u0146as gan\u0101s aitas.",hour:8,seconds:5.6,poster:2,quotes:[]},{number:29,title:"M\u0101j\u0101s",text:"Jerubaals, Jo\u0101\u0161a d\u0113ls, aizg\u0101ja un apmet\u0101s sav\u0101 nam\u0101.",description:"Gideons iet m\u0101jup uz savu namu Ofr\u0101. Blakus aug liels ozols.",hour:17,seconds:5.4,poster:1.8,quotes:[]},{number:30,title:"Liela \u0123imene",text:"Gideonam bija septi\u0146desmit d\u0113lu, kas n\u0101ku\u0161i no vi\u0146a gurniem, jo vi\u0146am bija daudz sievu.",description:"Pie Gideona nama st\u0101v pieci vi\u0146a d\u0113li da\u017E\u0101dos t\u0113rpos.",hour:16,seconds:5,poster:1.9,quotes:[]},{number:31,title:"D\u0113ls \u0160ehem\u0101",text:"Un vi\u0146a blakussieva, kas bija \u0160ehem\u0101, ar\u012B vi\u0146a tam dzemd\u0113ja d\u0113lu. Vi\u0146\u0161 deva tam v\u0101rdu Ab\u012Bmelehs.",description:"Sieviete \u0160ehem\u0101 \u0161\u016Bpo rok\u0101s jaundzimu\u0161o Ab\u012Bmelehu.",hour:12,seconds:5.2,poster:2,quotes:[]},{number:32,title:"T\u0113va kap\u0101",text:"Gideons, Jo\u0101\u0161a d\u0113ls, nomira, b\u016Bdams krietni gados, un tika apbed\u012Bts sava t\u0113va Jo\u0101\u0161a kap\u0101 ab\u012Bezerie\u0161u Ofr\u0101.",description:"Vakar\u0101 \u013Caudis st\u0101v pie klint\u012B izcirsta kapa.",hour:18,seconds:5,poster:2,quotes:[]},{number:33,title:"Der\u012Bbbaals",text:"Tikl\u012Bdz Gideons bija miris, Isra\u0113la d\u0113li nov\u0113rs\u0101s, dzina mauc\u012Bbu ar ba\u0101liem un nolika sev Der\u012Bbbaalu par dievu.",description:"Nakt\u012B \u013Caudis sapulc\u0113ju\u0161ies pie augsta akmens staba.",hour:22,seconds:5.4,poster:2.2,quotes:[]},{number:34,title:"Aizmirstais",text:"Isra\u0113la d\u0113li nepiemin\u0113ja Kungu, savu Dievu, savu atbr\u012Bvot\u0101ju no visiem apk\u0101rt\u0113jiem ienaidniekiem,",description:"Akmens alt\u0101ris vakara gaism\u0101. Ap to saaugusi gara z\u0101le.",hour:18,seconds:4.6,poster:1.8,quotes:[]},{number:35,title:"Tas, kas palika",text:"nedz ar\u012B izr\u0101d\u012Bja jel k\u0101du laipn\u012Bbu Jerubaala, Gideona, namam par visu labo, ko vi\u0146\u0161 bija dar\u012Bjis Isra\u0113lam.",description:"Gideona nama log\u0101 v\u0113l deg gaisma. Tuk\u0161aj\u0101 pagalm\u0101 gu\u013C rags.",hour:19,seconds:5.4,poster:2.2,quotes:[]}];function D0(n){return{age:0,turned:!1,color:getComputedStyle(n).getPropertyValue("--curtain").trim()}}function I0(n,t){return n.age=Math.min(n.age+t,n.turned?.45+.6:.45),n.turned||n.age<.45?!1:(n.turned=!0,!0)}var R0=({age:n})=>n>=.45+.6,Q0=({age:n})=>n<=.45?n/.45:1-(n-.45)/.6;function z0(n,t,e,i){let s=n.querySelector(".sight");s||(s=document.createElement("p"),s.className="sight",s.setAttribute("role","status"),n.append(s));let r=document.createElement("span");r.setAttribute("aria-hidden","true"),r.append(...Array.from({length:i},(o,a)=>{let c=document.createElement("i");return c.className=a===e?"here":"",c})),s.replaceChildren(t,r),s.classList.add("shown"),clearTimeout(s.timer),s.timer=setTimeout(()=>s.classList.remove("shown"),1600)}function Xa({clientX:n,clientY:t},e){let i=getComputedStyle(e),s=e.getBoundingClientRect(),{a:r,b:o,c:a,d:c}=new DOMMatrix(getComputedStyle(e.closest(".frame")).transform),l=parseFloat(i.scale)||1,{x:f,y:h}=new DOMMatrix([r*l,o*l,a*l,c*l,0,0]).inverse().transformPoint({x:n-s.left-s.width/2,y:t-s.top-s.height/2}),u=Math.max(e.offsetWidth/e.width,e.offsetHeight/e.height),[d,m]=i.objectPosition.split(" ").map(p=>parseFloat(p)/100),g=(p,A,x,v)=>(p+A/2-(A-x*u)*v)/(x*u);return{x:2*g(f,e.offsetWidth,e.width,d)-1,y:1-2*g(h,e.offsetHeight,e.height,m)}}function Hf(n){let[t,e]=[...n.values()];return{x:(t.clientX+e.clientX)/2,y:(t.clientY+e.clientY)/2,spread:Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)}}function s3(n,t){let e=t.spread/n.spread;if(e>1.28)return"closer";if(e<.78)return"back";let i=t.x-n.x;if(!(Math.abs(i)<34||Math.abs(i)<Math.abs(t.y-n.y)))return i<0?"next":"previous"}function L0(n,{canvas:t,turn:e,center:i,tap:s,tour:r}){let o=new Map,a,c,l,f;function h({pointerId:g}){o.delete(g),a=null,l=!1,f=null}function u(){let g=f&&!f.used&&o.size===2&&Hf(o);if(!g||performance.now()-f.startedAt>380)return;Math.hypot(g.x-f.x,g.y-f.y)+Math.abs(g.spread-f.spread)<16&&r("next")}function d(){if(f.used)return;let g=s3(f,Hf(o));g&&(f.used=!0,r(g,t()?.width?Xa({clientX:f.x,clientY:f.y},t()):null))}n.addEventListener("pointerdown",g=>{o.set(g.pointerId,g),a=o.size===1&&g.button===0?g:null,c=g,l=!1,f=o.size===2?{...Hf(o),startedAt:performance.now(),used:!1}:null}),n.addEventListener("pointermove",g=>{if(!o.has(g.pointerId))return;if(o.set(g.pointerId,g),f)return d();if(!a)return;let p=g.clientX-a.clientX,A=g.clientY-a.clientY;if(!l){if(Math.hypot(p,A)<8)return;if(Math.abs(p)<=Math.abs(A)){a=null;return}l=!0,c=g,n.setPointerCapture(g.pointerId)}e((c.clientX-g.clientX)*.009,(g.clientY-c.clientY)*.005),c=g}),n.addEventListener("pointerup",g=>{if(f)u();else if(a&&!l&&t()?.width){let p=Xa(g,t());s(p.x,p.y)}h(g)}),n.addEventListener("pointercancel",h),n.addEventListener("pointerleave",g=>{l||h(g)});let m=g=>{(l||g.touches.length>1)&&g.cancelable&&g.preventDefault()};n.addEventListener("touchstart",m,{passive:!1}),n.addEventListener("touchmove",m,{passive:!1}),n.addEventListener("gesturestart",g=>g.preventDefault()),n.addEventListener("keydown",g=>{let p={ArrowLeft:()=>g.shiftKey?r("previous"):e(.15,0),ArrowRight:()=>g.shiftKey?r("next"):e(-.15,0),Home:i,Enter:()=>s(0,0)};Object.hasOwn(p,g.key)&&(g.preventDefault(),p[g.key]())})}var Kf={};Ee(Kf,{advanceStory:()=>Gf,centerView:()=>Xf,createView:()=>_s,duration:()=>go,glideProgress:()=>jf,isResponding:()=>Jf,lookAt:()=>Wf,momentOf:()=>Wn,reactionTurn:()=>qf,respond:()=>Yf,startStory:()=>ja,storyProgress:()=>k0,turnView:()=>Vf});var U0=1.46,r3=1.1,o3=1.1,a3=.6,c3=.25,l3=.8,Wa=(n,t,e)=>Math.max(t,Math.min(e,n));function _s(n,t){return{shot:n,time:t,run:t,clock:t,answer:0,started:!1,ended:!1,rest:0,yaw:0,tilt:0,sight:null,glide:null,frame:null,isCut:!1,isWhole:null,reaction:null}}var go=n=>n.shot.seconds,k0=n=>n.time/go(n),Wn=n=>({time:n.time,clock:n.clock,run:n.run,progress:k0(n),lift:X(n.time,.12,1.31),sway:Math.sin(n.clock*1.72)});function ja(n){Object.assign(n,{time:0,run:0,started:!0,ended:!1,rest:0,sight:null,glide:null}),Xf(n)}function Gf(n,t){let e=n.shot.cues?1:l3;if(n.run+=t*e,n.ended){n.rest=Math.min(1,n.rest+t/o3);return}let i=Wa((go(n)-n.time)/a3,c3,1);n.time=Math.min(go(n),n.time+t*e*i),n.ended=n.time===go(n)}function Vf(n,t,e){n.yaw+=t,n.tilt=Wa(n.tilt+e,-.47,1.19)}function Xf(n){n.yaw=0,n.tilt=0}function Wf(n,t){n.sight===t&&!n.yaw&&!n.tilt||(n.sight=t,n.glide={from:n.frame,start:n.answer},Xf(n))}function jf({glide:n,answer:t}){return n?Wa((t-n.start)/r3,0,1):1}function Yf(n,{role:t}){t&&(n.reaction={role:t,start:n.answer})}function qf({reaction:n,answer:t},e){return n?.role!==e?0:.44*Math.sin(Math.PI*Wa((t-n.start)/U0,0,1))**2}var Jf=({reaction:n,glide:t,answer:e})=>!!(t||n&&e<=n.start+U0);var f3=30,h3=9,u3={seen:2.2,visited:4.4},O0=8,d3=1.6,A3={key:null,name:"Visa aina"},F0=.5,p3=Array.from({length:21},(n,t)=>t/20),$f=matchMedia("(max-width: 660px)"),th=()=>$f.matches?{width:624,height:736}:{width:1280,height:720},Zf=()=>th().width/th().height;function N0(n){let t=th(),e=parseFloat(getComputedStyle(n).scale)||1,i=Math.max(n.offsetWidth/t.width,n.offsetHeight/t.height),s=Math.min(1,i*e*Math.min(devicePixelRatio,d3));return{width:Math.round(t.width*s),height:Math.round(t.height*s)}}function m3(n){return{look:n,art:n.querySelector(".art"),number:+n.dataset.verse,isClose:!1,visible:!1,seen:!1,share:0,hasFailed:!1,canvas:null}}function g3(n){let{number:t}=n,e=document.createElement("canvas");n.art.append(e),Object.assign(n,{canvas:e,context:e.getContext("2d"),view:_s(vi[t-1],vi[t-1].poster),size:N0(e),ready:!1,dirty:!0,paintedAt:0,dissolve:0,curtain:null})}function v3(n){n.canvas.width=n.canvas.height=0,n.canvas.remove(),n.look.classList.remove("visiting"),Object.assign(n,{canvas:null,context:null,view:null,ready:!1})}function x3(n,t){let{view:e}=n;e.clock+=t,!(n.dissolve||n.curtain)&&(e.started?Gf(e,t):n.seen&&(ja(e),n.dissolve=O0))}function w3(n,t){I0(n.curtain,t)&&ja(n.view),R0(n.curtain)&&(n.curtain=null)}function y3(n,t,e){let{canvas:i,context:s,size:r}=n;(i.width!==r.width||i.height!==r.height)&&(Object.assign(i,r),n.dissolve=0),s.globalAlpha=n.dissolve?1/n.dissolve--:1,s.drawImage(t,e.x,e.y,e.width,e.height,0,0,i.width,i.height),n.curtain&&(s.globalAlpha=Q0(n.curtain),s.fillStyle=n.curtain.color,s.fillRect(0,0,i.width,i.height)),i.classList.add("live")}function b3(n,t,e,i){let s=n.findIndex(({key:c})=>c===t),r=c=>n[(s+c+n.length)%n.length];if(e==="back")return n[0];if(e==="previous")return r(-1);let o=e==="closer"&&i?n.filter(({key:c,inFront:l})=>l&&c!==t):[];if(!o.length)return r(1);let a=({x:c,y:l})=>Math.hypot(c-i.x,l-i.y);return o.reduce((c,l)=>a(l)<a(c)?l:c)}function H0(n,t,e){let i=e.filter(E=>Xn.includes(+E.dataset.verse)).map(m3),s=new Map(i.map(E=>[E.art,E])),r=()=>i.filter(E=>E.canvas),o=E=>t.hour??E.view.shot.hour,a=0,c=!n.isLost(),l=E=>E.visible&&(!t.paused||E.curtain||E.dissolve||Jf(E.view)),f=E=>!t.covered&&E.ready&&(E.dirty||l(E));function h(){!a&&!document.hidden&&!n.isLost()&&i.some(f)&&(a=requestAnimationFrame(g))}function u(E,Q){let F=E.paintedAt?Math.min(.1,(Q-E.paintedAt)/1e3):0;l(E)&&(E.view.answer+=F),E.visible&&!t.paused&&x3(E,F),E.curtain&&w3(E,F),E.paintedAt=Q,E.dirty=!1;let{width:R,height:L}=E.size,z=n.paint(E.view,R,L,o(E));E.view.isCut&&(E.dissolve=O0),E.view.isCut=!1,n.isLost()||y3(E,n.canvas,z)}function d(E,Q){try{u(E,Q)}catch(F){E.ready=!1,E.canvas.classList.remove("live"),console.error("3D",F)}}let m=({share:E,view:Q})=>E+ +!!Q.sight;function g(E){if(a=0,document.hidden||n.isLost())return;let Q=i.filter(z=>f(z)&&E-z.paintedAt>=f3),F=Q.reduce((z,k)=>m(k)>m(z)?k:z,Q[0]),R=z=>(E-z.paintedAt)*(z===F?u3[z.view.sight?"visited":"seen"]:1);Q.sort((z,k)=>R(k)-R(z));let L=performance.now();for(let z of Q)if(d(z,E),$f.matches||performance.now()-L>h3)break;h()}function p(E){E.dirty=!0,h()}async function A(E){E.hasFailed=!1;try{await x(E)}catch(Q){E.hasFailed=!0,console.error("3D",Q)}}async function x(E){let{view:Q}=E;if(E.ready=!1,!await n.prepare(Q,Zf(),o(E),()=>E.view===Q)||E.view!==Q||!c||n.isLost())return;E.ready=!0,p(E),await n.complete(Q,()=>E.view===Q)&&E.view===Q&&p(E)}function v(E,{isIntersecting:Q}){E.isClose=Q,Q?n.reachLand(E.number,{isWanted:()=>E.isClose,isUrgent:!1}).catch(()=>{}):n.releaseLands(i.filter(({isClose:F})=>F).map(({number:F})=>F))}function w(E,Q){if(Q!==!!E.canvas){if(!Q)return v3(E);g3(E),c&&A(E)}}function C(E,{isIntersecting:Q,intersectionRatio:F,intersectionRect:R}){E.visible=Q,E.share=F,E.seen=F>=F0||R.height>=innerHeight*F0}function M(E,Q,F){if(!E.ready||E.curtain||n.isLost())return;let{view:R}=E,L=n.pick(R,Q,F,Zf(),o(E));R.rest===1&&!t.paused?E.curtain=D0(E.look):Yf(R,L),p(E)}function B(E,Q,F){if(!E.ready||E.curtain||n.isLost())return;let{view:R}=E,L=n.sightPoints(R,Zf(),o(E)),z=[A3,...L],k=b3(z,R.sight,Q,F);Wf(R,k.key),E.look.classList.toggle("visiting",!!k.key),z0(E.art,k.name,z.indexOf(k),z.length),p(E)}function D(){for(let E of r())E.size=N0(E.canvas),p(E)}function b(E,Q,F=0){let R=new IntersectionObserver(L=>{for(let z of L)Q(s.get(z.target),z);h()},{rootMargin:E,threshold:F});for(let L of i)R.observe(L.art)}let y=new ResizeObserver(D);for(let E of i)y.observe(E.art),L0(E.look,{canvas:()=>E.canvas,turn(Q,F){E.view&&(Vf(E.view,Q,F),p(E))},center:()=>B(E,"back"),tour:(Q,F)=>B(E,Q,F),tap:(Q,F)=>M(E,Q,F)});return b("150px",(E,{isIntersecting:Q})=>w(E,Q)),b("100% 0px 200% 0px",v),b("0px",C,p3),$f.addEventListener("change",D),document.addEventListener("visibilitychange",h),window.addEventListener("online",()=>r().filter(({hasFailed:E})=>E).forEach(A)),t.subscribe(()=>r().forEach(p)),n.canvas.addEventListener("webglcontextlost",()=>{c=!1;for(let E of r())E.ready=!1,E.canvas.classList.remove("live")}),n.canvas.addEventListener("webglcontextrestored",async()=>{await n.warm()&&(c=!0,r().forEach(A))}),{panels:i}}var vA=0,Fh=1,xA=2;var Oh=1,Vc=2,li=3,Ei=0,Ye=1,xe=2,fi=0,Ds=1,Nh=2,Hh=3,Gh=4,Xc=5,Ji=100,wA=101,yA=102,bA=103,MA=104,_A=200,Wc=201,EA=202,CA=203,vc=204,br=205,BA=206,PA=207,SA=208,TA=209,DA=210,IA=211,RA=212,QA=213,zA=214,jc=0,Yc=1,qc=2,Is=3,Jc=4,Kc=5,Zc=6,$c=7,Vh=0,LA=1,UA=2,Ti=0,kA=1,FA=2,OA=3,NA=4,HA=5,GA=6,VA=7;var Xh=300,Fs=301,Os=302,tl=303,el=304,oa=306,Ki=1e3,ni=1001,xc=1002,cn=1003,XA=1004;var aa=1005;var Dn=1006,nl=1007;var ss=1008;var Kn=1009,Wh=1010,jh=1011,Fr=1012,il=1013,rs=1014,Qn=1015,Ns=1016,sl=1017,rl=1018,Or=1020,Yh=35902,qh=35899,Jh=1021,Kh=1022,Mn=1023,Mr=1026,Nr=1027,ol=1028,al=1029,cl=1030,ll=1031;var fl=1033,ca=33776,la=33777,fa=33778,ha=33779,hl=35840,ul=35841,dl=35842,Al=35843,pl=36196,ml=37492,gl=37496,vl=37808,xl=37809,wl=37810,yl=37811,bl=37812,Ml=37813,_l=37814,El=37815,Cl=37816,Bl=37817,Pl=37818,Sl=37819,Tl=37820,Dl=37821,Il=36492,Rl=36494,Ql=36495,zl=36283,Ll=36284,Ul=36285,kl=36286;var To=2300,wc=2301,mc=2302,Bh=2400,Ph=2401,Sh=2402;var WA=3200,jA=3201;var Zh=0,YA=1,Di="",je="srgb",Rs="srgb-linear",Do="linear",Se="srgb";var Ss=7680;var Th=519,qA=512,JA=513,KA=514,$h=515,ZA=516,$A=517,tp=518,ep=519,Dh=35044,Je=35048;var tu="300 es",Jn=2e3,Io=2001;function eu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){let n=_r("canvas");return n.style.display="block",n}var G0={},Er=null;function nu(...n){let t="THREE."+n.shift();Er?Er("log",t,...n):console.log(t,...n)}function re(...n){let t="THREE."+n.shift();Er?Er("warn",t,...n):console.warn(t,...n)}function ue(...n){let t="THREE."+n.shift();Er?Er("error",t,...n):console.error(t,...n)}function Cr(...n){let t=n.join(" ");t in G0||(G0[t]=!0,re(...n))}function ip(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V0=1234567,Co=Math.PI/180,Br=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function iu(n,t){return(n%t+t)%t}function M3(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _3(n,t,e){return n!==t?(e-n)/(t-n):0}function Bo(n,t,e){return(1-e)*n+e*t}function E3(n,t,e,i){return Bo(n,t,1-Math.exp(-e*i))}function C3(n,t=1){return t-Math.abs(iu(n,t*2)-t)}function B3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function P3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function S3(n,t){return n+Math.floor(Math.random()*(t-n+1))}function T3(n,t){return n+Math.random()*(t-n)}function D3(n){return n*(.5-Math.random())}function I3(n){n!==void 0&&(V0=n);let t=V0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R3(n){return n*Co}function Q3(n){return n*Br}function z3(n){return(n&n-1)===0&&n!==0}function L3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function U3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function k3(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*f,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*f,a*l);break;case"XZX":n.set(a*f,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*f,a*l);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function An(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ii={DEG2RAD:Co,RAD2DEG:Br,generateUUID:Hs,clamp:de,euclideanModulo:iu,mapLinear:M3,inverseLerp:_3,lerp:Bo,damp:E3,pingpong:C3,smoothstep:B3,smootherstep:P3,randInt:S3,randFloat:T3,randFloatSpread:D3,seededRandom:I3,degToRad:R3,radToDeg:Q3,isPowerOfTwo:z3,ceilPowerOfTwo:L3,floorPowerOfTwo:U3,setQuaternionFromProperEuler:k3,normalize:An,denormalize:wr},ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a<=0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a>=1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(h!==g||c!==u||l!==d||f!==m){let p=c*u+l*d+f*m+h*g;p<0&&(u=-u,d=-d,m=-m,g=-g,p=-p);let A=1-a;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);A=Math.sin(A*x)/v,a=Math.sin(a*x)/v,c=c*A+u*a,l=l*A+d*a,f=f*A+m*a,h=h*A+g*a}else{c=c*A+u*a,l=l*A+d*a,f=f*A+m*a,h=h*A+g*a;let x=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=x,l*=x,f*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+f*h+c*d-l*u,t[e+1]=c*m+f*u+l*h-a*d,t[e+2]=l*m+f*d+a*u-c*h,t[e+3]=f*m-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(X0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(X0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new I,X0=new Be,le=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],g=s[0],p=s[3],A=s[6],x=s[1],v=s[4],w=s[7],C=s[2],M=s[5],B=s[8];return r[0]=o*g+a*x+c*C,r[3]=o*p+a*v+c*M,r[6]=o*A+a*w+c*B,r[1]=l*g+f*x+h*C,r[4]=l*p+f*v+h*M,r[7]=l*A+f*w+h*B,r[2]=u*g+d*x+m*C,r[5]=u*p+d*v+m*M,r[8]=u*A+d*w+m*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,m=e*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=h*g,t[1]=(s*l-f*i)*g,t[2]=(a*i-s*o)*g,t[3]=u*g,t[4]=(f*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nh.makeScale(t,e)),this}rotate(t){return this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nh=new le,W0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F3(){let n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:t,whitePoint:i,transfer:Do,toXYZ:W0,fromXYZ:j0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:W0,fromXYZ:j0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var ye=F3();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var or,yc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=_r("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},O3=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:O3++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var N3=0,sh=new I,ln=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=Dn,o=ss,a=Mn,c=Kn,l=n.DEFAULT_ANISOTROPY,f=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N3++}),this.uuid=Hs(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Xh;ln.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],g=c[2],p=c[6],A=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,w=(d+1)/2,C=(A+1)/2,M=(f+u)/4,B=(h+g)/4,D=(m+p)/4;return v>w&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=M/i,r=B/i):w>C?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=M/s,r=D/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=B/r,s=D/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(h-g)/x,this.z=(u-f)/x,this.w=Math.acos((l+d+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bc=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new ln(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends bc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ro=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),qa.subVectors(this.max,vo),ar.subVectors(t.a,vo),cr.subVectors(t.b,vo),lr.subVectors(t.c,vo),Gi.subVectors(cr,ar),Vi.subVectors(lr,cr),Es.subVectors(ar,lr);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-Es.z,Es.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,Es.z,0,-Es.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-Es.y,Es.x,0];return!rh(e,ar,cr,lr,qa)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,ar,cr,lr,qa))?!1:(Ja.crossVectors(Gi,Vi),e=[Ja.x,Ja.y,Ja.z],rh(e,ar,cr,lr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,Ya=new si,ar=new I,cr=new I,lr=new I,Gi=new I,Vi=new I,Es=new I,vo=new I,qa=new I,Ja=new I,Cs=new I;function rh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Cs.fromArray(n,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),f=i.dot(Cs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var H3=new si,xo=new I,oh=new I,Zi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):H3.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(oh)),this.expandByPoint(xo.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wi=new I,ah=new I,Ka=new I,Xi=new I,ch=new I,Za=new I,lh=new I,Qo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ah.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=Xi.dot(this.direction),c=-Xi.dot(Ka),l=Xi.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*c-a,u=o*a-c,m=r*f,h>=0)if(u>=-m)if(u<=m){let g=1/f;h*=g,u*=g,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ah).addScaledVector(Ka,u),d}intersectSphere(t,e){wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){ch.subVectors(e,t),Za.subVectors(i,t),lh.crossVectors(ch,Za);let o=this.direction.dot(lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);let c=a*this.direction.dot(Za.crossVectors(Xi,Za));if(c<0)return null;let l=a*this.direction.dot(ch.cross(Xi));if(l<0||c+l>o)return null;let f=-a*Xi.dot(lh);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,m,g,p)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,m,g,p){let A=this.elements;return A[0]=t,A[4]=e,A[8]=i,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=c,A[2]=l,A[6]=f,A[10]=h,A[14]=u,A[3]=d,A[7]=m,A[11]=g,A[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,m=a*f,g=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,m=l*f,g=l*h;e[0]=u+g*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-m,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,m=l*f,g=l*h;e[0]=u-g*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*f,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,m=a*f,g=a*h;e[0]=c*f,e[4]=m*l-d,e[8]=u*l+g,e[1]=c*h,e[5]=g*l+u,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*f,e[4]=g-u*h,e[8]=m*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+m,e[10]=u-g*h}else if(t.order==="XZY"){let u=o*c,d=o*l,m=a*c,g=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+g,e[5]=o*f,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*f,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G3,t,V3)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Wi.crossVectors(i,Sn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Wi.crossVectors(i,Sn)),Wi.normalize(),$a.crossVectors(Sn,Wi),s[0]=Wi.x,s[4]=$a.x,s[8]=Sn.x,s[1]=Wi.y,s[5]=$a.y,s[9]=Sn.y,s[2]=Wi.z,s[6]=$a.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],g=i[6],p=i[10],A=i[14],x=i[3],v=i[7],w=i[11],C=i[15],M=s[0],B=s[4],D=s[8],b=s[12],y=s[1],E=s[5],Q=s[9],F=s[13],R=s[2],L=s[6],z=s[10],k=s[14],O=s[3],q=s[7],$=s[11],ct=s[15];return r[0]=o*M+a*y+c*R+l*O,r[4]=o*B+a*E+c*L+l*q,r[8]=o*D+a*Q+c*z+l*$,r[12]=o*b+a*F+c*k+l*ct,r[1]=f*M+h*y+u*R+d*O,r[5]=f*B+h*E+u*L+d*q,r[9]=f*D+h*Q+u*z+d*$,r[13]=f*b+h*F+u*k+d*ct,r[2]=m*M+g*y+p*R+A*O,r[6]=m*B+g*E+p*L+A*q,r[10]=m*D+g*Q+p*z+A*$,r[14]=m*b+g*F+p*k+A*ct,r[3]=x*M+v*y+w*R+C*O,r[7]=x*B+v*E+w*L+C*q,r[11]=x*D+v*Q+w*z+C*$,r[15]=x*b+v*F+w*k+C*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],m=t[3],g=t[7],p=t[11],A=t[15];return m*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+g*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+p*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+A*(-s*a*f-e*c*h+e*a*u+s*o*h-i*o*u+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],m=t[12],g=t[13],p=t[14],A=t[15],x=h*p*l-g*u*l+g*c*d-a*p*d-h*c*A+a*u*A,v=m*u*l-f*p*l-m*c*d+o*p*d+f*c*A-o*u*A,w=f*g*l-m*h*l+m*a*d-o*g*d-f*a*A+o*h*A,C=m*h*c-f*g*c-m*a*u+o*g*u+f*a*p-o*h*p,M=e*x+i*v+s*w+r*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/M;return t[0]=x*B,t[1]=(g*u*r-h*p*r-g*s*d+i*p*d+h*s*A-i*u*A)*B,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*A+i*c*A)*B,t[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*B,t[4]=v*B,t[5]=(f*p*r-m*u*r+m*s*d-e*p*d-f*s*A+e*u*A)*B,t[6]=(m*c*r-o*p*r-m*s*l+e*p*l+o*s*A-e*c*A)*B,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*B,t[8]=w*B,t[9]=(m*h*r-f*g*r-m*i*d+e*g*d+f*i*A-e*h*A)*B,t[10]=(o*g*r-m*a*r+m*i*l-e*g*l-o*i*A+e*a*A)*B,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*d-e*a*d)*B,t[12]=C*B,t[13]=(f*g*s-m*h*s+m*i*u-e*g*u-f*i*p+e*h*p)*B,t[14]=(m*a*s-o*g*s-m*i*c+e*g*c+o*i*p-e*a*p)*B,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*u+e*a*u)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,m=r*h,g=o*f,p=o*h,A=a*h,x=c*l,v=c*f,w=c*h,C=i.x,M=i.y,B=i.z;return s[0]=(1-(g+A))*C,s[1]=(d+w)*C,s[2]=(m-v)*C,s[3]=0,s[4]=(d-w)*M,s[5]=(1-(u+A))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(m+v)*B,s[9]=(p-x)*B,s[10]=(1-(u+g))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let l=1/r,f=1/o,h=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Jn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Io)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Jn,c=!1){let l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Jn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Io)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new I,Yn=new oe,G3=new I(0,0,0),V3=new I(1,1,1),Wi=new I,$a=new I,Sn=new I,Y0=new oe,q0=new Be,pn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Y0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Y0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return q0.setFromEuler(this),this.setFromQuaternion(q0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X3=0,J0=new I,hr=new Be,yi=new oe,tc=new I,wo=new I,W3=new I,j3=new Be,K0=new I(1,0,0),Z0=new I(0,1,0),$0=new I(0,0,1),tA={type:"added"},Y3={type:"removed"},ur={type:"childadded",child:null},fh={type:"childremoved",child:null},Ce=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X3++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new pn,i=new Be,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new le}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(K0,t)}rotateY(t){return this.rotateOnAxis(Z0,t)}rotateZ(t){return this.rotateOnAxis($0,t)}translateOnAxis(t,e){return J0.copy(t).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(K0,t)}translateY(t){return this.translateOnAxis(Z0,t)}translateZ(t){return this.translateOnAxis($0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?tc.copy(t):tc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(wo,tc,this.up):yi.lookAt(tc,wo,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(yi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tA),ur.child=t,this.dispatchEvent(ur),ur.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y3),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tA),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,W3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,j3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new I,bi=new I,hh=new I,Mi=new I,dr=new I,Ar=new I,eA=new I,uh=new I,dh=new I,Ah=new I,ph=new pe,mh=new pe,gh=new pe,qi=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),bi.subVectors(i,e),hh.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(bi),c=qn.dot(hh),l=bi.dot(bi),f=bi.dot(hh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,m=(o*f-a*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,i),gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),bi.subVectors(t,e),qn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;dr.subVectors(s,i),Ar.subVectors(r,i),uh.subVectors(t,i);let c=dr.dot(uh),l=Ar.dot(uh);if(c<=0&&l<=0)return e.copy(i);dh.subVectors(t,s);let f=dr.dot(dh),h=Ar.dot(dh);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(dr,o);Ah.subVectors(t,r);let d=dr.dot(Ah),m=Ar.dot(Ah);if(m>=0&&d<=m)return e.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Ar,a);let p=f*m-d*h;if(p<=0&&h-f>=0&&d-m>=0)return eA.subVectors(r,s),a=(h-f)/(h-f+(d-m)),e.copy(s).addScaledVector(eA,a);let A=1/(p+g+u);return o=g*A,a=u*A,e.copy(i).addScaledVector(dr,o).addScaledVector(Ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},ec={h:0,s:0,l:0};function vh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=iu(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vh(o,r,t+1/3),this.g=vh(o,r,t),this.b=vh(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=sp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ye.workingToColorSpace(an.copy(this),t),Math.round(de(an.r*255,0,255))*65536+Math.round(de(an.g*255,0,255))*256+Math.round(de(an.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=je){ye.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(ec);let i=Bo(ji.h,ec.h,e),s=Bo(ji.s,ec.s,e),r=Bo(ji.l,ec.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Vt;Vt.NAMES=sp;var q3=0,$i=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ds,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=br,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==br&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new I,nc=new ht,J3=0,Gt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J3++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=An(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),i=An(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),i=An(i,this.array),s=An(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),i=An(i,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}},Tr=class extends Gt{constructor(t,e,i){super(new Int8Array(t),e,i)}};var zo=class extends Gt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends Gt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Gt{constructor(t,e,i){super(new Float32Array(t),e,i)}},K3=0,kn=new oe,xh=new Ce,pr=new I,Tn=new si,yo=new si,en=new I,ie=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K3++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?Lo:zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,i){return kn.makeTranslation(t,e,i),this.applyMatrix4(kn),this}scale(t,e,i){return kn.makeScale(t,e,i),this.applyMatrix4(kn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Tn.min,yo.min),Tn.expandByPoint(en),en.addVectors(Tn.max,yo.max),Tn.expandByPoint(en)):(Tn.expandByPoint(yo.min),Tn.expandByPoint(yo.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)en.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(t,l),en.add(pr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new I,c[D]=new I;let l=new I,f=new I,h=new I,u=new ht,d=new ht,m=new ht,g=new I,p=new I;function A(D,b,y){l.fromBufferAttribute(i,D),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,y),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,y),f.sub(l),h.sub(l),d.sub(u),m.sub(u);let E=1/(d.x*m.y-m.x*d.y);isFinite(E)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(E),p.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(E),a[D].add(g),a[b].add(g),a[y].add(g),c[D].add(p),c[b].add(p),c[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,b=x.length;D<b;++D){let y=x[D],E=y.start,Q=y.count;for(let F=E,R=E+Q;F<R;F+=3)A(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new I,w=new I,C=new I,M=new I;function B(D){C.fromBufferAttribute(s,D),M.copy(C);let b=a[D];v.copy(b),v.sub(C.multiplyScalar(C.dot(b))).normalize(),w.crossVectors(M,b);let E=w.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,E)}for(let D=0,b=x.length;D<b;++D){let y=x[D],E=y.start,Q=y.count;for(let F=E,R=E+Q;F<R;F+=3)B(t.getX(F+0)),B(t.getX(F+1)),B(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,f=new I,h=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,m=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*f;for(let A=0;A<f;A++)u[m++]=l[d++]}return new Gt(u,f,h)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nA=new oe,Bs=new Qo,ic=new Zi,iA=new I,sc=new I,rc=new I,oc=new I,wh=new I,ac=new I,sA=new I,cc=new I,Pe=class extends Ce{constructor(t=new ie,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(wh.fromBufferAttribute(h,t),o?ac.addScaledVector(wh,f):ac.addScaledVector(wh.sub(e),f))}e.add(ac)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(ic.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(ic,iA)===null||Bs.origin.distanceToSquared(iA)>(t.far-t.near)**2))&&(nA.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(nA),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],A=o[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=x,C=v;w<C;w+=3){let M=a.getX(w),B=a.getX(w+1),D=a.getX(w+2);s=lc(this,A,t,i,l,f,h,M,B,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=m,A=g;p<A;p+=3){let x=a.getX(p),v=a.getX(p+1),w=a.getX(p+2);s=lc(this,o,t,i,l,f,h,x,v,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],A=o[p.materialIndex],x=Math.max(p.start,d.start),v=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=x,C=v;w<C;w+=3){let M=w,B=w+1,D=w+2;s=lc(this,A,t,i,l,f,h,M,B,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=m,A=g;p<A;p+=3){let x=p,v=p+1,w=p+2;s=lc(this,o,t,i,l,f,h,x,v,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Z3(n,t,e,i,s,r,o,a){let c;if(t.side===Ye?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;cc.copy(a),cc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(cc);return l<e.near||l>e.far?null:{distance:l,point:cc.clone(),object:n}}function lc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,sc),n.getVertexPosition(c,rc),n.getVertexPosition(l,oc);let f=Z3(n,t,e,i,sc,rc,oc,sA);if(f){let h=new I;qi.getBarycoord(sA,sc,rc,oc,h),s&&(f.uv=qi.getInterpolatedAttribute(s,a,c,l,h,new ht)),r&&(f.uv1=qi.getInterpolatedAttribute(r,a,c,l,h,new ht)),o&&(f.normal=qi.getInterpolatedAttribute(o,a,c,l,h,new I),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};qi.getNormal(sc,rc,oc,u.normal),f.face=u,f.barycoord=h}return f}var bn=class n extends ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(h,2));function m(g,p,A,x,v,w,C,M,B,D,b){let y=w/B,E=C/D,Q=w/2,F=C/2,R=M/2,L=B+1,z=D+1,k=0,O=0,q=new I;for(let $=0;$<z;$++){let ct=$*E-F;for(let wt=0;wt<L;wt++){let Dt=wt*y-Q;q[g]=Dt*x,q[p]=ct*v,q[A]=R,l.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[A]=M>0?1:-1,f.push(q.x,q.y,q.z),h.push(wt/B),h.push(1-$/D),k+=1}}for(let $=0;$<D;$++)for(let ct=0;ct<B;ct++){let wt=u+ct+L*$,Dt=u+ct+L*($+1),st=u+(ct+1)+L*($+1),Bt=u+(ct+1)+L*$;c.push(wt,Dt,Bt),c.push(Dt,st,Bt),O+=6}a.addGroup(d,O,b),d+=O,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=Gs(n[e]);for(let s in i)t[s]=i[s]}return t}function $3(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Fl={clone:Gs,merge:fn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=$3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Uo=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new I,rA=new ht,oA=new ht,Ue=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,rA,oA),e.subVectors(oA,rA)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,_c=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new Ue(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new Ue(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new Ue(mr,gr,t,e);a.layers=this.layers,this.add(a);let c=new Ue(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new Ue(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ko=class extends ln{constructor(t=[],e=Fs,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ec=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:fi});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=Dn),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Re=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),A=this._getHandJoint(l,g);p!==null&&(A.matrix.fromArray(p.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=p.radius),A.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qs=class extends ln{constructor(t=null,e=1,i=1,s,r,o,a,c,l=cn,f=cn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Gt{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new oe,aA=new oe,fc=[],cA=new si,ix=new oe,bo=new Pe,Mo=new Zi,ze=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),cA.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(cA)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),Mo.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(Mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),t.ray.intersectsSphere(Mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),aA.multiplyMatrices(i,vr),bo.matrixWorld=aA,bo.raycast(t,fc);for(let o=0,a=fc.length;o<a;o++){let c=fc[o];c.instanceId=r,c.object=this,e.push(c)}fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,ol,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yh=new I,sx=new I,rx=new le,ei=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yh.subVectors(i,e).cross(sx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rx.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Zi,ox=new ht(.5,.5),hc=new I,Ir=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],m=r[8],g=r[9],p=r[10],A=r[11],x=r[12],v=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-o,d-f,A-m,C-x).normalize(),s[1].setComponents(l+o,d+f,A+m,C+x).normalize(),s[2].setComponents(l+a,d+h,A+g,C+v).normalize(),s[3].setComponents(l-a,d-h,A-g,C-v).normalize(),i)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,d-u,A-p,C-w).normalize();else if(s[4].setComponents(l-c,d-u,A-p,C-w).normalize(),e===Jn)s[5].setComponents(l+c,d+u,A+p,C+w).normalize();else if(e===Io)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=ox.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mn=class extends ln{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oo=class extends ln{constructor(t,e,i=rs,s,r,o,a=cn,c=cn,l,f=Mr,h=1){if(f!==Mr&&f!==Nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},No=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ho=class n extends ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,f=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class n extends ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,g=[],p=i/2,A=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function x(){let w=new I,C=new I,M=0,B=(e-t)/i;for(let D=0;D<=r;D++){let b=[],y=D/r,E=y*(e-t)+t;for(let Q=0;Q<=s;Q++){let F=Q/s,R=F*c+a,L=Math.sin(R),z=Math.cos(R);C.x=E*L,C.y=-y*i+p,C.z=E*z,h.push(C.x,C.y,C.z),w.set(L,B,z).normalize(),u.push(w.x,w.y,w.z),d.push(F,1-y),b.push(m++)}g.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let y=g[b][D],E=g[b+1][D],Q=g[b+1][D+1],F=g[b][D+1];(t>0||b!==0)&&(f.push(y,E,F),M+=3),(e>0||b!==r-1)&&(f.push(E,Q,F),M+=3)}l.addGroup(A,M,0),A+=M}function v(w){let C=m,M=new ht,B=new I,D=0,b=w===!0?t:e,y=w===!0?1:-1;for(let Q=1;Q<=s;Q++)h.push(0,p*y,0),u.push(0,y,0),d.push(.5,.5),m++;let E=m;for(let Q=0;Q<=s;Q++){let R=Q/s*c+a,L=Math.cos(R),z=Math.sin(R);B.x=b*z,B.y=p*y,B.z=b*L,h.push(B.x,B.y,B.z),u.push(0,y,0),M.x=L*.5+.5,M.y=z*.5*y+.5,d.push(M.x,M.y),m++}for(let Q=0;Q<s;Q++){let F=C+Q,R=E+Q;w===!0?f.push(R,R+1,F):f.push(R+1,R,F),D+=3}l.addGroup(A,D,w===!0?1:2),A+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Go=class n extends oi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rr=class n extends ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new I,w=new I,C=new I;for(let M=0;M<e.length;M+=3)d(e[M+0],v),d(e[M+1],w),d(e[M+2],C),c(v,w,C,x)}function c(x,v,w,C){let M=C+1,B=[];for(let D=0;D<=M;D++){B[D]=[];let b=x.clone().lerp(w,D/M),y=v.clone().lerp(w,D/M),E=M-D;for(let Q=0;Q<=E;Q++)Q===0&&D===M?B[D][Q]=b:B[D][Q]=b.clone().lerp(y,Q/E)}for(let D=0;D<M;D++)for(let b=0;b<2*(M-D)-1;b++){let y=Math.floor(b/2);b%2===0?(u(B[D][y+1]),u(B[D+1][y]),u(B[D][y])):(u(B[D][y+1]),u(B[D+1][y+1]),u(B[D+1][y]))}}function l(x){let v=new I;for(let w=0;w<r.length;w+=3)v.x=r[w+0],v.y=r[w+1],v.z=r[w+2],v.normalize().multiplyScalar(x),r[w+0]=v.x,r[w+1]=v.y,r[w+2]=v.z}function f(){let x=new I;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let w=p(x)/2/Math.PI+.5,C=A(x)/Math.PI+.5;o.push(w,1-C)}m(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],w=o[x+2],C=o[x+4],M=Math.max(v,w,C),B=Math.min(v,w,C);M>.9&&B<.1&&(v<.2&&(o[x+0]+=1),w<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,v){let w=x*3;v.x=t[w+0],v.y=t[w+1],v.z=t[w+2]}function m(){let x=new I,v=new I,w=new I,C=new I,M=new ht,B=new ht,D=new ht;for(let b=0,y=0;b<r.length;b+=9,y+=6){x.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),M.set(o[y+0],o[y+1]),B.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),C.copy(x).add(v).add(w).divideScalar(3);let E=p(C);g(M,y+0,x,E),g(B,y+2,v,E),g(D,y+4,w,E)}}function g(x,v,w,C){C<0&&x.x===1&&(o[v]=x.x-1),w.x===0&&w.z===0&&(o[v]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function A(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Vo=class n extends Rr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ht:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],o=[],a=new I,c=new oe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends In{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cc=class extends Qr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var uc=new I,bh=new ru,Mh=new ru,_h=new ru,es=class extends In{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(uc.subVectors(s[0],s[1]).add(s[0]),l=uc);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=uc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),bh.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,m,g,p),Mh.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,m,g,p),_h.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,m,g,p)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),Mh.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),_h.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(bh.calc(c),Mh.calc(c),_h.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lA(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ax(n,t){let e=1-n;return e*e*t}function cx(n,t){return 2*(1-n)*n*t}function lx(n,t){return n*n*t}function Po(n,t,e,i){return ax(n,t)+cx(n,e)+lx(n,i)}function fx(n,t){let e=1-n;return e*e*e*t}function hx(n,t){let e=1-n;return 3*e*e*n*t}function ux(n,t){return 3*(1-n)*n*n*t}function dx(n,t){return n*n*n*t}function So(n,t,e,i,s){return fx(n,t)+hx(n,e)+ux(n,i)+dx(n,s)}var Xo=class extends In{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends In{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y),So(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends In{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends In{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends In{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends In{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(lA(a,c.x,l.x,f.x,h.x),lA(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:es,CubicBezierCurve:Xo,CubicBezierCurve3:Bc,EllipseCurve:Qr,LineCurve:Wo,LineCurve3:Pc,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Yo,SplineCurve:qo}),Tc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sc[s.type]().fromJSON(s))}return this}},Jo=class extends Tc{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new jo(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Xo(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Qr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ai=class extends Jo{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};function Ax(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=xx(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let f=a,h=c;for(let u=e;u<s;u+=e){let d=n[u],m=n[u+1];d<a&&(a=d),m<c&&(c=m),d>f&&(f=d),m>h&&(h=m)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return Ko(r,o,e,a,c,l,0),o}function rp(n,t,e,i,s){let r;if(s===Tx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=fA(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=fA(o/i|0,n[o],n[o+1],r);return r&&zr(r,r.next)&&($o(r),r=r.next),r}function zs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(zr(e,e.next)||Ne(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ko(n,t,e,i,s,r,o){if(!n)return;!o&&r&&_x(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?mx(n,i,s,r):px(n)){t.push(c.i,n.i,l.i),$o(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=gx(zs(n),t),Ko(n,t,e,i,s,r,2)):o===2&&vx(n,t,e,i,s,r):Ko(zs(n),t,e,i,s,r,1);break}}}function px(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=Math.min(s,r,o),h=Math.min(a,c,l),u=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=u&&m.y>=h&&m.y<=d&&Eo(s,a,r,c,o,l,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=Math.min(a,c,l),m=Math.min(f,h,u),g=Math.max(a,c,l),p=Math.max(f,h,u),A=Ih(d,m,t,e,i),x=Ih(g,p,t,e,i),v=n.prevZ,w=n.nextZ;for(;v&&v.z>=A&&w&&w.z<=x;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Eo(a,f,c,h,l,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=d&&w.x<=g&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Eo(a,f,c,h,l,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=A;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Eo(a,f,c,h,l,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=x;){if(w.x>=d&&w.x<=g&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&Eo(a,f,c,h,l,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function gx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!zr(i,s)&&ap(i,e,e.next,s)&&Zo(i,s)&&Zo(s,i)&&(t.push(i.i,e.i,s.i),$o(e),$o(e.next),e=n=s),e=e.next}while(e!==n);return zs(e)}function vx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bx(o,a)){let c=cp(o,a);o=zs(o,o.next),c=zs(c,c.next),Ko(o,t,e,i,s,r,0),Ko(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=rp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Cx(l))}s.sort(wx);for(let r=0;r<s.length;r++)e=yx(s[r],e);return e}function wx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function yx(n,t){let e=bx(n,t);if(!e)return t;let i=cp(e,n);return zs(i,i.next),zs(e,e.next)}function bx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(zr(n,e))return e;do{if(zr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&op(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Zo(e,n)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Mx(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Mx(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function _x(n,t,e,i){let s=n;do s.z===0&&(s.z=Ih(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ex(s)}function Ex(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ih(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Cx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function op(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Eo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&op(n,t,e,i,s,r,o,a)}function Bx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Px(n,t)&&(Zo(n,t)&&Zo(t,n)&&Sx(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||zr(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function zr(n,t){return n.x===t.x&&n.y===t.y}function ap(n,t,e,i){let s=Ac(Ne(n,t,e)),r=Ac(Ne(n,t,i)),o=Ac(Ne(e,i,n)),a=Ac(Ne(e,i,t));return!!(s!==r&&o!==a||s===0&&dc(n,e,t)||r===0&&dc(n,i,t)||o===0&&dc(e,n,i)||a===0&&dc(e,t,i))}function dc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ac(n){return n>0?1:n<0?-1:0}function Px(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ap(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zo(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Sx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cp(n,t){let e=Rh(n.i,n.x,n.y),i=Rh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fA(n,t,e,i){let s=Rh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qh=class{static triangulate(t,e,i=2){return Ax(t,e,i)}},Ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];hA(t),uA(i,t);let o=t.length;e.forEach(hA);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,uA(i,e[c]);let a=Qh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hA(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function uA(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Bi=class n extends ie{constructor(t=new ai([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Dx,v,w=!1,C,M,B,D;A&&(v=A.getSpacedPoints(f),w=!0,u=!1,C=A.computeFrenetFrames(f,!1),M=new I,B=new I,D=new I),u||(p=0,d=0,m=0,g=0);let b=a.extractPoints(l),y=b.shape,E=b.holes;if(!Ts.isClockWise(y)){y=y.reverse();for(let et=0,S=E.length;et<S;et++){let nt=E[et];Ts.isClockWise(nt)&&(E[et]=nt.reverse())}}function F(et){let nt=10000000000000001e-36,ft=et[0];for(let ot=1;ot<=et.length;ot++){let at=ot%et.length,It=et[at],pt=It.x-ft.x,Pt=It.y-ft.y,T=pt*pt+Pt*Pt,_=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(ft.x),Math.abs(ft.y)),G=nt*_*_;if(T<=G){et.splice(at,1),ot--;continue}ft=It}}F(y),E.forEach(F);let R=E.length,L=y;for(let et=0;et<R;et++){let S=E[et];y=y.concat(S)}function z(et,S,nt){return S||ue("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(S,nt)}let k=y.length;function O(et,S,nt){let ft,ot,at,It=et.x-S.x,pt=et.y-S.y,Pt=nt.x-et.x,T=nt.y-et.y,_=It*It+pt*pt,G=It*T-pt*Pt;if(Math.abs(G)>Number.EPSILON){let K=Math.sqrt(_),it=Math.sqrt(Pt*Pt+T*T),J=S.x-pt/K,kt=S.y+It/K,_t=nt.x-T/it,At=nt.y+Pt/it,bt=((_t-J)*T-(At-kt)*Pt)/(It*T-pt*Pt);ft=J+It*bt-et.x,ot=kt+pt*bt-et.y;let rt=ft*ft+ot*ot;if(rt<=2)return new ht(ft,ot);at=Math.sqrt(rt/2)}else{let K=!1;It>Number.EPSILON?Pt>Number.EPSILON&&(K=!0):It<-Number.EPSILON?Pt<-Number.EPSILON&&(K=!0):Math.sign(pt)===Math.sign(T)&&(K=!0),K?(ft=-pt,ot=It,at=Math.sqrt(_)):(ft=It,ot=pt,at=Math.sqrt(_/2))}return new ht(ft/at,ot/at)}let q=[];for(let et=0,S=L.length,nt=S-1,ft=et+1;et<S;et++,nt++,ft++)nt===S&&(nt=0),ft===S&&(ft=0),q[et]=O(L[et],L[nt],L[ft]);let $=[],ct,wt=q.concat();for(let et=0,S=R;et<S;et++){let nt=E[et];ct=[];for(let ft=0,ot=nt.length,at=ot-1,It=ft+1;ft<ot;ft++,at++,It++)at===ot&&(at=0),It===ot&&(It=0),ct[ft]=O(nt[ft],nt[at],nt[It]);$.push(ct),wt=wt.concat(ct)}let Dt;if(p===0)Dt=Ts.triangulateShape(L,E);else{let et=[],S=[];for(let nt=0;nt<p;nt++){let ft=nt/p,ot=d*Math.cos(ft*Math.PI/2),at=m*Math.sin(ft*Math.PI/2)+g;for(let It=0,pt=L.length;It<pt;It++){let Pt=z(L[It],q[It],at);vt(Pt.x,Pt.y,-ot),ft===0&&et.push(Pt)}for(let It=0,pt=R;It<pt;It++){let Pt=E[It];ct=$[It];let T=[];for(let _=0,G=Pt.length;_<G;_++){let K=z(Pt[_],ct[_],at);vt(K.x,K.y,-ot),ft===0&&T.push(K)}ft===0&&S.push(T)}}Dt=Ts.triangulateShape(et,S)}let st=Dt.length,Bt=m+g;for(let et=0;et<k;et++){let S=u?z(y[et],wt[et],Bt):y[et];w?(B.copy(C.normals[0]).multiplyScalar(S.x),M.copy(C.binormals[0]).multiplyScalar(S.y),D.copy(v[0]).add(B).add(M),vt(D.x,D.y,D.z)):vt(S.x,S.y,0)}for(let et=1;et<=f;et++)for(let S=0;S<k;S++){let nt=u?z(y[S],wt[S],Bt):y[S];w?(B.copy(C.normals[et]).multiplyScalar(nt.x),M.copy(C.binormals[et]).multiplyScalar(nt.y),D.copy(v[et]).add(B).add(M),vt(D.x,D.y,D.z)):vt(nt.x,nt.y,h/f*et)}for(let et=p-1;et>=0;et--){let S=et/p,nt=d*Math.cos(S*Math.PI/2),ft=m*Math.sin(S*Math.PI/2)+g;for(let ot=0,at=L.length;ot<at;ot++){let It=z(L[ot],q[ot],ft);vt(It.x,It.y,h+nt)}for(let ot=0,at=E.length;ot<at;ot++){let It=E[ot];ct=$[ot];for(let pt=0,Pt=It.length;pt<Pt;pt++){let T=z(It[pt],ct[pt],ft);w?vt(T.x,T.y+v[f-1].y,v[f-1].x+nt):vt(T.x,T.y,h+nt)}}}W(),N();function W(){let et=s.length/3;if(u){let S=0,nt=k*S;for(let ft=0;ft<st;ft++){let ot=Dt[ft];Mt(ot[2]+nt,ot[1]+nt,ot[0]+nt)}S=f+p*2,nt=k*S;for(let ft=0;ft<st;ft++){let ot=Dt[ft];Mt(ot[0]+nt,ot[1]+nt,ot[2]+nt)}}else{for(let S=0;S<st;S++){let nt=Dt[S];Mt(nt[2],nt[1],nt[0])}for(let S=0;S<st;S++){let nt=Dt[S];Mt(nt[0]+k*f,nt[1]+k*f,nt[2]+k*f)}}i.addGroup(et,s.length/3-et,0)}function N(){let et=s.length/3,S=0;lt(L,S),S+=L.length;for(let nt=0,ft=E.length;nt<ft;nt++){let ot=E[nt];lt(ot,S),S+=ot.length}i.addGroup(et,s.length/3-et,1)}function lt(et,S){let nt=et.length;for(;--nt>=0;){let ft=nt,ot=nt-1;ot<0&&(ot=et.length-1);for(let at=0,It=f+p*2;at<It;at++){let pt=k*at,Pt=k*(at+1),T=S+ft+pt,_=S+ot+pt,G=S+ot+Pt,K=S+ft+Pt;yt(T,_,G,K)}}}function vt(et,S,nt){c.push(et),c.push(S),c.push(nt)}function Mt(et,S,nt){Nt(et),Nt(S),Nt(nt);let ft=s.length/3,ot=x.generateTopUV(i,s,ft-3,ft-2,ft-1);Qt(ot[0]),Qt(ot[1]),Qt(ot[2])}function yt(et,S,nt,ft){Nt(et),Nt(S),Nt(ft),Nt(S),Nt(nt),Nt(ft);let ot=s.length/3,at=x.generateSideWallUV(i,s,ot-6,ot-3,ot-2,ot-1);Qt(at[0]),Qt(at[1]),Qt(at[3]),Qt(at[1]),Qt(at[2]),Qt(at[3])}function Nt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Qt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ix(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,t.options)}},Dx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new ht(r,o),new ht(a,c),new ht(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],A=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-h),new ht(u,1-m),new ht(g,1-A)]:[new ht(a,1-c),new ht(f,1-h),new ht(d,1-m),new ht(p,1-A)]}};function Ix(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pi=class n extends Rr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Si=class n extends ie{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,h=new I,u=new ht,d=new I,m=new I,g=new I,p=0,A=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,A=t[x+1].y-t[x].y,d.x=A*1,d.y=-p,d.z=A*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[x+1].x-t[x].x,A=t[x+1].y-t[x].y,d.x=A*1,d.y=-p,d.z=A*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let x=0;x<=e;x++){let v=i+x*f*s,w=Math.sin(v),C=Math.cos(v);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*w,h.y=t[M].y,h.z=t[M].x*C,o.push(h.x,h.y,h.z),u.x=x/e,u.y=M/(t.length-1),a.push(u.x,u.y);let B=c[3*M+0]*w,D=c[3*M+1],b=c[3*M+0]*C;l.push(B,D,b)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let w=v+x*t.length,C=w,M=w+t.length,B=w+t.length+1,D=w+1;r.push(C,M,D),r.push(B,D,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ta=class n extends Rr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},He=class n extends ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],m=[],g=[],p=[];for(let A=0;A<f;A++){let x=A*u-o;for(let v=0;v<l;v++){let w=v*h-r;m.push(w,-x,0),g.push(0,0,1),p.push(v/a),p.push(1-A/c)}}for(let A=0;A<c;A++)for(let x=0;x<a;x++){let v=x+l*A,w=x+l*(A+1),C=x+1+l*(A+1),M=x+1+l*A;d.push(v,w,M),d.push(w,C,M)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ci=class n extends ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new I,u=new I,d=[],m=[],g=[],p=[];for(let A=0;A<=i;A++){let x=[],v=A/i,w=0;A===0&&o===0?w=.5/e:A===i&&c===Math.PI&&(w=-.5/e);for(let C=0;C<=e;C++){let M=C/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+v*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(M+w,1-v),x.push(l++)}f.push(x)}for(let A=0;A<i;A++)for(let x=0;x<e;x++){let v=f[A][x+1],w=f[A][x],C=f[A+1][x],M=f[A+1][x+1];(A!==0||o>0)&&d.push(v,w,M),(A!==i-1||c<Math.PI)&&d.push(w,C,M)}this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nn=class n extends ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new I,h=new I,u=new I;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let g=m/s*r,p=d/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(g),h.y=(t+e*Math.cos(p))*Math.sin(g),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,p=(s+1)*(d-1)+m-1,A=(s+1)*(d-1)+m,x=(s+1)*d+m;o.push(g,p,x),o.push(p,A,x)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ls=class n extends ie{constructor(t=new Yo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ht,f=new I,h=[],u=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function g(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),x(),A()}function p(v){f=t.getPointAt(v/e,f);let w=o.normals[v],C=o.binormals[v];for(let M=0;M<=s;M++){let B=M/s*Math.PI*2,D=Math.sin(B),b=-Math.cos(B);c.x=b*w.x+D*C.x,c.y=b*w.y+D*C.y,c.z=b*w.z+D*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function A(){for(let v=1;v<=e;v++)for(let w=1;w<=s;w++){let C=(s+1)*(v-1)+(w-1),M=(s+1)*v+(w-1),B=(s+1)*v+w,D=(s+1)*(v-1)+w;m.push(C,M,D),m.push(M,B,D)}}function x(){for(let v=0;v<=e;v++)for(let w=0;w<=s;w++)l.x=v/e,l.y=w/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Sc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ke=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dc=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=WA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Rx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-i;break;case Sh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,c=2*i-e;break;case Sh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),g=m*m,p=g*m,A=-u*p+2*u*g-u*m,x=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,v=(-1-d)*p+(1.5+d)*g+.5*m,w=d*p-d*g;for(let C=0;C!==a;++C)r[C]=A*o[f+C]+x*o[l+C]+v*o[c+C]+w*o[h+C];return r}},Qc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},zc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pc(e,this.TimeBufferType),this.values=pc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pc(t.times,Array),values:pc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case wc:e=this.InterpolantFactoryMethodLinear;break;case mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return wc;case this.InterpolantFactoryMethodSmooth:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ue("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ue("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Rx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ue("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let g=e[h+m];if(g!==e[u+m]||g!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=wc;var ns=class extends Rn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=To;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Lc.prototype.ValueTypeName="color";var Uc=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Uc.prototype.ValueTypeName="number";var kc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Be.slerpFlat(r,0,o,l-a,o,l,c);return r}},ea=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Rn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=To;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Fc.prototype.ValueTypeName="vector";var gc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Oc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lp=new Oc,Lr=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,Nc=class extends Lr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=gc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=xr.get(o);h===void 0&&(h=[],xr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=_r("img");function c(){f(),e&&e(this);let h=xr.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}xr.delete(this),r.manager.itemEnd(t)}function l(h){f(),s&&s(h),gc.remove(`image:${t}`);let u=xr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gc.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var na=class extends Lr{constructor(t){super(t)}load(t,e,i,s){let r=new ln,o=new Nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ur=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ia=class extends Ur{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Eh=new oe,dA=new I,AA=new I,Hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;dA.setFromMatrixPosition(t.matrixWorld),e.position.copy(dA),AA.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(AA),e.updateMatrixWorld(),Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pA=new oe,_o=new I,Ch=new I,zh=class extends Hc{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_o.setFromMatrixPosition(t.matrixWorld),i.position.copy(_o),Ch.copy(i.position),Ch.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ch),i.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),pA.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pA,i.coordinateSystem,i.reversedDepth)}},ks=class extends Ur{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sa=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends Hc{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gc=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ou="\\[\\]\\.:\\/",Qx=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",zx="[^"+ou.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",au),Ux=/(WCOD+)?/.source.replace("WCOD",zx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Ox=new RegExp("^"+Lx+Ux+kx+Fx+"$"),Nx=["material","materials","bones","map"],Uh=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(t){let e=Ox.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Nx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Uh;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ME=new Float32Array(1);var mA=new oe,ra=class{constructor(t,e,i=0,s=1/0){this.ray=new Qo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mA.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mA),this}intersectObject(t,e=!0,i=[]){return kh(t,this,i,e),i.sort(gA),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,i,e);return i.sort(gA),i}};function gA(n,t){return n.distance-t.distance}function kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],t,e,!0)}}function cu(n,t,e,i){let s=Hx(i);switch(e){case Jh:return n*t;case ol:return n*t/s.components*s.byteLength;case al:return n*t/s.components*s.byteLength;case cl:return n*t*2/s.components*s.byteLength;case ll:return n*t*2/s.components*s.byteLength;case Kh:return n*t*3/s.components*s.byteLength;case Mn:return n*t*4/s.components*s.byteLength;case fl:return n*t*4/s.components*s.byteLength;case ca:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case Al:return Math.max(n,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(n,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Il:case Rl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zl:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hx(n){switch(n){case Kn:case Wh:return{byteLength:1,components:1};case Fr:case jh:case Ns:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case rs:case il:case Qn:return{byteLength:4,components:1};case Yh:case qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Ip(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qx(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];n.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,i2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,r2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,l2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v2=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,x2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,y2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,b2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C2="gl_FragColor = linearToOutputTexel( gl_FragColor );",B2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,S2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,k2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,H2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,G2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,q2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ew=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ow=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Aw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ww=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_w=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ew=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Iw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Uw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ow=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n4=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i4=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s4=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a4=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c4=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l4=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,f4=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h4=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u4=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d4=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,A4=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p4=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m4=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,g4=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v4=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x4=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w4=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y4=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b4=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M4=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E4=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,C4=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,B4=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P4=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:Jx,alphahash_pars_fragment:Kx,alphamap_fragment:Zx,alphamap_pars_fragment:$x,alphatest_fragment:t2,alphatest_pars_fragment:e2,aomap_fragment:n2,aomap_pars_fragment:i2,batching_pars_vertex:s2,batching_vertex:r2,begin_vertex:o2,beginnormal_vertex:a2,bsdfs:c2,iridescence_fragment:l2,bumpmap_pars_fragment:f2,clipping_planes_fragment:h2,clipping_planes_pars_fragment:u2,clipping_planes_pars_vertex:d2,clipping_planes_vertex:A2,color_fragment:p2,color_pars_fragment:m2,color_pars_vertex:g2,color_vertex:v2,common:x2,cube_uv_reflection_fragment:w2,defaultnormal_vertex:y2,displacementmap_pars_vertex:b2,displacementmap_vertex:M2,emissivemap_fragment:_2,emissivemap_pars_fragment:E2,colorspace_fragment:C2,colorspace_pars_fragment:B2,envmap_fragment:P2,envmap_common_pars_fragment:S2,envmap_pars_fragment:T2,envmap_pars_vertex:D2,envmap_physical_pars_fragment:H2,envmap_vertex:I2,fog_vertex:R2,fog_pars_vertex:Q2,fog_fragment:z2,fog_pars_fragment:L2,gradientmap_pars_fragment:U2,lightmap_pars_fragment:k2,lights_lambert_fragment:F2,lights_lambert_pars_fragment:O2,lights_pars_begin:N2,lights_toon_fragment:G2,lights_toon_pars_fragment:V2,lights_phong_fragment:X2,lights_phong_pars_fragment:W2,lights_physical_fragment:j2,lights_physical_pars_fragment:Y2,lights_fragment_begin:q2,lights_fragment_maps:J2,lights_fragment_end:K2,logdepthbuf_fragment:Z2,logdepthbuf_pars_fragment:$2,logdepthbuf_pars_vertex:tw,logdepthbuf_vertex:ew,map_fragment:nw,map_pars_fragment:iw,map_particle_fragment:sw,map_particle_pars_fragment:rw,metalnessmap_fragment:ow,metalnessmap_pars_fragment:aw,morphinstance_vertex:cw,morphcolor_vertex:lw,morphnormal_vertex:fw,morphtarget_pars_vertex:hw,morphtarget_vertex:uw,normal_fragment_begin:dw,normal_fragment_maps:Aw,normal_pars_fragment:pw,normal_pars_vertex:mw,normal_vertex:gw,normalmap_pars_fragment:vw,clearcoat_normal_fragment_begin:xw,clearcoat_normal_fragment_maps:ww,clearcoat_pars_fragment:yw,iridescence_pars_fragment:bw,opaque_fragment:Mw,packing:_w,premultiplied_alpha_fragment:Ew,project_vertex:Cw,dithering_fragment:Bw,dithering_pars_fragment:Pw,roughnessmap_fragment:Sw,roughnessmap_pars_fragment:Tw,shadowmap_pars_fragment:Dw,shadowmap_pars_vertex:Iw,shadowmap_vertex:Rw,shadowmask_pars_fragment:Qw,skinbase_vertex:zw,skinning_pars_vertex:Lw,skinning_vertex:Uw,skinnormal_vertex:kw,specularmap_fragment:Fw,specularmap_pars_fragment:Ow,tonemapping_fragment:Nw,tonemapping_pars_fragment:Hw,transmission_fragment:Gw,transmission_pars_fragment:Vw,uv_pars_fragment:Xw,uv_pars_vertex:Ww,uv_vertex:jw,worldpos_vertex:Yw,background_vert:qw,background_frag:Jw,backgroundCube_vert:Kw,backgroundCube_frag:Zw,cube_vert:$w,cube_frag:t4,depth_vert:e4,depth_frag:n4,distanceRGBA_vert:i4,distanceRGBA_frag:s4,equirect_vert:r4,equirect_frag:o4,linedashed_vert:a4,linedashed_frag:c4,meshbasic_vert:l4,meshbasic_frag:f4,meshlambert_vert:h4,meshlambert_frag:u4,meshmatcap_vert:d4,meshmatcap_frag:A4,meshnormal_vert:p4,meshnormal_frag:m4,meshphong_vert:g4,meshphong_frag:v4,meshphysical_vert:x4,meshphysical_frag:w4,meshtoon_vert:y4,meshtoon_frag:b4,points_vert:M4,points_frag:_4,shadow_vert:E4,shadow_frag:C4,sprite_vert:B4,sprite_frag:P4},Ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},hi={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ol={r:0,b:0,g:0},Vs=new pn,S4=new oe;function T4(n,t,e,i,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function m(v){let w=v.isScene===!0?v.background:null;return w&&w.isTexture&&(w=(v.backgroundBlurriness>0?e:t).get(w)),w}function g(v){let w=!1,C=m(v);C===null?A(a,c):C&&C.isColor&&(A(C,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,w){let C=m(w);C&&(C.isCubeTexture||C.mapping===oa)?(f===void 0&&(f=new Pe(new bn(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Gs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Vs.copy(w.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),f.material.uniforms.envMap.value=C,f.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(S4.makeRotationFromEuler(Vs)),f.material.toneMapped=ye.getTransfer(C.colorSpace)!==Se,(h!==C||u!==C.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=C,u=C.version,d=n.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Pe(new He(2,2),new Me({name:"BackgroundMaterial",uniforms:Gs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ye.getTransfer(C.colorSpace)!==Se,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||u!==C.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=C,u=C.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,w){v.getRGB(Ol,su(n)),i.buffers.color.setClear(Ol.r,Ol.g,Ol.b,w,o)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),c=w,A(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,A(a,c)},render:g,addToRenderList:p,dispose:x}}function D4(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(y,E,Q,F,R){let L=!1,z=h(F,Q,E);r!==z&&(r=z,l(r.object)),L=d(y,F,Q,R),L&&m(y,F,Q,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,w(y,E,Q,F),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function f(y){return n.deleteVertexArray(y)}function h(y,E,Q){let F=Q.wireframe===!0,R=i[y.id];R===void 0&&(R={},i[y.id]=R);let L=R[E.id];L===void 0&&(L={},R[E.id]=L);let z=L[F];return z===void 0&&(z=u(c()),L[F]=z),z}function u(y){let E=[],Q=[],F=[];for(let R=0;R<e;R++)E[R]=0,Q[R]=0,F[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:Q,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,E,Q,F){let R=r.attributes,L=E.attributes,z=0,k=Q.getAttributes();for(let O in k)if(k[O].location>=0){let $=R[O],ct=L[O];if(ct===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor)),$===void 0||$.attribute!==ct||ct&&$.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function m(y,E,Q,F){let R={},L=E.attributes,z=0,k=Q.getAttributes();for(let O in k)if(k[O].location>=0){let $=L[O];$===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let ct={};ct.attribute=$,$&&$.data&&(ct.data=$.data),R[O]=ct,z++}r.attributes=R,r.attributesNum=z,r.index=F}function g(){let y=r.newAttributes;for(let E=0,Q=y.length;E<Q;E++)y[E]=0}function p(y){A(y,0)}function A(y,E){let Q=r.newAttributes,F=r.enabledAttributes,R=r.attributeDivisors;Q[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),R[y]!==E&&(n.vertexAttribDivisor(y,E),R[y]=E)}function x(){let y=r.newAttributes,E=r.enabledAttributes;for(let Q=0,F=E.length;Q<F;Q++)E[Q]!==y[Q]&&(n.disableVertexAttribArray(Q),E[Q]=0)}function v(y,E,Q,F,R,L,z){z===!0?n.vertexAttribIPointer(y,E,Q,R,L):n.vertexAttribPointer(y,E,Q,F,R,L)}function w(y,E,Q,F){g();let R=F.attributes,L=Q.getAttributes(),z=E.defaultAttributeValues;for(let k in L){let O=L[k];if(O.location>=0){let q=R[k];if(q===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let $=q.normalized,ct=q.itemSize,wt=t.get(q);if(wt===void 0)continue;let Dt=wt.buffer,st=wt.type,Bt=wt.bytesPerElement,W=st===n.INT||st===n.UNSIGNED_INT||q.gpuType===il;if(q.isInterleavedBufferAttribute){let N=q.data,lt=N.stride,vt=q.offset;if(N.isInstancedInterleavedBuffer){for(let Mt=0;Mt<O.locationSize;Mt++)A(O.location+Mt,N.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Mt=0;Mt<O.locationSize;Mt++)p(O.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Mt=0;Mt<O.locationSize;Mt++)v(O.location+Mt,ct/O.locationSize,st,$,lt*Bt,(vt+ct/O.locationSize*Mt)*Bt,W)}else{if(q.isInstancedBufferAttribute){for(let N=0;N<O.locationSize;N++)A(O.location+N,q.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let N=0;N<O.locationSize;N++)p(O.location+N);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let N=0;N<O.locationSize;N++)v(O.location+N,ct/O.locationSize,st,$,ct*Bt,ct/O.locationSize*N*Bt,W)}}else if(z!==void 0){let $=z[k];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(O.location,$);break;case 3:n.vertexAttrib3fv(O.location,$);break;case 4:n.vertexAttrib4fv(O.location,$);break;default:n.vertexAttrib1fv(O.location,$)}}}}x()}function C(){D();for(let y in i){let E=i[y];for(let Q in E){let F=E[Q];for(let R in F)f(F[R].object),delete F[R];delete E[Q]}delete i[y]}}function M(y){if(i[y.id]===void 0)return;let E=i[y.id];for(let Q in E){let F=E[Q];for(let R in F)f(F[R].object),delete F[R];delete E[Q]}delete i[y.id]}function B(y){for(let E in i){let Q=i[E];if(Q[y.id]===void 0)continue;let F=Q[y.id];for(let R in F)f(F[R].object),delete F[R];delete Q[y.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function I4(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=f[g]*u[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function R4(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==Mn&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let D=B===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Kn&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Qn&&!D)}function c(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(re("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),A=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:A,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:w,vertexTextures:C,maxSamples:M}}function Q4(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,A=n.get(h);if(!s||m===null||m.length===0||r&&!p)r?f(null):l();else{let x=r?0:i,v=x*4,w=A.clippingState||null;c.value=w,w=f(m,u,v,d);for(let C=0;C!==v;++C)w[C]=e[C];A.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let A=d+g*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<A)&&(p=new Float32Array(A));for(let v=0,w=d;v!==g;++v,w+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function z4(n){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=Fs:a===el&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===el)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ec(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var os=4,fp=[.125,.215,.35,.446,.526,.582],Ws=20,L4=256,ua=new sa,hp=new Vt,lu=null,fu=0,hu=0,uu=!1,U4=new I,Hl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=U4}=r;lu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(lu,fu,hu),this._renderer.xr.enabled=uu,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ns,format:Mn,colorSpace:Rs,depthBuffer:!1},s=up(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=up(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=k4(r)),this._blurMaterial=O4(r,t,e),this._ggxMaterial=F4(r,t,e)}return s}_compileMaterial(t){let e=new Pe(new ie,t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,i,s,r){let c=new Ue(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(hp),h.toneMapping=Ti,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new bn,new sn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1})));let g=this._backgroundBox,p=g.material,A=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,A=!0):(p.color.copy(hp),A=!0);for(let v=0;v<6;v++){let w=v%3;w===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[v],r.y,r.z)):w===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[v]));let C=this._cubeSize;Hr(s,w*C,v>2?C:0,C,C),h.setRenderTarget(s),A&&h.render(g,c),h.render(t,c)}h.toneMapping=d,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Fs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Hr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ua)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-f*f),u=.05+l*.95,d=h*u,{_lodMax:m}=this,g=this._sizeLods[i],p=3*g*(i>m-os?i-m+os:0),A=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=m-e,Hr(r,p,A,3*g,2*g),s.setRenderTarget(r),s.render(a,ua),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-i,Hr(t,p,A,3*g,2*g),s.setRenderTarget(t),s.render(a,ua)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ue("blur direction must be either latitudinal or longitudinal!");let f=3,h=this._lodMeshes[s];h.material=l;let u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ws-1),g=r/m,p=isFinite(r)?1+Math.floor(f*g):Ws;p>Ws&&re(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ws}`);let A=[],x=0;for(let B=0;B<Ws;++B){let D=B/g,b=Math.exp(-D*D/2);A.push(b),B===0?x+=b:B<p&&(x+=2*b)}for(let B=0;B<A.length;B++)A[B]=A[B]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=A,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-i;let w=this._sizeLods[s],C=3*w*(s>v-os?s-v+os:0),M=4*(this._cubeSize-w);Hr(e,C,M,3*w,2*w),c.setRenderTarget(e),c.render(h,ua)}};function k4(n){let t=[],e=[],i=[],s=n,r=n-os+1+fp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-os?c=fp[o-n+os-1]:o===0&&(c=0),e.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,g=3,p=2,A=1,x=new Float32Array(g*m*d),v=new Float32Array(p*m*d),w=new Float32Array(A*m*d);for(let M=0;M<d;M++){let B=M%3*2/3-1,D=M>2?0:-1,b=[B,D,0,B+2/3,D,0,B+2/3,D+1,0,B,D,0,B+2/3,D+1,0,B,D+1,0];x.set(b,g*m*M),v.set(u,p*m*M);let y=[M,M,M,M,M,M];w.set(y,A*m*M)}let C=new ie;C.setAttribute("position",new Gt(x,g)),C.setAttribute("uv",new Gt(v,p)),C.setAttribute("faceIndex",new Gt(w,A)),i.push(new Pe(C,null)),s>os&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function up(n,t,e){let i=new ii(n,t,e);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function F4(n,t,e){return new Me({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L4,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function O4(n,t,e){let i=new Float32Array(Ws),s=new I(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dp(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Ap(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Vl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N4(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tl||c===el,f=c===Fs||c===Os;if(l||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hl(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Hl(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function H4(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Cr("WebGLRenderer: "+i+" extension not supported."),s}}}function G4(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(h){let u=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let x=d.array;g=d.version;for(let v=0,w=x.length;v<w;v+=3){let C=x[v+0],M=x[v+1],B=x[v+2];u.push(C,M,M,B,B,C)}}else if(m!==void 0){let x=m.array;g=m.version;for(let v=0,w=x.length/3-1;v<w;v+=3){let C=v+0,M=v+1,B=v+2;u.push(C,M,M,B,B,C)}}else return;let p=new(eu(u)?Lo:zo)(u,1);p.version=g;let A=r.get(h);A&&t.remove(A),r.set(h,p)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function V4(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let p=0;for(let A=0;A<m;A++)p+=d[A];e.update(p,i,1)}function h(u,d,m,g){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let A=0;A<u.length;A++)l(u[A]/o,d[A],g[A]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,m);let A=0;for(let x=0;x<m;x++)A+=d[x]*g[x];e.update(A,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function X4(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function W4(n,t,e){let i=new WeakMap,s=new pe;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let b=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let w=a.attributes.position.count*v,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*C*4*h),B=new Ro(M,w,C,h);B.type=Qn,B.needsUpdate=!0;let D=v*4;for(let y=0;y<h;y++){let E=p[y],Q=A[y],F=x[y],R=w*C*4*y;for(let L=0;L<E.count;L++){let z=L*D;d===!0&&(s.fromBufferAttribute(E,L),M[R+z+0]=s.x,M[R+z+1]=s.y,M[R+z+2]=s.z,M[R+z+3]=0),m===!0&&(s.fromBufferAttribute(Q,L),M[R+z+4]=s.x,M[R+z+5]=s.y,M[R+z+6]=s.z,M[R+z+7]=0),g===!0&&(s.fromBufferAttribute(F,L),M[R+z+8]=s.x,M[R+z+9]=s.y,M[R+z+10]=s.z,M[R+z+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:B,size:new ht(w,C)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function j4(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Rp=new ln,pp=new Oo(1,1),Qp=new Ro,zp=new Mc,Lp=new ko,mp=[],gp=[],vp=new Float32Array(16),xp=new Float32Array(9),wp=new Float32Array(4);function Vr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xl(n,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y4(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function J4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function K4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function Z4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),Ze(e,i)}}function $4(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;xp.set(i),n.uniformMatrix3fv(this.addr,!1,xp),Ze(e,i)}}function ty(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ke(e,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),Ze(e,i)}}function ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function ry(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pp.compareFunction=$h,r=pp):r=Rp,e.setTexture2D(t||r,s)}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Lp,s)}function uy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qp,s)}function dy(n){switch(n){case 5126:return Y4;case 35664:return q4;case 35665:return J4;case 35666:return K4;case 35674:return Z4;case 35675:return $4;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function Ay(n,t){n.uniform1fv(this.addr,t)}function py(n,t){let e=Vr(t,this.size,2);n.uniform2fv(this.addr,e)}function my(n,t){let e=Vr(t,this.size,3);n.uniform3fv(this.addr,e)}function gy(n,t){let e=Vr(t,this.size,4);n.uniform4fv(this.addr,e)}function vy(n,t){let e=Vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xy(n,t){let e=Vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wy(n,t){let e=Vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yy(n,t){n.uniform1iv(this.addr,t)}function by(n,t){n.uniform2iv(this.addr,t)}function My(n,t){n.uniform3iv(this.addr,t)}function _y(n,t){n.uniform4iv(this.addr,t)}function Ey(n,t){n.uniform1uiv(this.addr,t)}function Cy(n,t){n.uniform2uiv(this.addr,t)}function By(n,t){n.uniform3uiv(this.addr,t)}function Py(n,t){n.uniform4uiv(this.addr,t)}function Sy(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rp,r[o])}function Ty(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function Dy(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Lp,r[o])}function Iy(n,t,e){let i=this.cache,s=t.length,r=Xl(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qp,r[o])}function Ry(n){switch(n){case 5126:return Ay;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return xy;case 35676:return wy;case 5124:case 35670:return yy;case 35667:case 35671:return by;case 35668:case 35672:return My;case 35669:case 35673:return _y;case 5125:return Ey;case 36294:return Cy;case 36295:return By;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Iy}}var Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ry(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function yp(n,t){n.seq.push(t),n.map[t.id]=t}function Qy(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yp(e,l===void 0?new Au(a,n,t):new pu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new mu(a),yp(e,h)),e=h}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function bp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zy=37297,Ly=0;function Uy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Mp=new le;function ky(n){ye._getMatrix(Mp,ye.workingColorSpace,n);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case Do:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _p(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Uy(n.getShaderSource(t),a)}else return r}function Fy(n,t){let e=ky(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Oy(n,t){let e;switch(t){case kA:e="Linear";break;case FA:e="Reinhard";break;case OA:e="Cineon";break;case NA:e="ACESFilmic";break;case GA:e="AgX";break;case VA:e="Neutral";break;case HA:e="Custom";break;default:re("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new I;function Ny(){ye.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Gy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function da(n){return n!==""}function Ep(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(n){return n.replace(Xy,jy)}var Wy=new Map;function jy(n,t){let e=he[t];if(e===void 0){let i=Wy.get(t);if(i!==void 0)e=he[i],re('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gu(e)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(n){return n.replace(Yy,qy)}function qy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Ky(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function $y(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case LA:t="ENVMAP_BLENDING_MIX";break;case UA:t="ENVMAP_BLENDING_ADD";break}return t}function tb(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function eb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jy(e),l=Ky(e),f=Zy(e),h=$y(e),u=tb(e),d=Hy(e),m=Gy(r),g=s.createProgram(),p,A,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),p.length>0&&(p+=`
`),A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),A.length>0&&(A+=`
`)):(p=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),A=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?he.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Fy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),o=gu(o),o=Ep(o,e),o=Cp(o,e),a=gu(a),a=Ep(a,e),a=Cp(a,e),o=Bp(o),a=Bp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,A=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let v=x+p+o,w=x+A+a,C=bp(s,s.VERTEX_SHADER,v),M=bp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,C),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(E){if(n.debug.checkShaderErrors){let Q=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(C)||"",R=s.getShaderInfoLog(M)||"",L=Q.trim(),z=F.trim(),k=R.trim(),O=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,M);else{let $=_p(s,C,"vertex"),ct=_p(s,M,"fragment");ue("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+$+`
`+ct)}else L!==""?re("WebGLProgram: Program Info Log:",L):(z===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:O,programLog:L,vertexShader:{log:z,prefix:p},fragmentShader:{log:k,prefix:A}})}s.deleteShader(C),s.deleteShader(M),D=new Gr(s,g),b=Vy(s,g)}let D;this.getUniforms=function(){return D===void 0&&B(this),D};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,zy)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=M,this}var nb=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}};function ib(n,t,e,i,s,r,o){let a=new Sr,c=new vu,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,y,E,Q,F){let R=Q.fog,L=F.geometry,z=b.isMeshStandardMaterial?Q.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),O=k&&k.mapping===oa?k.image.height:null,q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&re("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=$!==void 0?$.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let Dt,st,Bt,W;if(q){let ve=hi[q];Dt=ve.vertexShader,st=ve.fragmentShader}else Dt=b.vertexShader,st=b.fragmentShader,c.update(b),Bt=c.getVertexShaderID(b),W=c.getFragmentShaderID(b);let N=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),vt=F.isInstancedMesh===!0,Mt=F.isBatchedMesh===!0,yt=!!b.map,Nt=!!b.matcap,Qt=!!k,et=!!b.aoMap,S=!!b.lightMap,nt=!!b.bumpMap,ft=!!b.normalMap,ot=!!b.displacementMap,at=!!b.emissiveMap,It=!!b.metalnessMap,pt=!!b.roughnessMap,Pt=b.anisotropy>0,T=b.clearcoat>0,_=b.dispersion>0,G=b.iridescence>0,K=b.sheen>0,it=b.transmission>0,J=Pt&&!!b.anisotropyMap,kt=T&&!!b.clearcoatMap,_t=T&&!!b.clearcoatNormalMap,At=T&&!!b.clearcoatRoughnessMap,bt=G&&!!b.iridescenceMap,rt=G&&!!b.iridescenceThicknessMap,dt=K&&!!b.sheenColorMap,Wt=K&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Tt=!!b.specularColorMap,$t=!!b.specularIntensityMap,U=it&&!!b.transmissionMap,Et=it&&!!b.thicknessMap,gt=!!b.gradientMap,xt=!!b.alphaMap,ut=b.alphaTest>0,tt=!!b.alphaHash,St=!!b.extensions,te=Ti;b.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(te=n.toneMapping);let _e={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:Dt,fragmentShader:st,defines:b.defines,customVertexShaderID:Bt,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&F._colorsTexture!==null,instancing:vt,instancingColor:vt&&F.instanceColor!==null,instancingMorph:vt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Rs,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:Nt,envMap:Qt,envMapMode:Qt&&k.mapping,envMapCubeUVHeight:O,aoMap:et,lightMap:S,bumpMap:nt,normalMap:ft,displacementMap:u&&ot,emissiveMap:at,normalMapObjectSpace:ft&&b.normalMapType===YA,normalMapTangentSpace:ft&&b.normalMapType===Zh,metalnessMap:It,roughnessMap:pt,anisotropy:Pt,anisotropyMap:J,clearcoat:T,clearcoatMap:kt,clearcoatNormalMap:_t,clearcoatRoughnessMap:At,dispersion:_,iridescence:G,iridescenceMap:bt,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:dt,sheenRoughnessMap:Wt,specularMap:jt,specularColorMap:Tt,specularIntensityMap:$t,transmission:it,transmissionMap:U,thicknessMap:Et,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:ut,alphaHash:tt,combine:b.combine,mapUv:yt&&g(b.map.channel),aoMapUv:et&&g(b.aoMap.channel),lightMapUv:S&&g(b.lightMap.channel),bumpMapUv:nt&&g(b.bumpMap.channel),normalMapUv:ft&&g(b.normalMap.channel),displacementMapUv:ot&&g(b.displacementMap.channel),emissiveMapUv:at&&g(b.emissiveMap.channel),metalnessMapUv:It&&g(b.metalnessMap.channel),roughnessMapUv:pt&&g(b.roughnessMap.channel),anisotropyMapUv:J&&g(b.anisotropyMap.channel),clearcoatMapUv:kt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&g(b.sheenRoughnessMap.channel),specularMapUv:jt&&g(b.specularMap.channel),specularColorMapUv:Tt&&g(b.specularColorMap.channel),specularIntensityMapUv:$t&&g(b.specularIntensityMap.channel),transmissionMapUv:U&&g(b.transmissionMap.channel),thicknessMapUv:Et&&g(b.thicknessMap.channel),alphaMapUv:xt&&g(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ft||Pt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(yt||xt),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&ye.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&ye.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xe,flipSided:b.side===Ye,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:St&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&b.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function A(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(x(y,b),v(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function v(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function w(b){let y=m[b.type],E;if(y){let Q=hi[y];E=Fl.clone(Q.uniforms)}else E=b.uniforms;return E}function C(b,y){let E;for(let Q=0,F=f.length;Q<F;Q++){let R=f[Q];if(R.cacheKey===y){E=R,++E.usedTimes;break}}return E===void 0&&(E=new eb(n,y,b,r),f.push(E)),E}function M(b){if(--b.usedTimes===0){let y=f.indexOf(b);f[y]=f[f.length-1],f.pop(),b.destroy()}}function B(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:A,getUniforms:w,acquireProgram:C,releaseProgram:M,releaseShaderCache:B,programs:f,dispose:D}}function sb(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Sp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,m,g,p){let A=n[t];return A===void 0?(A={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},n[t]=A):(A.id=h.id,A.object=h,A.geometry=u,A.material=d,A.groupOrder=m,A.renderOrder=h.renderOrder,A.z=g,A.group=p),t++,A}function a(h,u,d,m,g,p){let A=o(h,u,d,m,g,p);d.transmission>0?i.push(A):d.transparent===!0?s.push(A):e.push(A)}function c(h,u,d,m,g,p){let A=o(h,u,d,m,g,p);d.transmission>0?i.unshift(A):d.transparent===!0?s.unshift(A):e.unshift(A)}function l(h,u){e.length>1&&e.sort(h||rb),i.length>1&&i.sort(u||Sp),s.length>1&&s.sort(u||Sp)}function f(){for(let h=t,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function ob(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Tp,n.set(i,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ab(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Vt};break;case"SpotLight":e={position:new I,direction:new I,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function cb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lb=0;function fb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hb(n){let t=new ab,e=cb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new oe,o=new oe;function a(l){let f=0,h=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,g=0,p=0,A=0,x=0,v=0,w=0,C=0,M=0,B=0;l.sort(fb);for(let b=0,y=l.length;b<y;b++){let E=l[b],Q=E.color,F=E.intensity,R=E.distance,L=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=Q.r*F,h+=Q.g*F,u+=Q.b*F;else if(E.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(E.sh.coefficients[z],F);B++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=L,i.directionalShadowMatrix[d]=E.shadow.matrix,x++}i.directional[d]=z,d++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(Q).multiplyScalar(F),z.distance=R,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,i.spot[g]=z;let k=E.shadow;if(E.map&&(i.spotLightMap[C]=E.map,C++,k.updateMatrices(E),E.castShadow&&M++),i.spotLightMatrix[g]=k.matrix,E.castShadow){let O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[g]=O,i.spotShadowMap[g]=L,w++}g++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(Q).multiplyScalar(F),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),i.rectArea[p]=z,p++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let k=E.shadow,O=e.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=E.shadow.matrix,v++}i.point[m]=z,m++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(F),z.groundColor.copy(E.groundColor).multiplyScalar(F),i.hemi[A]=z,A++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==g||D.rectAreaLength!==p||D.hemiLength!==A||D.numDirectionalShadows!==x||D.numPointShadows!==v||D.numSpotShadows!==w||D.numSpotMaps!==C||D.numLightProbes!==B)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=A,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=w+C-M,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=B,D.directionalLength=d,D.pointLength=m,D.spotLength=g,D.rectAreaLength=p,D.hemiLength=A,D.numDirectionalShadows=x,D.numPointShadows=v,D.numSpotShadows=w,D.numSpotMaps=C,D.numLightProbes=B,i.version=lb++)}function c(l,f){let h=0,u=0,d=0,m=0,g=0,p=f.matrixWorldInverse;for(let A=0,x=l.length;A<x;A++){let v=l[A];if(v.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(v.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let w=i.rectArea[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Dp(n){let t=new hb(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ub(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dp(n),t.set(s,[a])):r>=o.length?(a=new Dp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ab=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pb(n,t,e){let i=new Ir,s=new ht,r=new ht,o=new pe,a=new Dc({depthPacking:jA}),c=new Ic,l={},f=e.maxTextureSize,h={[Ei]:Ye,[Ye]:Ei,[xe]:xe},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:db,fragmentShader:Ab}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ie;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let A=this.type;this.render=function(M,B,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let b=n.getRenderTarget(),y=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(fi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let F=A!==li&&this.type===li,R=A===li&&this.type!==li;for(let L=0,z=M.length;L<z;L++){let k=M[L],O=k.shadow;if(O===void 0){re("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();if(s.multiply(q),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/q.y),s.y=r.y*q.y,O.mapSize.y=r.y)),O.map===null||F===!0||R===!0){let ct=this.type!==li?{minFilter:cn,magFilter:cn}:{};O.map!==null&&O.map.dispose(),O.map=new ii(s.x,s.y,ct),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let $=O.getViewportCount();for(let ct=0;ct<$;ct++){let wt=O.getViewport(ct);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),Q.viewport(o),O.updateMatrices(k,ct),i=O.getFrustum(),w(B,D,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===li&&x(O,D),O.needsUpdate=!1}A=this.type,p.needsUpdate=!1,n.setRenderTarget(b,y,E)};function x(M,B){let D=t.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ii(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(B,null,D,u,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(B,null,D,d,g,null)}function v(M,B,D,b){let y=null,E=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)y=E;else if(y=D.isPointLight===!0?c:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let Q=y.uuid,F=B.uuid,R=l[Q];R===void 0&&(R={},l[Q]=R);let L=R[F];L===void 0&&(L=y.clone(),R[F]=L,B.addEventListener("dispose",C)),y=L}if(y.visible=B.visible,y.wireframe=B.wireframe,b===li?y.side=B.shadowSide!==null?B.shadowSide:B.side:y.side=B.shadowSide!==null?B.shadowSide:h[B.side],y.alphaMap=B.alphaMap,y.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,y.map=B.map,y.clipShadows=B.clipShadows,y.clippingPlanes=B.clippingPlanes,y.clipIntersection=B.clipIntersection,y.displacementMap=B.displacementMap,y.displacementScale=B.displacementScale,y.displacementBias=B.displacementBias,y.wireframeLinewidth=B.wireframeLinewidth,y.linewidth=B.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Q=n.properties.get(y);Q.light=D}return y}function w(M,B,D,b,y){if(M.visible===!1)return;if(M.layers.test(B.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===li)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let F=t.update(M),R=M.material;if(Array.isArray(R)){let L=F.groups;for(let z=0,k=L.length;z<k;z++){let O=L[z],q=R[O.materialIndex];if(q&&q.visible){let $=v(M,q,b,y);M.onBeforeShadow(n,M,B,D,F,$,O),n.renderBufferDirect(D,null,F,$,M,O),M.onAfterShadow(n,M,B,D,F,$,O)}}}else if(R.visible){let L=v(M,R,b,y);M.onBeforeShadow(n,M,B,D,F,L,null),n.renderBufferDirect(D,null,F,L,M,null),M.onAfterShadow(n,M,B,D,F,L,null)}}let Q=M.children;for(let F=0,R=Q.length;F<R;F++)w(Q[F],B,D,b,y)}function C(M){M.target.removeEventListener("dispose",C);for(let D in l){let b=l[D],y=M.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var mb={[jc]:Yc,[qc]:Zc,[Jc]:$c,[Is]:Kc,[Yc]:jc,[Zc]:qc,[$c]:Jc,[Kc]:Is};function gb(n,t){function e(){let U=!1,Et=new pe,gt=null,xt=new pe(0,0,0,0);return{setMask:function(ut){gt!==ut&&!U&&(n.colorMask(ut,ut,ut,ut),gt=ut)},setLocked:function(ut){U=ut},setClear:function(ut,tt,St,te,_e){_e===!0&&(ut*=te,tt*=te,St*=te),Et.set(ut,tt,St,te),xt.equals(Et)===!1&&(n.clearColor(ut,tt,St,te),xt.copy(Et))},reset:function(){U=!1,gt=null,xt.set(-1,0,0,0)}}}function i(){let U=!1,Et=!1,gt=null,xt=null,ut=null;return{setReversed:function(tt){if(Et!==tt){let St=t.get("EXT_clip_control");tt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),Et=tt;let te=ut;ut=null,this.setClear(te)}},getReversed:function(){return Et},setTest:function(tt){tt?N(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(tt){gt!==tt&&!U&&(n.depthMask(tt),gt=tt)},setFunc:function(tt){if(Et&&(tt=mb[tt]),xt!==tt){switch(tt){case jc:n.depthFunc(n.NEVER);break;case Yc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case Jc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case $c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){ut!==tt&&(Et&&(tt=1-tt),n.clearDepth(tt),ut=tt)},reset:function(){U=!1,gt=null,xt=null,ut=null,Et=!1}}}function s(){let U=!1,Et=null,gt=null,xt=null,ut=null,tt=null,St=null,te=null,_e=null;return{setTest:function(ve){U||(ve?N(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(ve){Et!==ve&&!U&&(n.stencilMask(ve),Et=ve)},setFunc:function(ve,rn,We){(gt!==ve||xt!==rn||ut!==We)&&(n.stencilFunc(ve,rn,We),gt=ve,xt=rn,ut=We)},setOp:function(ve,rn,We){(tt!==ve||St!==rn||te!==We)&&(n.stencilOp(ve,rn,We),tt=ve,St=rn,te=We)},setLocked:function(ve){U=ve},setClear:function(ve){_e!==ve&&(n.clearStencil(ve),_e=ve)},reset:function(){U=!1,Et=null,gt=null,xt=null,ut=null,tt=null,St=null,te=null,_e=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,A=null,x=null,v=null,w=null,C=null,M=null,B=new Vt(0,0,0),D=0,b=!1,y=null,E=null,Q=null,F=null,R=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=k>=2);let q=null,$={},ct=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Dt=new pe().fromArray(ct),st=new pe().fromArray(wt);function Bt(U,Et,gt,xt){let ut=new Uint8Array(4),tt=n.createTexture();n.bindTexture(U,tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<gt;St++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(Et+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return tt}let W={};W[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(Is),nt(!1),ft(Fh),N(n.CULL_FACE),et(fi);function N(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function lt(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function vt(U,Et){return h[U]!==Et?(n.bindFramebuffer(U,Et),h[U]=Et,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Et),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Mt(U,Et){let gt=d,xt=!1;if(U){gt=u.get(Et),gt===void 0&&(gt=[],u.set(Et,gt));let ut=U.textures;if(gt.length!==ut.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,St=ut.length;tt<St;tt++)gt[tt]=n.COLOR_ATTACHMENT0+tt;gt.length=ut.length,xt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(gt)}function yt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Nt={[Ji]:n.FUNC_ADD,[wA]:n.FUNC_SUBTRACT,[yA]:n.FUNC_REVERSE_SUBTRACT};Nt[bA]=n.MIN,Nt[MA]=n.MAX;let Qt={[_A]:n.ZERO,[Wc]:n.ONE,[EA]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[DA]:n.SRC_ALPHA_SATURATE,[SA]:n.DST_COLOR,[BA]:n.DST_ALPHA,[CA]:n.ONE_MINUS_SRC_COLOR,[br]:n.ONE_MINUS_SRC_ALPHA,[TA]:n.ONE_MINUS_DST_COLOR,[PA]:n.ONE_MINUS_DST_ALPHA,[IA]:n.CONSTANT_COLOR,[RA]:n.ONE_MINUS_CONSTANT_COLOR,[QA]:n.CONSTANT_ALPHA,[zA]:n.ONE_MINUS_CONSTANT_ALPHA};function et(U,Et,gt,xt,ut,tt,St,te,_e,ve){if(U===fi){g===!0&&(lt(n.BLEND),g=!1);return}if(g===!1&&(N(n.BLEND),g=!0),U!==Xc){if(U!==p||ve!==b){if((A!==Ji||w!==Ji)&&(n.blendEquation(n.FUNC_ADD),A=Ji,w=Ji),ve)switch(U){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",U);break}else switch(U){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",U);break}x=null,v=null,C=null,M=null,B.set(0,0,0),D=0,p=U,b=ve}return}ut=ut||Et,tt=tt||gt,St=St||xt,(Et!==A||ut!==w)&&(n.blendEquationSeparate(Nt[Et],Nt[ut]),A=Et,w=ut),(gt!==x||xt!==v||tt!==C||St!==M)&&(n.blendFuncSeparate(Qt[gt],Qt[xt],Qt[tt],Qt[St]),x=gt,v=xt,C=tt,M=St),(te.equals(B)===!1||_e!==D)&&(n.blendColor(te.r,te.g,te.b,_e),B.copy(te),D=_e),p=U,b=!1}function S(U,Et){U.side===xe?lt(n.CULL_FACE):N(n.CULL_FACE);let gt=U.side===Ye;Et&&(gt=!gt),nt(gt),U.blending===Ds&&U.transparent===!1?et(fi):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function ft(U){U!==vA?(N(n.CULL_FACE),U!==E&&(U===Fh?n.cullFace(n.BACK):U===xA?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),E=U}function ot(U){U!==Q&&(z&&n.lineWidth(U),Q=U)}function at(U,Et,gt){U?(N(n.POLYGON_OFFSET_FILL),(F!==Et||R!==gt)&&(n.polygonOffset(Et,gt),F=Et,R=gt)):lt(n.POLYGON_OFFSET_FILL)}function It(U){U?N(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function pt(U){U===void 0&&(U=n.TEXTURE0+L-1),q!==U&&(n.activeTexture(U),q=U)}function Pt(U,Et,gt){gt===void 0&&(q===null?gt=n.TEXTURE0+L-1:gt=q);let xt=$[gt];xt===void 0&&(xt={type:void 0,texture:void 0},$[gt]=xt),(xt.type!==U||xt.texture!==Et)&&(q!==gt&&(n.activeTexture(gt),q=gt),n.bindTexture(U,Et||W[U]),xt.type=U,xt.texture=Et)}function T(){let U=$[q];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function K(){try{n.texSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function it(){try{n.texSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function _t(){try{n.texStorage2D(...arguments)}catch(U){U("WebGLState:",U)}}function At(){try{n.texStorage3D(...arguments)}catch(U){U("WebGLState:",U)}}function bt(){try{n.texImage2D(...arguments)}catch(U){U("WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){U("WebGLState:",U)}}function dt(U){Dt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Dt.copy(U))}function Wt(U){st.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function jt(U,Et){let gt=l.get(Et);gt===void 0&&(gt=new WeakMap,l.set(Et,gt));let xt=gt.get(U);xt===void 0&&(xt=n.getUniformBlockIndex(Et,U.name),gt.set(U,xt))}function Tt(U,Et){let xt=l.get(Et).get(U);c.get(Et)!==xt&&(n.uniformBlockBinding(Et,xt,U.__bindingPointIndex),c.set(Et,xt))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},q=null,$={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,A=null,x=null,v=null,w=null,C=null,M=null,B=new Vt(0,0,0),D=0,b=!1,y=null,E=null,Q=null,F=null,R=null,Dt.set(0,0,n.canvas.width,n.canvas.height),st.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:lt,bindFramebuffer:vt,drawBuffers:Mt,useProgram:yt,setBlending:et,setMaterial:S,setFlipSided:nt,setCullFace:ft,setLineWidth:ot,setPolygonOffset:at,setScissorTest:It,activeTexture:pt,bindTexture:Pt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:G,texImage2D:bt,texImage3D:rt,updateUBOMapping:jt,uniformBlockBinding:Tt,texStorage2D:_t,texStorage3D:At,texSubImage2D:K,texSubImage3D:it,compressedTexSubImage2D:J,compressedTexSubImage3D:kt,scissor:dt,viewport:Wt,reset:$t}}function vb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return d?new OffscreenCanvas(T,_):_r("canvas")}function g(T,_,G){let K=1,it=Pt(T);if((it.width>G||it.height>G)&&(K=G/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(K*it.width),kt=Math.floor(K*it.height);h===void 0&&(h=m(J,kt));let _t=_?m(J,kt):h;return _t.width=J,_t.height=kt,_t.getContext("2d").drawImage(T,0,0,J,kt),re("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+J+"x"+kt+")."),_t}else return"data"in T&&re("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function p(T){return T.generateMipmaps}function A(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,_,G,K,it=!1){if(T!==null){if(n[T]!==void 0)return n[T];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=_;if(_===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),_===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),_===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),_===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let kt=it?Do:ye.getTransfer(K);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=kt===Se?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function w(T,_){let G;return T?_===null||_===rs||_===Or?G=n.DEPTH24_STENCIL8:_===Qn?G=n.DEPTH32F_STENCIL8:_===Fr&&(G=n.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===rs||_===Or?G=n.DEPTH_COMPONENT24:_===Qn?G=n.DEPTH_COMPONENT32F:_===Fr&&(G=n.DEPTH_COMPONENT16),G}function C(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Dn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function M(T){let _=T.target;_.removeEventListener("dispose",M),D(_),_.isVideoTexture&&f.delete(_)}function B(T){let _=T.target;_.removeEventListener("dispose",B),y(_)}function D(T){let _=i.get(T);if(_.__webglInit===void 0)return;let G=T.source,K=u.get(G);if(K){let it=K[_.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(T),Object.keys(K).length===0&&u.delete(G)}i.remove(T)}function b(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let G=T.source,K=u.get(G);delete K[_.__cacheKey],o.memory.textures--}function y(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let it=0;it<_.__webglFramebuffer[K].length;it++)n.deleteFramebuffer(_.__webglFramebuffer[K][it]);else n.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)n.deleteFramebuffer(_.__webglFramebuffer[K]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=T.textures;for(let K=0,it=G.length;K<it;K++){let J=i.get(G[K]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(G[K])}i.remove(T)}let E=0;function Q(){E=0}function F(){let T=E;return T>=s.maxTextures&&re("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),E+=1,T}function R(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function L(T,_){let G=i.get(T);if(T.isVideoTexture&&It(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let K=T.image;if(K===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,T,_);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+_)}function z(T,_){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){W(G,T,_);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+_)}function k(T,_){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){W(G,T,_);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+_)}function O(T,_){let G=i.get(T);if(T.version>0&&G.__version!==T.version){N(G,T,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+_)}let q={[Ki]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[xc]:n.MIRRORED_REPEAT},$={[cn]:n.NEAREST,[XA]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},ct={[qA]:n.NEVER,[ep]:n.ALWAYS,[JA]:n.LESS,[$h]:n.LEQUAL,[KA]:n.EQUAL,[tp]:n.GEQUAL,[ZA]:n.GREATER,[$A]:n.NOTEQUAL};function wt(T,_){if(_.type===Qn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Dn||_.magFilter===nl||_.magFilter===aa||_.magFilter===ss||_.minFilter===Dn||_.minFilter===nl||_.minFilter===aa||_.minFilter===ss)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,q[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,q[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,q[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,$[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,$[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ct[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===cn||_.minFilter!==aa&&_.minFilter!==ss||_.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Dt(T,_){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",M));let K=_.source,it=u.get(K);it===void 0&&(it={},u.set(K,it));let J=R(_);if(J!==T.__cacheKey){it[J]===void 0&&(it[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[J].usedTimes++;let kt=it[T.__cacheKey];kt!==void 0&&(it[T.__cacheKey].usedTimes--,kt.usedTimes===0&&b(_)),T.__cacheKey=J,T.__webglTexture=it[J].texture}return G}function st(T,_,G){return Math.floor(Math.floor(T/G)/_)}function Bt(T,_,G,K){let J=T.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,G,K,_.data);else{J.sort((rt,dt)=>rt.start-dt.start);let kt=0;for(let rt=1;rt<J.length;rt++){let dt=J[kt],Wt=J[rt],jt=dt.start+dt.count,Tt=st(Wt.start,_.width,4),$t=st(dt.start,_.width,4);Wt.start<=jt+1&&Tt===$t&&st(Wt.start+Wt.count-1,_.width,4)===Tt?dt.count=Math.max(dt.count,Wt.start+Wt.count-dt.start):(++kt,J[kt]=Wt)}J.length=kt+1;let _t=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let rt=0,dt=J.length;rt<dt;rt++){let Wt=J[rt],jt=Math.floor(Wt.start/4),Tt=Math.ceil(Wt.count/4),$t=jt%_.width,U=Math.floor(jt/_.width),Et=Tt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,$t,U,Et,gt,G,K,_.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function W(T,_,G){let K=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=n.TEXTURE_3D);let it=Dt(T,_),J=_.source;e.bindTexture(K,T.__webglTexture,n.TEXTURE0+G);let kt=i.get(J);if(J.version!==kt.__version||it===!0){e.activeTexture(n.TEXTURE0+G);let _t=ye.getPrimaries(ye.workingColorSpace),At=_.colorSpace===Di?null:ye.getPrimaries(_.colorSpace),bt=_.colorSpace===Di||_t===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let rt=g(_.image,!1,s.maxTextureSize);rt=pt(_,rt);let dt=r.convert(_.format,_.colorSpace),Wt=r.convert(_.type),jt=v(_.internalFormat,dt,Wt,_.colorSpace,_.isVideoTexture);wt(K,_);let Tt,$t=_.mipmaps,U=_.isVideoTexture!==!0,Et=kt.__version===void 0||it===!0,gt=J.dataReady,xt=C(_,rt);if(_.isDepthTexture)jt=w(_.format===Nr,_.type),Et&&(U?e.texStorage2D(n.TEXTURE_2D,1,jt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,jt,rt.width,rt.height,0,dt,Wt,null));else if(_.isDataTexture)if($t.length>0){U&&Et&&e.texStorage2D(n.TEXTURE_2D,xt,jt,$t[0].width,$t[0].height);for(let ut=0,tt=$t.length;ut<tt;ut++)Tt=$t[ut],U?gt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,dt,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,jt,Tt.width,Tt.height,0,dt,Wt,Tt.data);_.generateMipmaps=!1}else U?(Et&&e.texStorage2D(n.TEXTURE_2D,xt,jt,rt.width,rt.height),gt&&Bt(_,rt,dt,Wt)):e.texImage2D(n.TEXTURE_2D,0,jt,rt.width,rt.height,0,dt,Wt,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,jt,$t[0].width,$t[0].height,rt.depth);for(let ut=0,tt=$t.length;ut<tt;ut++)if(Tt=$t[ut],_.format!==Mn)if(dt!==null)if(U){if(gt)if(_.layerUpdates.size>0){let St=cu(Tt.width,Tt.height,_.format,_.type);for(let te of _.layerUpdates){let _e=Tt.data.subarray(te*St/Tt.data.BYTES_PER_ELEMENT,(te+1)*St/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,te,Tt.width,Tt.height,1,dt,_e)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,rt.depth,dt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,jt,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,Tt.width,Tt.height,rt.depth,dt,Wt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,jt,Tt.width,Tt.height,rt.depth,0,dt,Wt,Tt.data)}else{U&&Et&&e.texStorage2D(n.TEXTURE_2D,xt,jt,$t[0].width,$t[0].height);for(let ut=0,tt=$t.length;ut<tt;ut++)Tt=$t[ut],_.format!==Mn?dt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,dt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,jt,Tt.width,Tt.height,0,Tt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Tt.width,Tt.height,dt,Wt,Tt.data):e.texImage2D(n.TEXTURE_2D,ut,jt,Tt.width,Tt.height,0,dt,Wt,Tt.data)}else if(_.isDataArrayTexture)if(U){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,jt,rt.width,rt.height,rt.depth),gt)if(_.layerUpdates.size>0){let ut=cu(rt.width,rt.height,_.format,_.type);for(let tt of _.layerUpdates){let St=rt.data.subarray(tt*ut/rt.data.BYTES_PER_ELEMENT,(tt+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,dt,Wt,St)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,Wt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,rt.width,rt.height,rt.depth,0,dt,Wt,rt.data);else if(_.isData3DTexture)U?(Et&&e.texStorage3D(n.TEXTURE_3D,xt,jt,rt.width,rt.height,rt.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,Wt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,jt,rt.width,rt.height,rt.depth,0,dt,Wt,rt.data);else if(_.isFramebufferTexture){if(Et)if(U)e.texStorage2D(n.TEXTURE_2D,xt,jt,rt.width,rt.height);else{let ut=rt.width,tt=rt.height;for(let St=0;St<xt;St++)e.texImage2D(n.TEXTURE_2D,St,jt,ut,tt,0,dt,Wt,null),ut>>=1,tt>>=1}}else if($t.length>0){if(U&&Et){let ut=Pt($t[0]);e.texStorage2D(n.TEXTURE_2D,xt,jt,ut.width,ut.height)}for(let ut=0,tt=$t.length;ut<tt;ut++)Tt=$t[ut],U?gt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,dt,Wt,Tt):e.texImage2D(n.TEXTURE_2D,ut,jt,dt,Wt,Tt);_.generateMipmaps=!1}else if(U){if(Et){let ut=Pt(rt);e.texStorage2D(n.TEXTURE_2D,xt,jt,ut.width,ut.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Wt,rt)}else e.texImage2D(n.TEXTURE_2D,0,jt,dt,Wt,rt);p(_)&&A(K),kt.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function N(T,_,G){if(_.image.length!==6)return;let K=Dt(T,_),it=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+G);let J=i.get(it);if(it.version!==J.__version||K===!0){e.activeTexture(n.TEXTURE0+G);let kt=ye.getPrimaries(ye.workingColorSpace),_t=_.colorSpace===Di?null:ye.getPrimaries(_.colorSpace),At=_.colorSpace===Di||kt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let bt=_.isCompressedTexture||_.image[0].isCompressedTexture,rt=_.image[0]&&_.image[0].isDataTexture,dt=[];for(let tt=0;tt<6;tt++)!bt&&!rt?dt[tt]=g(_.image[tt],!0,s.maxCubemapSize):dt[tt]=rt?_.image[tt].image:_.image[tt],dt[tt]=pt(_,dt[tt]);let Wt=dt[0],jt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),$t=v(_.internalFormat,jt,Tt,_.colorSpace),U=_.isVideoTexture!==!0,Et=J.__version===void 0||K===!0,gt=it.dataReady,xt=C(_,Wt);wt(n.TEXTURE_CUBE_MAP,_);let ut;if(bt){U&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,$t,Wt.width,Wt.height);for(let tt=0;tt<6;tt++){ut=dt[tt].mipmaps;for(let St=0;St<ut.length;St++){let te=ut[St];_.format!==Mn?jt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,te.width,te.height,jt,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,$t,te.width,te.height,0,te.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,te.width,te.height,jt,Tt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,$t,te.width,te.height,0,jt,Tt,te.data)}}}else{if(ut=_.mipmaps,U&&Et){ut.length>0&&xt++;let tt=Pt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,$t,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,dt[tt].width,dt[tt].height,jt,Tt,dt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,dt[tt].width,dt[tt].height,0,jt,Tt,dt[tt].data);for(let St=0;St<ut.length;St++){let _e=ut[St].image[tt].image;U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,_e.width,_e.height,jt,Tt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,$t,_e.width,_e.height,0,jt,Tt,_e.data)}}else{U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,jt,Tt,dt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,jt,Tt,dt[tt]);for(let St=0;St<ut.length;St++){let te=ut[St];U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,jt,Tt,te.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,$t,jt,Tt,te.image[tt])}}}p(_)&&A(n.TEXTURE_CUBE_MAP),J.__version=it.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function lt(T,_,G,K,it,J){let kt=r.convert(G.format,G.colorSpace),_t=r.convert(G.type),At=v(G.internalFormat,kt,_t,G.colorSpace),bt=i.get(_),rt=i.get(G);if(rt.__renderTarget=_,!bt.__hasExternalTextures){let dt=Math.max(1,_.width>>J),Wt=Math.max(1,_.height>>J);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,J,At,dt,Wt,_.depth,0,kt,_t,null):e.texImage2D(it,J,At,dt,Wt,0,kt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,it,rt.__webglTexture,0,ot(_)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,it,rt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(T,_,G){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let K=_.depthTexture,it=K&&K.isDepthTexture?K.type:null,J=w(_.stencilBuffer,it),kt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=ot(_);at(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,J,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,T)}else{let K=_.textures;for(let it=0;it<K.length;it++){let J=K[it],kt=r.convert(J.format,J.colorSpace),_t=r.convert(J.type),At=v(J.internalFormat,kt,_t,J.colorSpace),bt=ot(_);G&&at(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,At,_.width,_.height):at(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,At,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,At,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),L(_.depthTexture,0);let it=K.__webglTexture,J=ot(_);if(_.depthTexture.format===Mr)at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(_.depthTexture.format===Nr)at(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function yt(T){let _=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let it=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),_.__depthDisposeCallback=it}_.__boundDepthTexture=K}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=T.texture.mipmaps;K&&K.length>0?Mt(_.__webglFramebuffer[0],T):Mt(_.__webglFramebuffer,T)}else if(G){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=n.createRenderbuffer(),vt(_.__webglDepthbuffer[K],T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,J)}}else{let K=T.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),vt(_.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(T,_,G){let K=i.get(T);_!==void 0&&lt(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&yt(T)}function Qt(T){let _=T.texture,G=i.get(T),K=i.get(_);T.addEventListener("dispose",B);let it=T.textures,J=T.isWebGLCubeRenderTarget===!0,kt=it.length>1;if(kt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=_.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[_t]=[];for(let At=0;At<_.mipmaps.length;At++)G.__webglFramebuffer[_t][At]=n.createFramebuffer()}else G.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let _t=0;_t<_.mipmaps.length;_t++)G.__webglFramebuffer[_t]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(kt)for(let _t=0,At=it.length;_t<At;_t++){let bt=i.get(it[_t]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&at(T)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){let At=it[_t];G.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[_t]);let bt=r.convert(At.format,At.colorSpace),rt=r.convert(At.type),dt=v(At.internalFormat,bt,rt,At.colorSpace,T.isXRRenderTarget===!0),Wt=ot(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,G.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),wt(n.TEXTURE_CUBE_MAP,_);for(let _t=0;_t<6;_t++)if(_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)lt(G.__webglFramebuffer[_t][At],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,At);else lt(G.__webglFramebuffer[_t],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(_)&&A(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let _t=0,At=it.length;_t<At;_t++){let bt=it[_t],rt=i.get(bt),dt=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,rt.__webglTexture),wt(dt,bt),lt(G.__webglFramebuffer,T,bt,n.COLOR_ATTACHMENT0+_t,dt,0),p(bt)&&A(dt)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(_t=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,K.__webglTexture),wt(_t,_),_.mipmaps&&_.mipmaps.length>0)for(let At=0;At<_.mipmaps.length;At++)lt(G.__webglFramebuffer[At],T,_,n.COLOR_ATTACHMENT0,_t,At);else lt(G.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,_t,0);p(_)&&A(_t),e.unbindTexture()}T.depthBuffer&&yt(T)}function et(T){let _=T.textures;for(let G=0,K=_.length;G<K;G++){let it=_[G];if(p(it)){let J=x(T),kt=i.get(it).__webglTexture;e.bindTexture(J,kt),A(J),e.unbindTexture()}}}let S=[],nt=[];function ft(T){if(T.samples>0){if(at(T)===!1){let _=T.textures,G=T.width,K=T.height,it=n.COLOR_BUFFER_BIT,J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(T),_t=_.length>1;if(_t)for(let bt=0;bt<_.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let At=T.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let bt=0;bt<_.length;bt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[bt]);let rt=i.get(_[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,G,K,0,0,G,K,it,n.NEAREST),c===!0&&(S.length=0,nt.length=0,S.push(n.COLOR_ATTACHMENT0+bt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(S.push(J),nt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,S))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<_.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[bt]);let rt=i.get(_[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ot(T){return Math.min(s.maxSamples,T.samples)}function at(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function It(T){let _=o.render.frame;f.get(T)!==_&&(f.set(T,_),T.update())}function pt(T,_){let G=T.colorSpace,K=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==Rs&&G!==Di&&(ye.getTransfer(G)===Se?(K!==Mn||it!==Kn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",G)),_}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=Q,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=Nt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=at}function xb(n,t){function e(i,s=Di){let r,o=ye.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return n.BYTE;if(i===jh)return n.SHORT;if(i===Fr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Ns)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Mn)return n.RGBA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===ol)return n.RED;if(i===al)return n.RED_INTEGER;if(i===cl)return n.RG;if(i===ll)return n.RG_INTEGER;if(i===fl)return n.RGBA_INTEGER;if(i===ca||i===la||i===fa||i===ha)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===dl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vl||i===xl||i===wl||i===yl||i===bl||i===Ml||i===_l||i===El||i===Cl||i===Bl||i===Pl||i===Sl||i===Tl||i===Dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Rl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===Ll||i===Ul||i===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:wb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new He(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new wu,A={},x=e.getContextAttributes(),v=null,w=null,C=[],M=[],B=new ht,D=null,b=new Ue;b.viewport=new pe;let y=new Ue;y.viewport=new pe;let E=[b,y],Q=new Gc,F=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let N=C[W];return N===void 0&&(N=new Dr,C[W]=N),N.getTargetRaySpace()},this.getControllerGrip=function(W){let N=C[W];return N===void 0&&(N=new Dr,C[W]=N),N.getGripSpace()},this.getHand=function(W){let N=C[W];return N===void 0&&(N=new Dr,C[W]=N),N.getHandSpace()};function L(W){let N=M.indexOf(W.inputSource);if(N===-1)return;let lt=C[N];lt!==void 0&&(lt.update(W.inputSource,W.frame,l||o),lt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let W=0;W<C.length;W++){let N=M[W];N!==null&&(M[W]=null,C[W].disconnect(N))}F=null,R=null,p.reset();for(let W in A)delete A[W];t.setRenderTarget(v),d=null,u=null,h=null,s=null,w=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(B),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,vt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=x.stencil?Nr:Mr,vt=x.stencil?Or:rs);let yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ii(u.textureWidth,u.textureHeight,{format:Mn,type:Kn,depthTexture:new Oo(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ii(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(W){for(let N=0;N<W.removed.length;N++){let lt=W.removed[N],vt=M.indexOf(lt);vt>=0&&(M[vt]=null,C[vt].disconnect(lt))}for(let N=0;N<W.added.length;N++){let lt=W.added[N],vt=M.indexOf(lt);if(vt===-1){for(let yt=0;yt<C.length;yt++)if(yt>=M.length){M.push(lt),vt=yt;break}else if(M[yt]===null){M[yt]=lt,vt=yt;break}if(vt===-1)break}let Mt=C[vt];Mt&&Mt.connect(lt)}}let O=new I,q=new I;function $(W,N,lt){O.setFromMatrixPosition(N.matrixWorld),q.setFromMatrixPosition(lt.matrixWorld);let vt=O.distanceTo(q),Mt=N.projectionMatrix.elements,yt=lt.projectionMatrix.elements,Nt=Mt[14]/(Mt[10]-1),Qt=Mt[14]/(Mt[10]+1),et=(Mt[9]+1)/Mt[5],S=(Mt[9]-1)/Mt[5],nt=(Mt[8]-1)/Mt[0],ft=(yt[8]+1)/yt[0],ot=Nt*nt,at=Nt*ft,It=vt/(-nt+ft),pt=It*-nt;if(N.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(pt),W.translateZ(It),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Mt[10]===-1)W.projectionMatrix.copy(N.projectionMatrix),W.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Pt=Nt+It,T=Qt+It,_=ot-pt,G=at+(vt-pt),K=et*Qt/T*Pt,it=S*Qt/T*Pt;W.projectionMatrix.makePerspective(_,G,K,it,Pt,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ct(W,N){N===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(N.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let N=W.near,lt=W.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),Q.near=y.near=b.near=N,Q.far=y.far=b.far=lt,(F!==Q.near||R!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),F=Q.near,R=Q.far),Q.layers.mask=W.layers.mask|6,b.layers.mask=Q.layers.mask&3,y.layers.mask=Q.layers.mask&5;let vt=W.parent,Mt=Q.cameras;ct(Q,vt);for(let yt=0;yt<Mt.length;yt++)ct(Mt[yt],vt);Mt.length===2?$(Q,b,y):Q.projectionMatrix.copy(b.projectionMatrix),wt(W,Q,vt)};function wt(W,N,lt){lt===null?W.matrix.copy(N.matrixWorld):(W.matrix.copy(lt.matrixWorld),W.matrix.invert(),W.matrix.multiply(N.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(N.projectionMatrix),W.projectionMatrixInverse.copy(N.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Br*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Q)},this.getCameraTexture=function(W){return A[W]};let Dt=null;function st(W,N){if(f=N.getViewerPose(l||o),m=N,f!==null){let lt=f.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let vt=!1;lt.length!==Q.cameras.length&&(Q.cameras.length=0,vt=!0);for(let Qt=0;Qt<lt.length;Qt++){let et=lt[Qt],S=null;if(d!==null)S=d.getViewport(et);else{let ft=h.getViewSubImage(u,et);S=ft.viewport,Qt===0&&(t.setRenderTargetTextures(w,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(w))}let nt=E[Qt];nt===void 0&&(nt=new Ue,nt.layers.enable(Qt),nt.viewport=new pe,E[Qt]=nt),nt.matrix.fromArray(et.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(et.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(S.x,S.y,S.width,S.height),Qt===0&&(Q.matrix.copy(nt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),vt===!0&&Q.cameras.push(nt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let Qt=h.getDepthInformation(lt[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let Qt=0;Qt<lt.length;Qt++){let et=lt[Qt].camera;if(et){let S=A[et];S||(S=new No,A[et]=S);let nt=h.getCameraImage(et);S.sourceTexture=nt}}}}for(let lt=0;lt<C.length;lt++){let vt=M[lt],Mt=C[lt];vt!==null&&Mt!==void 0&&Mt.update(vt,N,l||o)}Dt&&Dt(W,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),m=null}let Bt=new Ip;Bt.setAnimationLoop(st),this.setAnimationLoop=function(W){Dt=W},this.dispose=function(){}}},Xs=new pn,bb=new oe;function Mb(n,t){function e(p,A){p.matrixAutoUpdate===!0&&p.updateMatrix(),A.value.copy(p.matrix)}function i(p,A){A.color.getRGB(p.fogColor.value,su(n)),A.isFog?(p.fogNear.value=A.near,p.fogFar.value=A.far):A.isFogExp2&&(p.fogDensity.value=A.density)}function s(p,A,x,v,w){A.isMeshBasicMaterial||A.isMeshLambertMaterial?r(p,A):A.isMeshToonMaterial?(r(p,A),h(p,A)):A.isMeshPhongMaterial?(r(p,A),f(p,A)):A.isMeshStandardMaterial?(r(p,A),u(p,A),A.isMeshPhysicalMaterial&&d(p,A,w)):A.isMeshMatcapMaterial?(r(p,A),m(p,A)):A.isMeshDepthMaterial?r(p,A):A.isMeshDistanceMaterial?(r(p,A),g(p,A)):A.isMeshNormalMaterial?r(p,A):A.isLineBasicMaterial?(o(p,A),A.isLineDashedMaterial&&a(p,A)):A.isPointsMaterial?c(p,A,x,v):A.isSpriteMaterial?l(p,A):A.isShadowMaterial?(p.color.value.copy(A.color),p.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(p,A){p.opacity.value=A.opacity,A.color&&p.diffuse.value.copy(A.color),A.emissive&&p.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.bumpMap&&(p.bumpMap.value=A.bumpMap,e(A.bumpMap,p.bumpMapTransform),p.bumpScale.value=A.bumpScale,A.side===Ye&&(p.bumpScale.value*=-1)),A.normalMap&&(p.normalMap.value=A.normalMap,e(A.normalMap,p.normalMapTransform),p.normalScale.value.copy(A.normalScale),A.side===Ye&&p.normalScale.value.negate()),A.displacementMap&&(p.displacementMap.value=A.displacementMap,e(A.displacementMap,p.displacementMapTransform),p.displacementScale.value=A.displacementScale,p.displacementBias.value=A.displacementBias),A.emissiveMap&&(p.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,p.emissiveMapTransform)),A.specularMap&&(p.specularMap.value=A.specularMap,e(A.specularMap,p.specularMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest);let x=t.get(A),v=x.envMap,w=x.envMapRotation;v&&(p.envMap.value=v,Xs.copy(w),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),p.envMapRotation.value.setFromMatrix4(bb.makeRotationFromEuler(Xs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=A.reflectivity,p.ior.value=A.ior,p.refractionRatio.value=A.refractionRatio),A.lightMap&&(p.lightMap.value=A.lightMap,p.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,p.lightMapTransform)),A.aoMap&&(p.aoMap.value=A.aoMap,p.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,p.aoMapTransform))}function o(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform))}function a(p,A){p.dashSize.value=A.dashSize,p.totalSize.value=A.dashSize+A.gapSize,p.scale.value=A.scale}function c(p,A,x,v){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.size.value=A.size*x,p.scale.value=v*.5,A.map&&(p.map.value=A.map,e(A.map,p.uvTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function l(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.rotation.value=A.rotation,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function f(p,A){p.specular.value.copy(A.specular),p.shininess.value=Math.max(A.shininess,1e-4)}function h(p,A){A.gradientMap&&(p.gradientMap.value=A.gradientMap)}function u(p,A){p.metalness.value=A.metalness,A.metalnessMap&&(p.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,p.metalnessMapTransform)),p.roughness.value=A.roughness,A.roughnessMap&&(p.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,p.roughnessMapTransform)),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)}function d(p,A,x){p.ior.value=A.ior,A.sheen>0&&(p.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),p.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(p.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,p.sheenColorMapTransform)),A.sheenRoughnessMap&&(p.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,p.sheenRoughnessMapTransform))),A.clearcoat>0&&(p.clearcoat.value=A.clearcoat,p.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(p.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,p.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(p.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Ye&&p.clearcoatNormalScale.value.negate())),A.dispersion>0&&(p.dispersion.value=A.dispersion),A.iridescence>0&&(p.iridescence.value=A.iridescence,p.iridescenceIOR.value=A.iridescenceIOR,p.iridescenceThicknessMinimum.value=A.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=A.iridescenceThicknessRange[1],A.iridescenceMap&&(p.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,p.iridescenceMapTransform)),A.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),A.transmission>0&&(p.transmission.value=A.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),A.transmissionMap&&(p.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,p.transmissionMapTransform)),p.thickness.value=A.thickness,A.thicknessMap&&(p.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=A.attenuationDistance,p.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(p.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(p.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=A.specularIntensity,p.specularColor.value.copy(A.specularColor),A.specularColorMap&&(p.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,p.specularColorMapTransform)),A.specularIntensityMap&&(p.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,A){A.matcap&&(p.matcap.value=A.matcap)}function g(p,A){let x=t.get(A).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _b(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let w=v.program;i.uniformBlockBinding(x,w)}function l(x,v){let w=s[x.id];w===void 0&&(m(x),w=f(x),s[x.id]=w,x.addEventListener("dispose",p));let C=v.program;i.updateUBOMapping(x,C);let M=t.render.frame;r[x.id]!==M&&(u(x),r[x.id]=M)}function f(x){let v=h();x.__bindingPointIndex=v;let w=n.createBuffer(),C=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,C,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,w),w}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return ue("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let v=s[x.id],w=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,B=w.length;M<B;M++){let D=Array.isArray(w[M])?w[M]:[w[M]];for(let b=0,y=D.length;b<y;b++){let E=D[b];if(d(E,M,b,C)===!0){let Q=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],R=0;for(let L=0;L<F.length;L++){let z=F[L],k=g(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,Q+R,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,R),R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(x,v,w,C){let M=x.value,B=v+"_"+w;if(C[B]===void 0)return typeof M=="number"||typeof M=="boolean"?C[B]=M:C[B]=M.clone(),!0;{let D=C[B];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return C[B]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function m(x){let v=x.uniforms,w=0,C=16;for(let B=0,D=v.length;B<D;B++){let b=Array.isArray(v[B])?v[B]:[v[B]];for(let y=0,E=b.length;y<E;y++){let Q=b[y],F=Array.isArray(Q.value)?Q.value:[Q.value];for(let R=0,L=F.length;R<L;R++){let z=F[R],k=g(z),O=w%C,q=O%k.boundary,$=O+q;w+=q,$!==0&&C-$<k.storage&&(w+=C-$),Q.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=w,w+=k.storage}}}let M=w%C;return M>0&&(w+=C-M),x.__size=w,x.__cache={},this}function g(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):re("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){let v=x.target;v.removeEventListener("dispose",p);let w=o.indexOf(v.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function A(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:A}}var Eb=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Ri=null;function Cb(){return Ri===null&&(Ri=new Qs(Eb,32,32,cl,Ns),Ri.minFilter=Dn,Ri.magFilter=Dn,Ri.wrapS=ni,Ri.wrapT=ni,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Gl=class{constructor(t={}){let{canvas:e=np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Set([fl,ll,al]),g=new Set([Kn,rs,Fr,Or,sl,rl]),p=new Uint32Array(4),A=new Int32Array(4),x=null,v=null,w=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,B=!1;this._outputColorSpace=je;let D=0,b=0,y=null,E=-1,Q=null,F=new pe,R=new pe,L=null,z=new Vt(0),k=0,O=e.width,q=e.height,$=1,ct=null,wt=null,Dt=new pe(0,0,O,q),st=new pe(0,0,O,q),Bt=!1,W=new Ir,N=!1,lt=!1,vt=new oe,Mt=new I,yt=new pe,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function et(){return y===null?$:1}let S=i;function nt(P,H){return e.getContext(P,H)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),S===null){let H="webgl2";if(S=nt(H,P),S===null)throw nt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let ft,ot,at,It,pt,Pt,T,_,G,K,it,J,kt,_t,At,bt,rt,dt,Wt,jt,Tt,$t,U,Et;function gt(){ft=new H4(S),ft.init(),$t=new xb(S,ft),ot=new R4(S,ft,t,$t),at=new gb(S,ft),ot.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),It=new X4(S),pt=new sb,Pt=new vb(S,ft,at,pt,ot,$t,It),T=new z4(M),_=new N4(M),G=new qx(S),U=new D4(S,G),K=new G4(S,G,It,U),it=new j4(S,K,G,It),Wt=new W4(S,ot,Pt),bt=new Q4(pt),J=new ib(M,T,_,ft,ot,U,bt),kt=new Mb(M,pt),_t=new ob,At=new ub(ft),dt=new T4(M,T,_,at,it,d,c),rt=new pb(M,it,ot),Et=new _b(S,It,ot,at),jt=new I4(S,ft,It),Tt=new V4(S,ft,It),It.programs=J.programs,M.capabilities=ot,M.extensions=ft,M.properties=pt,M.renderLists=_t,M.shadowMap=rt,M.state=at,M.info=It}gt();let xt=new yu(M,S);this.xr=xt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let P=ft.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ft.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(P){P!==void 0&&($=P,this.setSize(O,q,!1))},this.getSize=function(P){return P.set(O,q)},this.setSize=function(P,H,j=!0){if(xt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,q=H,e.width=Math.floor(P*$),e.height=Math.floor(H*$),j===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(O*$,q*$).floor()},this.setDrawingBufferSize=function(P,H,j){O=P,q=H,$=j,e.width=Math.floor(P*j),e.height=Math.floor(H*j),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(Dt)},this.setViewport=function(P,H,j,Y){P.isVector4?Dt.set(P.x,P.y,P.z,P.w):Dt.set(P,H,j,Y),at.viewport(F.copy(Dt).multiplyScalar($).round())},this.getScissor=function(P){return P.copy(st)},this.setScissor=function(P,H,j,Y){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,H,j,Y),at.scissor(R.copy(st).multiplyScalar($).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){at.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){ct=P},this.setTransparentSort=function(P){wt=P},this.getClearColor=function(P){return P.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,j=!0){let Y=0;if(P){let V=!1;if(y!==null){let mt=y.texture.format;V=m.has(mt)}if(V){let mt=y.texture.type,Rt=g.has(mt),Ft=dt.getClearColor(),zt=dt.getClearAlpha(),ne=Ft.r,se=Ft.g,qt=Ft.b;Rt?(p[0]=ne,p[1]=se,p[2]=qt,p[3]=zt,S.clearBufferuiv(S.COLOR,0,p)):(A[0]=ne,A[1]=se,A[2]=qt,A[3]=zt,S.clearBufferiv(S.COLOR,0,A))}else Y|=S.COLOR_BUFFER_BIT}H&&(Y|=S.DEPTH_BUFFER_BIT),j&&(Y|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),dt.dispose(),_t.dispose(),At.dispose(),pt.dispose(),T.dispose(),_.dispose(),it.dispose(),U.dispose(),Et.dispose(),J.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",co),xt.removeEventListener("sessionend",i0),gs.stop()};function ut(P){P.preventDefault(),nu("WebGLRenderer: Context Lost."),B=!0}function tt(){nu("WebGLRenderer: Context Restored."),B=!1;let P=It.autoReset,H=rt.enabled,j=rt.autoUpdate,Y=rt.needsUpdate,V=rt.type;gt(),It.autoReset=P,rt.enabled=H,rt.autoUpdate=j,rt.needsUpdate=Y,rt.type=V}function St(P){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function te(P){let H=P.target;H.removeEventListener("dispose",te),_e(H)}function _e(P){ve(P),pt.remove(P)}function ve(P){let H=pt.get(P).programs;H!==void 0&&(H.forEach(function(j){J.releaseProgram(j)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,j,Y,V,mt){H===null&&(H=Nt);let Rt=V.isMesh&&V.matrixWorld.determinant()<0,Ft=Vv(P,H,j,Y,V);at.setMaterial(Y,Rt);let zt=j.index,ne=1;if(Y.wireframe===!0){if(zt=K.getWireframeAttribute(j),zt===void 0)return;ne=2}let se=j.drawRange,qt=j.attributes.position,me=se.start*ne,Te=(se.start+se.count)*ne;mt!==null&&(me=Math.max(me,mt.start*ne),Te=Math.min(Te,(mt.start+mt.count)*ne)),zt!==null?(me=Math.max(me,0),Te=Math.min(Te,zt.count)):qt!=null&&(me=Math.max(me,0),Te=Math.min(Te,qt.count));let Ge=Te-me;if(Ge<0||Ge===1/0)return;U.setup(V,Y,Ft,j,zt);let Ve,De=jt;if(zt!==null&&(Ve=G.get(zt),De=Tt,De.setIndex(Ve)),V.isMesh)Y.wireframe===!0?(at.setLineWidth(Y.wireframeLinewidth*et()),De.setMode(S.LINES)):De.setMode(S.TRIANGLES);else if(V.isLine){let Kt=Y.linewidth;Kt===void 0&&(Kt=1),at.setLineWidth(Kt*et()),V.isLineSegments?De.setMode(S.LINES):V.isLineLoop?De.setMode(S.LINE_LOOP):De.setMode(S.LINE_STRIP)}else V.isPoints?De.setMode(S.POINTS):V.isSprite&&De.setMode(S.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Cr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))De.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Kt=V._multiDrawStarts,Fe=V._multiDrawCounts,be=V._multiDrawCount,Cn=zt?G.get(zt).bytesPerElement:1,nr=pt.get(Y).currentProgram.getUniforms();for(let Bn=0;Bn<be;Bn++)nr.setValue(S,"_gl_DrawID",Bn),De.render(Kt[Bn]/Cn,Fe[Bn])}else if(V.isInstancedMesh)De.renderInstances(me,Ge,V.count);else if(j.isInstancedBufferGeometry){let Kt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,Kt);De.renderInstances(me,Ge,Fe)}else De.render(me,Ge)};function rn(P,H,j){P.transparent===!0&&P.side===xe&&P.forceSinglePass===!1?(P.side=Ye,P.needsUpdate=!0,Fa(P,H,j),P.side=Ei,P.needsUpdate=!0,Fa(P,H,j),P.side=xe):Fa(P,H,j)}this.compile=function(P,H,j=null){j===null&&(j=P),v=At.get(j),v.init(H),C.push(v),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),P!==j&&P.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights();let Y=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let Ft=mt[Rt];rn(Ft,j,V),Y.add(Ft)}else rn(mt,j,V),Y.add(mt)}),v=C.pop(),Y},this.compileAsync=function(P,H,j=null){let Y=this.compile(P,H,j);return new Promise(V=>{function mt(){if(Y.forEach(function(Rt){pt.get(Rt).currentProgram.isReady()&&Y.delete(Rt)}),Y.size===0){V(P);return}setTimeout(mt,10)}ft.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let We=null;function Ua(P){We&&We(P)}function co(){gs.stop()}function i0(){gs.start()}let gs=new Ip;gs.setAnimationLoop(Ua),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(P){We=P,xt.setAnimationLoop(P),P===null?gs.stop():gs.start()},xt.addEventListener("sessionstart",co),xt.addEventListener("sessionend",i0),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(H),H=xt.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,H,y),v=At.get(P,C.length),v.init(H),C.push(v),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W.setFromProjectionMatrix(vt,Jn,H.reversedDepth),lt=this.localClippingEnabled,N=bt.init(this.clippingPlanes,lt),x=_t.get(P,w.length),x.init(),w.push(x),xt.enabled===!0&&xt.isPresenting===!0){let mt=M.xr.getDepthSensingMesh();mt!==null&&Rf(mt,H,-1/0,M.sortObjects)}Rf(P,H,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ct,wt),Qt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Qt&&dt.addToRenderList(x,P),this.info.render.frame++,N===!0&&bt.beginShadows();let j=v.state.shadowsArray;rt.render(j,P,H),N===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=x.opaque,V=x.transmissive;if(v.setupLights(),H.isArrayCamera){let mt=H.cameras;if(V.length>0)for(let Rt=0,Ft=mt.length;Rt<Ft;Rt++){let zt=mt[Rt];r0(Y,V,P,zt)}Qt&&dt.render(P);for(let Rt=0,Ft=mt.length;Rt<Ft;Rt++){let zt=mt[Rt];s0(x,P,zt,zt.viewport)}}else V.length>0&&r0(Y,V,P,H),Qt&&dt.render(P),s0(x,P,H);y!==null&&b===0&&(Pt.updateMultisampleRenderTarget(y),Pt.updateRenderTargetMipmap(y)),P.isScene===!0&&P.onAfterRender(M,P,H),U.resetDefaultState(),E=-1,Q=null,C.pop(),C.length>0?(v=C[C.length-1],N===!0&&bt.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function Rf(P,H,j,Y){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){Y&&yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(vt);let Rt=it.update(P),Ft=P.material;Ft.visible&&x.push(P,Rt,Ft,j,yt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){let Rt=it.update(P),Ft=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),yt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),yt.copy(Rt.boundingSphere.center)),yt.applyMatrix4(P.matrixWorld).applyMatrix4(vt)),Array.isArray(Ft)){let zt=Rt.groups;for(let ne=0,se=zt.length;ne<se;ne++){let qt=zt[ne],me=Ft[qt.materialIndex];me&&me.visible&&x.push(P,Rt,me,j,yt.z,qt)}}else Ft.visible&&x.push(P,Rt,Ft,j,yt.z,null)}}let mt=P.children;for(let Rt=0,Ft=mt.length;Rt<Ft;Rt++)Rf(mt[Rt],H,j,Y)}function s0(P,H,j,Y){let{opaque:V,transmissive:mt,transparent:Rt}=P;v.setupLightsView(j),N===!0&&bt.setGlobalState(M.clippingPlanes,j),Y&&at.viewport(F.copy(Y)),V.length>0&&ka(V,H,j),mt.length>0&&ka(mt,H,j),Rt.length>0&&ka(Rt,H,j),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function r0(P,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Y.id]===void 0&&(v.state.transmissionRenderTarget[Y.id]=new ii(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ns:Kn,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let mt=v.state.transmissionRenderTarget[Y.id],Rt=Y.viewport||F;mt.setSize(Rt.z*M.transmissionResolutionScale,Rt.w*M.transmissionResolutionScale);let Ft=M.getRenderTarget(),zt=M.getActiveCubeFace(),ne=M.getActiveMipmapLevel();M.setRenderTarget(mt),M.getClearColor(z),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),Qt&&dt.render(j);let se=M.toneMapping;M.toneMapping=Ti;let qt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),N===!0&&bt.setGlobalState(M.clippingPlanes,Y),ka(P,j,Y),Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Te=0,Ge=H.length;Te<Ge;Te++){let Ve=H[Te],{object:De,geometry:Kt,material:Fe,group:be}=Ve;if(Fe.side===xe&&De.layers.test(Y.layers)){let Cn=Fe.side;Fe.side=Ye,Fe.needsUpdate=!0,o0(De,j,Y,Kt,Fe,be),Fe.side=Cn,Fe.needsUpdate=!0,me=!0}}me===!0&&(Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt))}M.setRenderTarget(Ft,zt,ne),M.setClearColor(z,k),qt!==void 0&&(Y.viewport=qt),M.toneMapping=se}function ka(P,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,mt=P.length;V<mt;V++){let Rt=P[V],{object:Ft,geometry:zt,group:ne}=Rt,se=Rt.material;se.allowOverride===!0&&Y!==null&&(se=Y),Ft.layers.test(j.layers)&&o0(Ft,H,j,zt,se,ne)}}function o0(P,H,j,Y,V,mt){P.onBeforeRender(M,H,j,Y,V,mt),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(M,H,j,Y,P,mt),V.transparent===!0&&V.side===xe&&V.forceSinglePass===!1?(V.side=Ye,V.needsUpdate=!0,M.renderBufferDirect(j,H,Y,V,P,mt),V.side=Ei,V.needsUpdate=!0,M.renderBufferDirect(j,H,Y,V,P,mt),V.side=xe):M.renderBufferDirect(j,H,Y,V,P,mt),P.onAfterRender(M,H,j,Y,V,mt)}function Fa(P,H,j){H.isScene!==!0&&(H=Nt);let Y=pt.get(P),V=v.state.lights,mt=v.state.shadowsArray,Rt=V.state.version,Ft=J.getParameters(P,V.state,mt,H,j),zt=J.getProgramCacheKey(Ft),ne=Y.programs;Y.environment=P.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(P.isMeshStandardMaterial?_:T).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,ne===void 0&&(P.addEventListener("dispose",te),ne=new Map,Y.programs=ne);let se=ne.get(zt);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===Rt)return c0(P,Ft),se}else Ft.uniforms=J.getUniforms(P),P.onBeforeCompile(Ft,M),se=J.acquireProgram(Ft,zt),ne.set(zt,se),Y.uniforms=Ft.uniforms;let qt=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qt.clippingPlanes=bt.uniform),c0(P,Ft),Y.needsLights=Wv(P),Y.lightsStateVersion=Rt,Y.needsLights&&(qt.ambientLightColor.value=V.state.ambient,qt.lightProbe.value=V.state.probe,qt.directionalLights.value=V.state.directional,qt.directionalLightShadows.value=V.state.directionalShadow,qt.spotLights.value=V.state.spot,qt.spotLightShadows.value=V.state.spotShadow,qt.rectAreaLights.value=V.state.rectArea,qt.ltc_1.value=V.state.rectAreaLTC1,qt.ltc_2.value=V.state.rectAreaLTC2,qt.pointLights.value=V.state.point,qt.pointLightShadows.value=V.state.pointShadow,qt.hemisphereLights.value=V.state.hemi,qt.directionalShadowMap.value=V.state.directionalShadowMap,qt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,qt.spotShadowMap.value=V.state.spotShadowMap,qt.spotLightMatrix.value=V.state.spotLightMatrix,qt.spotLightMap.value=V.state.spotLightMap,qt.pointShadowMap.value=V.state.pointShadowMap,qt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=se,Y.uniformsList=null,se}function a0(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Gr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function c0(P,H){let j=pt.get(P);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Vv(P,H,j,Y,V){H.isScene!==!0&&(H=Nt),Pt.resetTextureUnits();let mt=H.fog,Rt=Y.isMeshStandardMaterial?H.environment:null,Ft=y===null?M.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Rs,zt=(Y.isMeshStandardMaterial?_:T).get(Y.envMap||Rt),ne=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,se=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),qt=!!j.morphAttributes.position,me=!!j.morphAttributes.normal,Te=!!j.morphAttributes.color,Ge=Ti;Y.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Ge=M.toneMapping);let Ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,De=Ve!==void 0?Ve.length:0,Kt=pt.get(Y),Fe=v.state.lights;if(N===!0&&(lt===!0||P!==Q)){let dn=P===Q&&Y.id===E;bt.setState(Y,P,dn)}let be=!1;Y.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Fe.state.version||Kt.outputColorSpace!==Ft||V.isBatchedMesh&&Kt.batching===!1||!V.isBatchedMesh&&Kt.batching===!0||V.isBatchedMesh&&Kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Kt.instancing===!1||!V.isInstancedMesh&&Kt.instancing===!0||V.isSkinnedMesh&&Kt.skinning===!1||!V.isSkinnedMesh&&Kt.skinning===!0||V.isInstancedMesh&&Kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Kt.instancingMorph===!1&&V.morphTexture!==null||Kt.envMap!==zt||Y.fog===!0&&Kt.fog!==mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==bt.numPlanes||Kt.numIntersection!==bt.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==se||Kt.morphTargets!==qt||Kt.morphNormals!==me||Kt.morphColors!==Te||Kt.toneMapping!==Ge||Kt.morphTargetsCount!==De)&&(be=!0):(be=!0,Kt.__version=Y.version);let Cn=Kt.currentProgram;be===!0&&(Cn=Fa(Y,H,V));let nr=!1,Bn=!1,lo=!1,Oe=Cn.getUniforms(),xn=Kt.uniforms;if(at.useProgram(Cn.program)&&(nr=!0,Bn=!0,lo=!0),Y.id!==E&&(E=Y.id,Bn=!0),nr||Q!==P){at.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Oe.setValue(S,"projectionMatrix",P.projectionMatrix),Oe.setValue(S,"viewMatrix",P.matrixWorldInverse);let wn=Oe.map.cameraPosition;wn!==void 0&&wn.setValue(S,Mt.setFromMatrixPosition(P.matrixWorld)),ot.logarithmicDepthBuffer&&Oe.setValue(S,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Oe.setValue(S,"isOrthographic",P.isOrthographicCamera===!0),Q!==P&&(Q=P,Bn=!0,lo=!0)}if(V.isSkinnedMesh){Oe.setOptional(S,V,"bindMatrix"),Oe.setOptional(S,V,"bindMatrixInverse");let dn=V.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Oe.setValue(S,"boneTexture",dn.boneTexture,Pt))}V.isBatchedMesh&&(Oe.setOptional(S,V,"batchingTexture"),Oe.setValue(S,"batchingTexture",V._matricesTexture,Pt),Oe.setOptional(S,V,"batchingIdTexture"),Oe.setValue(S,"batchingIdTexture",V._indirectTexture,Pt),Oe.setOptional(S,V,"batchingColorTexture"),V._colorsTexture!==null&&Oe.setValue(S,"batchingColorTexture",V._colorsTexture,Pt));let Un=j.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Wt.update(V,j,Cn),(Bn||Kt.receiveShadow!==V.receiveShadow)&&(Kt.receiveShadow=V.receiveShadow,Oe.setValue(S,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xn.envMap.value=zt,xn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(xn.envMapIntensity.value=H.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Cb()),Bn&&(Oe.setValue(S,"toneMappingExposure",M.toneMappingExposure),Kt.needsLights&&Xv(xn,lo),mt&&Y.fog===!0&&kt.refreshFogUniforms(xn,mt),kt.refreshMaterialUniforms(xn,Y,$,q,v.state.transmissionRenderTarget[P.id]),Gr.upload(S,a0(Kt),xn,Pt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Gr.upload(S,a0(Kt),xn,Pt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Oe.setValue(S,"center",V.center),Oe.setValue(S,"modelViewMatrix",V.modelViewMatrix),Oe.setValue(S,"normalMatrix",V.normalMatrix),Oe.setValue(S,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let dn=Y.uniformsGroups;for(let wn=0,Qf=dn.length;wn<Qf;wn++){let vs=dn[wn];Et.update(vs,Cn),Et.bind(vs,Cn)}}return Cn}function Xv(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function Wv(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(P,H,j){let Y=pt.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),pt.get(P.texture).__webglTexture=H,pt.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let j=pt.get(P);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let jv=S.createFramebuffer();this.setRenderTarget=function(P,H=0,j=0){y=P,D=H,b=j;let Y=!0,V=null,mt=!1,Rt=!1;if(P){let zt=pt.get(P);if(zt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(S.FRAMEBUFFER,null),Y=!1;else if(zt.__webglFramebuffer===void 0)Pt.setupRenderTarget(P);else if(zt.__hasExternalTextures)Pt.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let qt=P.depthTexture;if(zt.__boundDepthTexture!==qt){if(qt!==null&&pt.has(qt)&&(P.width!==qt.image.width||P.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(P)}}let ne=P.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Rt=!0);let se=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(se[H])?V=se[H][j]:V=se[H],mt=!0):P.samples>0&&Pt.useMultisampledRTT(P)===!1?V=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(se)?V=se[j]:V=se,F.copy(P.viewport),R.copy(P.scissor),L=P.scissorTest}else F.copy(Dt).multiplyScalar($).floor(),R.copy(st).multiplyScalar($).floor(),L=Bt;if(j!==0&&(V=jv),at.bindFramebuffer(S.FRAMEBUFFER,V)&&Y&&at.drawBuffers(P,V),at.viewport(F),at.scissor(R),at.setScissorTest(L),mt){let zt=pt.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+H,zt.__webglTexture,j)}else if(Rt){let zt=H;for(let ne=0;ne<P.textures.length;ne++){let se=pt.get(P.textures[ne]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+ne,se.__webglTexture,j,zt)}}else if(P!==null&&j!==0){let zt=pt.get(P.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,zt.__webglTexture,j)}E=-1},this.readRenderTargetPixels=function(P,H,j,Y,V,mt,Rt,Ft=0){if(!(P&&P.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){at.bindFramebuffer(S.FRAMEBUFFER,zt);try{let ne=P.textures[Ft],se=ne.format,qt=ne.type;if(!ot.textureFormatReadable(se)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(qt)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Y&&j>=0&&j<=P.height-V&&(P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ft),S.readPixels(H,j,Y,V,$t.convert(se),$t.convert(qt),mt))}finally{let ne=y!==null?pt.get(y).__webglFramebuffer:null;at.bindFramebuffer(S.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(P,H,j,Y,V,mt,Rt,Ft=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt)if(H>=0&&H<=P.width-Y&&j>=0&&j<=P.height-V){at.bindFramebuffer(S.FRAMEBUFFER,zt);let ne=P.textures[Ft],se=ne.format,qt=ne.type;if(!ot.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,me),S.bufferData(S.PIXEL_PACK_BUFFER,mt.byteLength,S.STREAM_READ),P.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ft),S.readPixels(H,j,Y,V,$t.convert(se),$t.convert(qt),0);let Te=y!==null?pt.get(y).__webglFramebuffer:null;at.bindFramebuffer(S.FRAMEBUFFER,Te);let Ge=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await ip(S,Ge,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,me),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,mt),S.deleteBuffer(me),S.deleteSync(Ge),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,j=0){let Y=Math.pow(2,-j),V=Math.floor(P.image.width*Y),mt=Math.floor(P.image.height*Y),Rt=H!==null?H.x:0,Ft=H!==null?H.y:0;Pt.setTexture2D(P,0),S.copyTexSubImage2D(S.TEXTURE_2D,j,0,0,Rt,Ft,V,mt),at.unbindTexture()};let Yv=S.createFramebuffer(),qv=S.createFramebuffer();this.copyTextureToTexture=function(P,H,j=null,Y=null,V=0,mt=null){mt===null&&(V!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=V,V=0):mt=0);let Rt,Ft,zt,ne,se,qt,me,Te,Ge,Ve=P.isCompressedTexture?P.mipmaps[mt]:P.image;if(j!==null)Rt=j.max.x-j.min.x,Ft=j.max.y-j.min.y,zt=j.isBox3?j.max.z-j.min.z:1,ne=j.min.x,se=j.min.y,qt=j.isBox3?j.min.z:0;else{let Un=Math.pow(2,-V);Rt=Math.floor(Ve.width*Un),Ft=Math.floor(Ve.height*Un),P.isDataArrayTexture?zt=Ve.depth:P.isData3DTexture?zt=Math.floor(Ve.depth*Un):zt=1,ne=0,se=0,qt=0}Y!==null?(me=Y.x,Te=Y.y,Ge=Y.z):(me=0,Te=0,Ge=0);let De=$t.convert(H.format),Kt=$t.convert(H.type),Fe;H.isData3DTexture?(Pt.setTexture3D(H,0),Fe=S.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Pt.setTexture2DArray(H,0),Fe=S.TEXTURE_2D_ARRAY):(Pt.setTexture2D(H,0),Fe=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,H.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,H.unpackAlignment);let be=S.getParameter(S.UNPACK_ROW_LENGTH),Cn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),nr=S.getParameter(S.UNPACK_SKIP_PIXELS),Bn=S.getParameter(S.UNPACK_SKIP_ROWS),lo=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Ve.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ve.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,ne),S.pixelStorei(S.UNPACK_SKIP_ROWS,se),S.pixelStorei(S.UNPACK_SKIP_IMAGES,qt);let Oe=P.isDataArrayTexture||P.isData3DTexture,xn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let Un=pt.get(P),dn=pt.get(H),wn=pt.get(Un.__renderTarget),Qf=pt.get(dn.__renderTarget);at.bindFramebuffer(S.READ_FRAMEBUFFER,wn.__webglFramebuffer),at.bindFramebuffer(S.DRAW_FRAMEBUFFER,Qf.__webglFramebuffer);for(let vs=0;vs<zt;vs++)Oe&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pt.get(P).__webglTexture,V,qt+vs),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pt.get(H).__webglTexture,mt,Ge+vs)),S.blitFramebuffer(ne,se,Rt,Ft,me,Te,Rt,Ft,S.DEPTH_BUFFER_BIT,S.NEAREST);at.bindFramebuffer(S.READ_FRAMEBUFFER,null),at.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||pt.has(P)){let Un=pt.get(P),dn=pt.get(H);at.bindFramebuffer(S.READ_FRAMEBUFFER,Yv),at.bindFramebuffer(S.DRAW_FRAMEBUFFER,qv);for(let wn=0;wn<zt;wn++)Oe?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Un.__webglTexture,V,qt+wn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Un.__webglTexture,V),xn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,dn.__webglTexture,mt,Ge+wn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,dn.__webglTexture,mt),V!==0?S.blitFramebuffer(ne,se,Rt,Ft,me,Te,Rt,Ft,S.COLOR_BUFFER_BIT,S.NEAREST):xn?S.copyTexSubImage3D(Fe,mt,me,Te,Ge+wn,ne,se,Rt,Ft):S.copyTexSubImage2D(Fe,mt,me,Te,ne,se,Rt,Ft);at.bindFramebuffer(S.READ_FRAMEBUFFER,null),at.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else xn?P.isDataTexture||P.isData3DTexture?S.texSubImage3D(Fe,mt,me,Te,Ge,Rt,Ft,zt,De,Kt,Ve.data):H.isCompressedArrayTexture?S.compressedTexSubImage3D(Fe,mt,me,Te,Ge,Rt,Ft,zt,De,Ve.data):S.texSubImage3D(Fe,mt,me,Te,Ge,Rt,Ft,zt,De,Kt,Ve):P.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,mt,me,Te,Rt,Ft,De,Kt,Ve.data):P.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,mt,me,Te,Ve.width,Ve.height,De,Ve.data):S.texSubImage2D(S.TEXTURE_2D,mt,me,Te,Rt,Ft,De,Kt,Ve);S.pixelStorei(S.UNPACK_ROW_LENGTH,be),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Cn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,nr),S.pixelStorei(S.UNPACK_SKIP_ROWS,Bn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,lo),mt===0&&H.generateMipmaps&&S.generateMipmap(Fe),at.unbindTexture()},this.initRenderTarget=function(P){pt.get(P).__webglFramebuffer===void 0&&Pt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Pt.setTextureCube(P,0):P.isData3DTexture?Pt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Pt.setTexture2DArray(P,0):Pt.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){D=0,b=0,y=null,at.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Bb=ie.prototype.computeVertexNormals,Up=n=>n?.array instanceof Float32Array&&n.itemSize===3&&!n.isInterleavedBufferAttribute;function Pb(n,t,e){for(let i=0;i<e.length;i+=3){let s=3*e[i],r=3*e[i+1],o=3*e[i+2],a=t[r],c=t[r+1],l=t[r+2],f=t[o]-a,h=t[o+1]-c,u=t[o+2]-l,d=t[s]-a,m=t[s+1]-c,g=t[s+2]-l,p=h*g-u*m,A=u*d-f*g,x=f*m-h*d;n[s]+=p,n[s+1]+=A,n[s+2]+=x,n[r]+=p,n[r+1]+=A,n[r+2]+=x,n[o]+=p,n[o+1]+=A,n[o+2]+=x}}function Sb(n){for(let t=0;t<n.length;t+=3){let e=n[t],i=n[t+1],s=n[t+2],r=1/(Math.sqrt(e*e+i*i+s*s)||1);n[t]=e*r,n[t+1]=i*r,n[t+2]=s*r}}ie.prototype.computeVertexNormals=function(){let{position:n,normal:t}=this.attributes;if(!this.index||!Up(n)||!Up(t))return Bb.call(this);t.array.fill(0),Pb(t.array,n.array,this.index.array),Sb(t.array),t.needsUpdate=!0};var ui=()=>new Promise(n=>setTimeout(n));async function as(n,t,e=()=>!1){let i=performance.now();for(let s of n){if(e())return;t(s),!(performance.now()-i<10)&&(await ui(),i=performance.now())}}var cs={1:{gideon:[],ephraimite:["scold"],kinsman:[]},2:{gideon:["heart"],ephraimite:[],kinsman:[]},3:{gideon:["heart"],ephraimite:[],kinsman:[]},4:{gideon:[]},5:{gideon:["show"],leader:[]},6:{gideon:[],leader:["refuse"],elder:[]},7:{gideon:["show"],leader:[]},8:{gideon:[],penuelite:["refuse"]},9:{gideon:["show"],penuelite:[]},10:{zebah:[],zalmunna:[]},11:{},12:{zebah:["ride"],zalmunna:["ride"]},13:{gideon:["walk"]},14:{gideon:[],scribe:["write"]},15:{gideon:["show"],leader:[],zebah:[],zalmunna:[]},16:{leader:[],elder:[]},17:{gideon:[]},18:{gideon:["show"],zebah:[],zalmunna:[]},19:{gideon:["heart"]},20:{gideon:[],jether:["shrink"]},21:{gideon:[]},22:{gideon:[],israelite:["ask"]},23:{gideon:["heart"],israelite:[]},24:{gideon:["show"],israelite:["drop"]},25:{israelite:["drop"],donor:["drop"]},26:{gideon:[],israelite:[]},27:{"gideon-old":[]},28:{},29:{"gideon-old":["walk"]},30:{"gideon-old":["heart"]},31:{mother:["cradle"]},32:{},33:{},34:{},35:{}};var bu=Object.fromEntries(ws.map(n=>[n,Pn[n].body])),kp=({walk:n,clip:t="idle"})=>n==null?t:"walk",Fp=n=>we(n.shot.number).actors(Wn(n));var Mu=n=>ys.includes(n),Tb=(n,t)=>E0(Pn[n].motionsOf??n,t),Op=n=>Oi(Pn[n].actorOf??n),Np=n=>Object.entries(cs[n]??{}),Wl=n=>Np(n).flatMap(([t,e])=>e.map(i=>({role:t,clip:i,chunk:Tb(t,i)}))),Hp=n=>[...new Set(Object.keys(cs).flatMap(Wl).filter(t=>t.role===n).map(({chunk:t})=>t))],_u=n=>[...we(n).crowd?.veils?["crowd-veils"]:[],...po(n),...Np(n).filter(([t])=>!Mu(t)).map(([t])=>Oi(t))];var Gp=9e3,js={farNight:{value:0},farDay:{value:0},farSun:{value:new I(0,1,0)}},jl=`
uniform float farNight,farDay;uniform vec3 farSun;
vec3 onScreen(vec3 color){return pow(max(color,vec3(0.)),vec3(.4545));}
vec3 farMist(){
 return mix(mix(vec3(.965,.625,.405),vec3(.78,.801,.77),farDay),vec3(.42,.349,.625),farNight);
}
vec3 farPaint(vec3 paint,vec3 upright){
 float lit=smoothstep(-.1,.8,dot(upright,farSun));
 vec3 day=paint*mix(vec3(.76,.69,.76),vec3(1.10,1.03,.92),lit);
 vec3 dusk=day*vec3(1.08,.86,.74);
 vec3 dark=paint*mix(vec3(.38,.42,.62),vec3(.53,.61,.82),lit)+vec3(.040,.042,.095);
 return mix(mix(dusk,day,farDay),dark,farNight);
}
// By night the air is clearer than by day.
float hazeAt(float away){return (1.-exp(-away*away/${(Gp*Gp).toFixed(1)}))*(1.-.4*farNight);}
vec3 farHaze(vec3 color,float away){return mix(color,farMist(),hazeAt(away));}`;function Vp({dark:n,noon:t,sun:e}){js.farNight.value=n,js.farDay.value=t,js.farSun.value.copy(e)}var Db=[.25,.9],Aa={...js,handover:{value:1}};function Xp(n){Aa.handover.value=n}var Yl=`
uniform float handover;
${jl}
float meltAt(float reach){return smoothstep(${Db.join()},reach/handover);}`,Wp=`#include <fog_fragment>
 {
  vec3 ray=(vec4(-vViewPosition,0.)*viewMatrix).xyz;
  vec3 spot=cameraPosition+ray,upright=normalize((vec4(normal,0.)*viewMatrix).xyz);
  float reach=length(spot.xz);
  vec3 far=farHaze(farPaint(onScreen(diffuseColor.rgb),upright),length(ray));
#ifdef TURNS_INTO_HILLS
  far=mix(far,reliefAt(landPlace(spot),landPlace(upright),length(ray)),smoothstep(.2,.75,reach/handover));
#endif
  gl_FragColor.rgb=mix(gl_FragColor.rgb,far,meltAt(reach));
 }`;var Fn=(n,t,e)=>Math.max(t,Math.min(e,n));function ce(n,t,e){let i=Fn((e-n)/(t-n),0,1);return i*i*(3-2*i)}var $e=(n,t,e=50,i=100,s=0)=>({id:n,label:t,type:"number",min:s,max:i,step:1,unit:"%",default:e});var Eu=(n,t,e)=>({id:n,label:t,type:"boolean",default:e}),PP=[{...Eu("portrait","Portrait lighting",!1),group:"Lighting"},{id:"exposure",label:"Exposure offset",type:"number",min:-2,max:2,step:.05,default:0,unit:"EV"},$e("key","Key light",100,200),$e("fill","Fill light",100,200),$e("ambient","Ambient light",100,200),$e("edge","Rim and back lights",100,200),{...$e("microrelief","Microrelief",100,200),group:"Surface"},$e("reflections","Skin reflections",100,200),$e("nailWindow","Nail catchlight",0),$e("contactDetail","Contact detail",0),Eu("matteFloor","Dark matte floor",!1),{...$e("diffusion","Skin diffusion",0),group:"Screen-space diffusion"},{...Eu("deepDiffusion","Second diffusion layer",!1),requires:"diffusion"}],jp=(n,t,e,i,s)=>({id:n,label:t,type:"number",min:i,max:s,step:1,unit:"\xB0",default:e}),Yp=[jp("azimuth","Light direction",-14,-180,180),jp("elevation","Light height",45,-30,90),$e("shadow","Shadow strength"),$e("bands","Shadow bands"),$e("softness","Edge softness"),$e("warmth","Shadow warmth"),{...$e("faceLight","Face shading"),requiresAnimeFace:!0},$e("relief","Back shading"),$e("highlight","Highlights"),$e("ink","Line weight"),$e("detailInk","Inner lines"),$e("surfaceDetail","Fabric texture",0)];var qp=Yp.map(n=>({...n,name:"anime"+n.id[0].toUpperCase()+n.id.slice(1),scale:n.unit==="\xB0"?Math.PI/180:.01}));function ql(){return Object.fromEntries(qp.map(n=>[n.name,{value:n.default*n.scale}]))}function Jl(n,t){let e=t.animeShading??t.pipelineSettings?.anime;for(let i of qp){let s=e?.[i.id],r=Number.isFinite(s)?Math.max(i.min,Math.min(i.max,s)):i.default;n[i.name].value=r*i.scale}}var Cu=`
uniform float animeAzimuth,animeElevation;
vec3 animeKey(){
  float h=cos(animeElevation);
  return vec3(h*sin(animeAzimuth),sin(animeElevation),h*cos(animeAzimuth));
}
`,Ib=`
// Narrow the broad curvature signal along the spine and the inner
// margins of the shoulder blades. The guide follows material coordinates
// as the pose changes. Flat areas without a measured hollow stay unmarked.
vec2 animeBackRelief(vec3 form,float cavity,float dorsum){
  float x=abs(form.x);
  float lower=smoothstep(1.,1.083,form.y)*(1.-smoothstep(1.19,1.27,form.y));
  float line=x/.010;
  float middle=.32+exp(-line*line);
  middle*=.48+.56*(1.-smoothstep(1.042,1.215,form.y))+.23*(1.-smoothstep(1.08,1.124,form.y));
  float midline=mix(cavity,cavity*middle,lower*(1.-smoothstep(.035,.072,x)));
  // A slender medial border turns out and softens at the lower
  // tip. End the arc before the ribs turn into the waist.
  float t=(1.29-form.y)/.05;
  float border=.044+.019*t+.011*t*t;
  float width=mix(.005,.018,1.-smoothstep(1.22,1.317,form.y));
  float edge=(x-border)/width;
  float taper=smoothstep(1.202,1.236,form.y)*(1.-smoothstep(1.261,1.354,form.y));
  float blade=exp(-edge*edge)*taper*smoothstep(.001,.019,cavity);
  // Separate light placement from persistent contact shadow. The
  // signed bias rounds the flank, while the inner margin turns with it.
  float hollow=min(.69,midline+.52*blade)*animeRelief*2.;
  float flank=smoothstep(.056,.155,x);
  // The shoulder turns up toward the light above the rib cage.
  // Keep the shadow under the blade separate from the side plane.
  float bias=.042+mix(-.197,.16,smoothstep(1.194,1.253,form.y))*flank;
  return vec2(bias*dorsum-.53*hollow,hollow);
}
`,Rb=`
// A constant Fresnel threshold produces oversized strokes on flat folds
// and a broken line on fingers. Estimate the radius normal to the edge,
// then convert a screen-space stroke into a local facing threshold.
// Position is the vector from the surface to the camera, in view metres.
float animeOutline(vec3 n,vec3 eye,vec3 position){
  float facing=dot(n,eye);
  vec3 dx=dFdx(position),dy=dFdy(position);
  vec2 across=n.xy/max(.001,length(n.xy));
  vec2 gradient=vec2(dFdx(facing),dFdy(facing));
  float curvature=-dot(across,gradient)/max(1.e-6,length(across.x*dx+across.y*dy));
  float pixel=sqrt(abs(dot(cross(dx,dy),eye)));
  float stroke=clamp(.002,1.13*pixel,1.76*pixel)*2.*animeInk;
  float angle=sqrt(2.*stroke*max(0.,curvature));
  float width=clamp(angle,.06,.64);
  float aa=clamp(.63*length(gradient),.035,.25);
  float coverage=1.-smoothstep(width-aa,width+aa,abs(facing));
  float convex=-dot(across,gradient)/max(length(gradient),.0001);
  return coverage*smoothstep(.06,.58,convex)*smoothstep(0.,.12,angle)*smoothstep(0.,.25,animeInk);
}
`,Qb=`
${Cu}
uniform float animeShadow,animeSoftness,animeWarmth,animeInk,animeHighlight;
uniform float animeBands,animeDetailInk;
vec3 animeDirect(){return mat3(viewMatrix)*animeKey();}
vec3 animeCounter(){return mat3(viewMatrix)*(animeKey()*vec3(-1.,1.,-1.));}
// A neutral midpoint preserves blonde, auburn and dyed roots. Both
// swept combs and bundled grooms follow the same warmth adjustment.
vec3 animeHairTint(){
  return mix(vec3(.27,.305,.46),vec3(.47,.315,.255),animeWarmth);
}
vec3 animePalette(vec3 day,vec3 tint,float shade){
  // At maximum strength use two shadow layers. Linear extrapolation
  // past the default would clip individual colour channels to black.
  vec3 layer=mix(vec3(1.),tint,shade);
  vec3 color=day*mix(vec3(1.),layer,min(1.,2.*animeShadow));
  return color*mix(vec3(1.),layer,max(0.,2.*animeShadow-1.));
}
`,Bu=`
${Qb}
${Rb}
`,Jp=`
${Bu}
uniform float animeRelief,animeFaceLight;
vec3 animeLight(vec3 guide,vec3 eye,vec3 base,float cloth,float occlusion,float fill,float dorsum,vec2 form){
  vec3 light=animeDirect();
  float mainLight=dot(guide,light);
  float backLight=.83*dot(guide,animeCounter());
  // A hard switch between the two lights leaves a dark stripe down a
  // cylindrical limb. Round their meeting point on skin, retaining the
  // tighter falloff that defines the folds of the matte fabric.
  float delta=backLight-mainLight;
  float wrap=.5*(mainLight+backLight+sqrt(delta*delta+.115));
  float panel=mix(mainLight,backLight,smoothstep(-.12,.12,delta));
  float key=mix(wrap,panel,cloth)+form.x;
  float blur=.004+animeSoftness*animeSoftness*.22;
  float spread=max(blur,min(.3,.63*fwidth(key)));
  spread=max(spread,mix(.008+.304*animeSoftness,.02+.23*animeSoftness,cloth));
  // Broad, curved panels need a continuous halftone between their bands.
  // This avoids a solid plate of shadow across the back on a camera turn.
  spread=mix(spread,max(spread,.13+.16*animeSoftness),dorsum);
  float boundary=.28-key;
  float shadow=smoothstep(-spread,spread,boundary);
  float deep=smoothstep(.28-spread,.28+spread,boundary);
  float contact=1.-smoothstep(.22,.94,occlusion);
  float band=.68*shadow+.32*deep;
  float shade=mix(1.-smoothstep(-.12,.83,key),band,.36+.64*animeBands);
  shade=min(1.,shade+.42*contact);
  // Reflected fill softens broad downward-facing folds on matte fabric.
  float matte=.32*(1.-smoothstep(-.52,.68,key))+.06*contact;
  shade=mix(shade,matte,fill);
  float broadTone=.79*(1.-smoothstep(-.35,.91,key));
  shade=mix(shade,broadTone,dorsum*.64);
  shade=min(1.,shade+.19*form.y);

  // Different light and shadow palettes for warm skin and opaque fabric.
  // Keep the hue of the shadow edge independent of its softness.
  vec3 lit=base*mix(vec3(1.162,1.493,1.544),vec3(1.009,1.075,1.166),cloth);
  vec3 tint=mix(vec3(.62,.62,.65),vec3(.764,.352,.306),animeWarmth);
  vec3 fabricTint=mix(vec3(.56,.536,.683),vec3(.625,.555,.635),dorsum);
  vec3 color=animePalette(lit,mix(tint,fabricTint,cloth),shade);
  float edge=1.-smoothstep(.02,.05+spread,abs(boundary));
  color*=1.-vec3(.0,.05,.06)*animeWarmth*edge*animeShadow*2.*(1.-cloth);

  // A restrained view-dependent highlight on the side facing the key.
  vec3 halfAngle=eye+light;
  float h=dot(guide,halfAngle)/max(.0001,length(halfAngle));
  float aa=max(.004+.035*animeSoftness,min(.08,.63*fwidth(h)));
  float highlight=smoothstep(.966-aa,.966+aa,h)*(1.-shadow)*(1.-contact)*
    smoothstep(.04,.52,mainLight)*(1.-smoothstep(0.,.22,form.y));
  color=mix(color,vec3(1.,.975,.94),highlight*animeHighlight*mix(.32,.17,cloth)*(1.-.48*dorsum));
  return max(color,vec3(0.));
}
${Ib}
uniform bool animeHead;
uniform mat4 animeViewToHead;
uniform float animeJawOpen;
// At the neck seam both meshes use the same normal and the same soft
// palette. Hard bands on the tendons would form a fork below the chin.
vec3 animeThroat(vec3 base,float light,float contact){
  vec3 shade=mix(vec3(.95,1.045,1.06),vec3(1.01,.725,.664),animeWarmth);
  float dark=.38*(1.-smoothstep(-.67,.64,light));
  return base*mix(vec3(1.175,1.546,1.586),shade,min(1.4,2.*animeShadow*(dark+contact)));
}

// The jaw casts onto both the neck bridge and the upper body. Evaluate
// the same soft, oval occluder in head heights on each side of the seam.
// The distance from the ray toward the key determines the penumbra.
vec3 animeChinShade(vec3 color,vec3 base,vec3 p,vec3 key,float opening){
  vec3 delta=vec3(0.,.068-.06*opening,.228)-p;
  float t=max(0.,dot(delta,key));
  float radius=length((delta-key*t)*vec3(.76,1.,1.));
  float band=.168*(.72+.56*animeSoftness);
  float hit=1.-smoothstep(.19-band,.19+band,radius);
  // Taper toward the clavicles. A bent head must never project a
  // second shadow onto the nape or across the shoulders.
  float arch=p.y-1.5*p.x*p.x;
  float throat=smoothstep(-.14,.03,p.z-.55*max(0.,-.038-p.y))*smoothstep(-.295,-.129,arch);
  float power=smoothstep(.03,.68,key.y)*smoothstep(0.,.13,t);
  vec3 tone=mix(vec3(.81,.89,.92),vec3(.86,.573,.488),animeWarmth);
  float alpha=min(1.,1.96*animeShadow*throat*hit*power);
  return mix(color,min(base*tone*.94,color),alpha);
}

vec3 animeShade(vec3 n,vec3 eye,vec3 base,float cloth,float occlusion,vec3 position,vec3 guide,float fill,float dorsum,vec2 form,float collar){
  vec3 color=animeLight(guide,eye,base,cloth,occlusion,fill,dorsum,form);
  color=mix(color,animeThroat(base,dot(n,mat3(viewMatrix)*animeKey()),.115),collar);
  if(animeHead&&collar>0.){
    vec3 p=(animeViewToHead*vec4(-position,1.)).xyz;
    vec3 key=normalize(mat3(animeViewToHead)*mat3(viewMatrix)*animeKey());
    color=mix(color,animeChinShade(color,base,p,key,animeJawOpen),collar);
  }
  vec3 ink=mix(vec3(.13,.047,.039),vec3(.082,.055,.093),cloth);
  // A narrow fold can graze the camera for less than one pixel. Fade
  // interior strokes where the broader surface still faces the viewer.
  float broad=abs(dot(guide,eye));
  float interior=smoothstep(0.,.086,dot(guide-n,eye))*smoothstep(.03,.13,broad);
  return mix(color,ink,animeOutline(n,eye,position)*(1.-interior));
}
`;var Xr={...ql(),...Aa,nightWeight:{value:0},farSight:{value:1}};function Kp(n){Xr.farSight.value=n}function Pu(n){return{animeShading:{azimuth:-38-16*n,elevation:32-14*n,shadow:74,warmth:67-24*n,ink:88,softness:15,bands:94,faceLight:84}}}function Zp(n,t){Jl(Xr,Pu(n)),Xr.nightWeight.value=Number(n),t.position.setFromSphericalCoords(8,Math.PI/2-Xr.animeElevation.value,Xr.animeAzimuth.value)}var zb=`
uniform float nightWeight,farSight;
${Bu}
vec3 painted(vec3 base, vec3 light, vec3 n, vec3 position){
 vec3 eye=normalize(position);
 vec3 key=animeDirect();
 float face=dot(n,eye);
 float mainLight=dot(n,key);
 float reverse=.77*dot(n,animeCounter());
 float strength=max(mainLight,reverse);
 float antialias=clamp(.65*fwidth(strength),.018,.12);
 float lit=smoothstep(.35-antialias,.35+antialias,strength);
 float gleam=smoothstep(.78-antialias,.78+antialias,strength);
 float under=1.-smoothstep(-.05-antialias,-.05+antialias,strength);
 float shade=.68*(1.-lit)+.32*under;
 vec3 tint=mix(vec3(.58,.40,.55),vec3(.39,.39,.69),nightWeight);
 vec3 dye=base*mix(vec3(1.23,1.12,1.04),vec3(.62,.68,1.18),nightWeight);
 vec3 color=animePalette(dye,tint,shade);
 float contrast=clamp(dot(light,vec3(.24,.56,.2))/(.001+dot(base,vec3(.24,.56,.2))),0.,1.85);
 float sun=smoothstep(.91,1.05,contrast);
 color*=.81+.21*gleam+.22*sun;
 color+=vec3(.011,.008,.025)*(1.-lit);
 vec3 sideLight=mix(vec3(1.,.51,.19),vec3(.23,.48,1.),nightWeight);
 float rim=smoothstep(.46,.51,dot(n,animeCounter()))*(1.-smoothstep(.23,.32,face));
 float line=animeOutline(n,eye,position);
 #if FIGURE == 1
  color=mix(color,light,.21)+.36*rim*sideLight;
  line=.75*max(line,1.-smoothstep(.05,.13,face));
 #else
  color=mix(color,light,.49)+.13*rim*sideLight;
  color=mix(color,color*vec3(.47,.59,.97)+vec3(.009,.009,.043),nightWeight*.84);
  float veil=smoothstep(7.*farSight,65.*farSight,length(position));
  color=mix(color,mix(vec3(.55,.208,.11),vec3(.075,.067,.202),nightWeight),.50*veil);
  line*=.52*(1.-smoothstep(3.*farSight,16.*farSight,length(position)));
 #endif
 color+=max(light-base*.85,vec3(0.))*.33;
 return mix(color,vec3(.018,.009,.041),line*.94);
}`;function Lb(n){let t=n.userData.profile==="figure",{collar:e,sleeves:i,paintwork:s}=n.userData;n.customProgramCacheKey=()=>(e?i?"arm":"shirt":t?"ink-figure":"ink-world")+(s?.key??""),n.onBeforeCompile=r=>{Object.assign(r.uniforms,Xr),s?.apply(r),e&&(r.uniforms.neckOrigin=e.origin,r.uniforms.neckInverse=e.turn,r.vertexShader=`varying vec3 neckline; uniform vec3 neckOrigin;uniform mat4 neckInverse;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 neckline=(neckInverse*vec4(position-neckOrigin,0.)).xyz;`+(i?"if(uv.y<1.265)neckline.y=-1.;":"")),r.fragmentShader=`varying vec3 neckline;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float trim=neckline.y+.153-abs(neckline.x)*1.13;
 if(neckline.z<0.)trim=neckline.y+.054-abs(neckline.x)*.58;
 float stitch=1.-smoothstep(.012,.015,abs(trim));
 float facing=smoothstep(.011,.015,trim);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.195,.023,.032),facing);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.623,.178),stitch);`));let o="#include <clipping_planes_pars_fragment>",a="#include <opaque_fragment>",c="#include <fog_fragment>";if(![o,a,c].every(l=>r.fragmentShader.includes(l)))throw Error("Missing lighting hook");r.fragmentShader=r.fragmentShader.replace(o,o+`
#define FIGURE `+Number(t)+`
`+Yl+zb).replace(c,Wp).replace(a,`outgoingLight=painted(diffuseColor.rgb,outgoingLight,normal,vViewPosition);
`+a)}}function Kl(n){let t=new Set;n.traverse(e=>{let i=e.material;(i?.isMeshStandardMaterial||i?.isMeshLambertMaterial)&&t.add(i)}),t.forEach(Lb)}function $p(n){let t=new Me({side:Ye,depthWrite:!1,vertexShader:`void main(){
   vec4 center=modelViewMatrix*vec4(position,1.);
   vec3 norm=normalize(normalMatrix*normal);
   center.xyz+=norm*clamp(-center.z*.00113,.0008,.0032);
   gl_Position=projectionMatrix*center;
  }`,fragmentShader:"void main(){gl_FragColor=vec4(.125,.071,.168,1.);}"}),e=new Pe(n.geometry,t);e.frustumCulled=!1,e.renderOrder=3,n.add(e)}function tm(n=1){let t=new Map,e=new Set,i=0,s=({wishes:f})=>f.some(h=>h.isWanted()),r=({wishes:f})=>f.some(h=>h.isUrgent&&h.isWanted());function o(f){let h=f().finally(()=>{e.delete(h),a()});return e.add(h),h}function a(){if(!i){for(let[f,h]of t)!h.isRunning&&!s(h)&&(t.delete(f),h.settle(!1));for(;e.size<n;){let f=[...t.values()].filter(({isRunning:u})=>!u),h=f.find(r)??f[0];if(!h)return;h.isRunning=!0,o(async()=>{let u=await h.work();t.delete(h.name),h.settle(u)})}}}function c(f,{isWanted:h=()=>!0,isUrgent:u=!0}={},d){if(!t.has(f)){let g={name:f,work:d,wishes:[],isRunning:!1};g.promise=new Promise(p=>g.settle=p),t.set(f,g),setTimeout(a)}let m=t.get(f);return m.wishes.push({isWanted:h,isUrgent:u}),m.promise}async function l(f){for(i++;e.size;)await Promise.all(e);return i--,o(f)}return{place:c,interrupt:l}}var Ub=8;function Su(n){let t=[];return n.traverse(e=>{e.material&&t.push(e)}),t}var Tu=({material:n})=>!!n.clippingPlanes?.length,nm=n=>!n||n.visible&&nm(n.parent);async function pa(n,t,e,i,s){await as(Su(t).filter(r=>!Tu(r)),r=>n.compile(r,e,i),s),await Du(n,s)}async function im(n,t,e,i){await as(Su(t).filter(s=>nm(s)&&!Tu(s)),s=>n.compile(s,e,t),i),await Du(n,i)}async function Du(n,t){for(;!t()&&!n.info.programs.every(e=>e.isReady());)await ui();await as([...n.info.programs],e=>kb(n.getContext(),e),t)}var em=new WeakSet;function kb(n,t){if(!em.has(t)){em.add(t),t.getUniforms();for(let e of[t.vertexShader,t.fragmentShader])n.detachShader(t.program,e)}}function Fb(n){let t=[[]],e=new Set;for(let i of n){let s=Tu(i)&&!e.has(i.material);e.add(i.material),(s||t.at(-1).length===Ub)&&t.push([]),t.at(-1).push(i),s&&t.push([])}return t.filter(({length:i})=>i)}async function ma(n,t,e,i){let s=Su(t).filter(r=>r.visible);for(let r of s)r.visible=!1;for(let r of Fb(s)){await Du(n,i);for(let o of r)o.visible=!0;e(),await ui()}}var Ob=16;function Nb(n){let t=[];n.traverse(e=>{e.isLight&&!e.isPointLight&&t.push(e.clone())}),t.length&&t.unshift(new ks("#000000",0));for(let{shadow:e}of t)e?.mapSize.setScalar(Ob);return t}function Hb(n){n.traverse(({isPointLight:t})=>{if(t)throw Error("A late part may not bring a point light")})}var sm=new WeakSet;function Gb(n,t){let e=[...n.properties.get(t).programs?.values()??[]];e.every(i=>sm.has(i))&&t.dispose();for(let i of e)sm.add(i)}function Vb(n,t){let e=new Set;t.removeFromParent(),t.traverse(i=>{i.geometry?.dispose(),i.material&&!i.material.userData.shared&&e.add(i.material),i.isInstancedMesh&&i.dispose()});for(let i of e)Gb(n,i);t.userData.discard?.()}function rm({renderer:n,isLost:t,useCorner:e,onDrop:i},s){let r=new Map,o=tm();async function a(A,x){let{overview:v,scene:w}=s[A],C=v(),M=Nb(w),B=new ts;B.fog=w.fog;for(let b of M)B.add(b);x.visible=!0,await pa(n,x,C,w,t),B.add(x),l.roots.push(B),await ma(n,x,()=>{e(),n.render(B,C)},t);for(let b of M)b.dispose()}function c(A,x){r.delete(A),Vb(n,x),s[A].forget(),i(A)}let l=null;async function f(A,x,v){l={name:A,roots:[x],isReleased:!1};try{return await v(),await a(A,x),l.isReleased?(c(A,x),!1):(r.set(A,x),s[A].parent.add(x),s[A].join?.(),!0)}catch(w){return c(A,x),console.error("3D",w),!1}finally{l=null}}function h(A,x){let v=new Re;return v.name=A,f(A,v,async()=>{await s[A].make(v,...x),Hb(v),Kl(v)})}let u=A=>l?.name===A&&l.isReleased;async function d(A,x,v=[]){if(r.has(A)&&!u(A))return!0;let w=u(A);return await o.place(A,x,()=>h(A,v))||w&&d(A,x,v)}let m=()=>o.interrupt(async()=>{for(let[A,x]of[...r])r.has(A)&&await f(A,x,()=>{})});function g(A){for(let[x,{needs:v}]of Object.entries(s))v===A&&g(x);l?.name===A?l.isReleased=!0:r.has(A)&&c(A,r.get(A))}return{reach:d,rewarm:m,release:g,unfinished:()=>l?.roots??[]}}function om(n,t){t.traverse(e=>{e.geometry?.dispose(),e.shadow?.dispose(),e.userData.outline?.dispose(),e.isInstancedMesh&&e.dispose(),e.material&&Xb(n,e.material)})}function Xb(n,t){let{uniforms:e={}}=n.properties.get(t),i=[...Object.values(t),...Object.values(e).map(({value:s})=>s)];for(let s of i)s?.isTexture&&s.dispose();t.dispose()}function am(){let n=new Map,t=[],e=()=>t=ws.filter(i=>n.has(i)).map(i=>[i,n.get(i)]);return{add(i,s){n.set(i,s),e()},remove(i){n.delete(i),e()},get:i=>n.get(i),present:()=>t}}var cm=512,ga=1024,Wr=256,Wb=512,lm=-28,jb={body:{offset:[.625,0],repeat:.25},skirt:{offset:[0,0],repeat:1},shirt:{offset:[0,lm/ga],repeat:1}};function Yb(n,t,e,{gold:i,belt:s,thread:r}){let o=document.createElement("canvas");o.width=cm*e,o.height=ga*e;let a=o.getContext("2d");a.scale(e,e);let c=(d,m,g,p=0,A=Wr)=>{a.fillStyle=d,a.fillRect(p,m*ga,A,(g-m)*ga)},l=(d,m)=>{a.fillStyle=d;for(let g=0;g<=Wr;g+=16)a.beginPath(),a.moveTo(g,m-6),a.lineTo(g+7,m),a.lineTo(g,m+6),a.lineTo(g-7,m),a.fill()};c(n,0,1),c(s,0,.012),c(i,.012,.034),c(i,.045,.049),l(s,24),a.save(),a.translate(0,lm),a.beginPath(),a.rect(0,Wb,Wr,ga),a.clip(),c(i,.542,.627),c(s,.557,.611),c(r,.573,.582),l(i,598),a.restore();let f=(cm-Wr)/2,h=Wr,u=Wr+f;return c(t,0,1,h,2*f),c(s,.638,1,h,f),c("#58312d",0,.024,h,f),c(n,.196,.58,u,f),c(i,.196,.215,u,f),c(i,.226,.231,u,f),o}function Zl(n,t,e,{gold:i="#ffd277",belt:s="#812f32",thread:r="#c75232"}={}){let o=new mn(Yb(n,t,e,{gold:i,belt:s,thread:r}));return o.wrapT=Ki,o.flipY=!1,o.colorSpace=je,o.anisotropy=4,Object.values(jb).map(({offset:a,repeat:c})=>{let l=o.clone();l.offset.set(...a),l.repeat.x=c;let f=new ke({map:l,side:xe,roughness:.98});return f.userData.profile="figure",f})}function $l(){let n=[[.178,0,0,-.012,0],[.159,.113,.121,-.012,0],[.097,.142,.159,-.012,.72],[.022,.15,.159,-.016,1.17],[-.109,.157,.148,-.025,1.32],[-.213,.207,.168,-.013,1.19],[-.307,.223,.181,-.024,1.22]],t=[],e=[],i=16;for(let[r,[o,a,c,l,f]]of n.entries())for(let h=0;h<=i;h++){let u=f+(2*Math.PI-2*f)*h/i,d=.006*Math.cos(u*12)*r/6;if(t.push((a+d)*Math.sin(u),o+d,l+(c+d)*Math.cos(u)),!r||!h)continue;let m=t.length/3-1,g=m-i-1;e.push(g-1,m-1,g,m-1,m,g)}let s=new ie;return s.setAttribute("position",new Zt(t,3)),s.setIndex(e),s.computeVertexNormals(),s}function fm(n,t,e){let i=new Map,s=new Vt("#a0988c");for(let r of n.children)if(!(!r.material?.color||r.material.color.r>.09)){if(!i.has(r.material)){let o=r.material.clone();o.color.lerp(s,e),i.set(r.material,o)}r.material=i.get(r.material)}t.material.uniforms.grey.value=e}function ls(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ie,l=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+f);f+=n[u].attributes.position.count}c.setIndex(h)}for(let f in r){let h=hm(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let g=0;g<o[f].length;++g)d.push(o[f][g][u]);let m=hm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function hm(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Gt(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let h=c/e;for(let u=0,d=f.count;u<d;u++)for(let m=0;m<e;m++){let g=f.getComponent(u,m);a.setComponent(u+h,m,g)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var qb=65535,Jb=(n,t)=>Math.imul(n^t,2654435761)^n>>>15;function jr(n){if(n.index)return n;let t=Object.entries(n.attributes),e=t.map(([,{array:u,itemSize:d}])=>({bits:new Int32Array(u.buffer,u.byteOffset,u.length),itemSize:d})),{count:i}=n.attributes.position,s=2**Math.ceil(Math.log2(2*i)),r=new Int32Array(s).fill(-1),o=new Uint32Array(i),a=new Uint32Array(i),c=(u,d)=>e.every(({bits:m,itemSize:g})=>{for(let p=0;p<g;p++)if(m[u*g+p]!==m[d*g+p])return!1;return!0});function l(u){let d=0;for(let{bits:m,itemSize:g}of e)for(let p=0;p<g;p++)d=Jb(d,m[u*g+p]);return(d^d>>>13)&s-1}let f=0;for(let u=0;u<i;u++){let d=l(u);for(;r[d]>=0&&!c(o[r[d]],u);)d=d+1&s-1;r[d]<0&&(r[d]=f,o[f++]=u),a[u]=r[d]}let h=new ie;for(let[u,{array:d,itemSize:m}]of t){let g=new Float32Array(f*m);for(let p=0;p<f;p++)for(let A=0;A<m;A++)g[p*m+A]=d[o[p]*m+A];h.setAttribute(u,new Gt(g,m))}return h.setIndex(new Gt(f>qb?a:Uint16Array.from(a),1)),n.dispose(),h}var On=document.documentElement.dataset.tier!=="full",Xt=(...n)=>new I(...n),Nn=n=>new Vt(n);function Yt(n,t,e,i=[0,0,0]){let s=new Pe(t,e);return s.position.set(...i),s.castShadow=!0,s.receiveShadow=!0,n.add(s),s}function Xe(n,t=[0,0,0]){let e=new Re;return e.position.set(...t),n.add(e),e}var Iu=new Map;function Z(n,t="world"){let e=t+n;if(!Iu.has(e)){let i=new ke({color:n,roughness:.94,side:xe});Object.assign(i.userData,{profile:t,shared:!0}),Iu.set(e,i)}return Iu.get(e)}var Ut=(n,t,e,i,s=12)=>{let r=Yt(n,new ci(1,s,Math.max(6,s/2)),i,t);return r.scale.set(...e),r};function Lt(n,t,e,i,s,r=i,o=8){let a=Xt(...e).sub(Xt(...t)),c=Yt(n,new oi(r,i,a.length(),o),s);return c.position.copy(Xt(...t).lerp(Xt(...e),.5)),c.quaternion.setFromUnitVectors(Xt(0,1,0),a.normalize()),c}function fs(n,t,e,i,s=15){return Yt(n,new Ls(new es(t.map(r=>Xt(...r))),s,e,7,!1),i)}function Ae(n,t,e,i,s){let r=new He(1,1,t,e),o=r.attributes.position;for(let a=0;a<o.count;a++)o.setXYZ(a,...i(a%(t+1)/t,Math.floor(a/(t+1))/e));return r.computeVertexNormals(),Yt(n,r,s)}function tf(n){let t=n.children.map(e=>{e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();i.applyMatrix4(e.matrix);let s=new Float32Array(i.attributes.position.count*3);for(let r=0;r<s.length;r+=3)e.material.color.toArray(s,r);return i.setAttribute("color",new Gt(s,3)),i});return ls(t)}function um(n){let t=new Map;for(let e of[...n.children]){if(!e.isMesh||e.material.isShaderMaterial)continue;t.has(e.material)||t.set(e.material,[]),e.updateMatrix();let i=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();i.applyMatrix4(e.matrix),t.get(e.material).push(i),n.remove(e)}for(let[e,i]of t)Yt(n,jr(ls(i)),e),i.forEach(s=>s.dispose())}function Zn(n,t,e,i,s=!0){let r=new ze(t,e,i.length),o=new Ce;return i.forEach(({p:a,s:c,r:l,c:f},h)=>{o.position.set(...a),o.scale.set(...c),o.rotation.set(...l||[0,0,0]),o.updateMatrix(),r.setMatrixAt(h,o.matrix),r.setColorAt(h,Nn(f??"#ffffff"))}),r.castShadow=s,r.receiveShadow=!0,n.add(r),r}function Kb(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,0,48,48,48);for(let[i,s]of[[0,1],[.22,.55],[.55,.14],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,96,96),new mn(n)}var ef=Kb();function dm(n,[t,e,i,s,r,o,a]){for(let c=0;c<n.length;c+=3){let l=n[c],f=n[c+1],h=n[c+2],u=Math.abs(l);if(u<=.205&&f<=.235)continue;let d=X(u,.205,.345),m=X(f,.235,.33),p=X(h,.09,.31)*m*X(f,.306,.407)*(1-X(f,.56,.67)),A=X(u,.024,.114)*(1-X(u,.23,.337)),x=p*A,v=1-X(f,.175,.42),w=f-.462;n[c]=l*(1+d*(t*v+e*(1-v)))+Math.sign(l)*x*.235*i,n[c+1]=f+x*(w*s+(.159-u)*o+.21*r*X(f,.49,.59));let C=X(f,.235,.28)*(1-X(f,.287,.46))*(1-X(u,.015,.109));n[c+2]=h+a*C*X(h,.23,.375)}}function Zb(n,t){for(let e of n.children)e.updateMatrix(),e.geometry.applyMatrix4(e.matrix),e.position.set(0,0,0),e.scale.setScalar(1),e.quaternion.identity(),dm(e.geometry.attributes.position.array,t),e.geometry.computeVertexNormals()}function Am(n,t,e,i){let s=n.head.material,r=new Map;if(n.group.traverse(o=>{if(!o.isMesh||o.parent===t||r.has(o.geometry))return;let a=o.geometry,c=a.attributes.position,l=e&&o.name!=="Anime neck",f=l?c.clone():c;o.material===s&&a.setAttribute("canonical",f),l&&r.set(a,f)}),!s.vertexShader.includes("local=position;"))throw Error("Missing face coordinates");return s.vertexShader=`attribute vec3 canonical;
`+s.vertexShader.replace("local=position;","local=neck>-.5?position:canonical;"),e?(Zb(t,e),(o,a)=>{for(let[c,l]of r)c.attributes.position.array.set(l.array);n.update(o,a);for(let[c,l]of r){let f=c.attributes.position;if(l.array.set(f.array),l.needsUpdate=!0,dm(f.array,e),f.needsUpdate=!0,c.attributes.normal){let h=c.index;c===n.head.geometry&&(c.index=i),c.computeVertexNormals(),c.index=h}}}):n.update}var vm=n=>Math.acos(Fn(1-2*n,-1,1)),Yr=[[0,0,.294,.294],[.012,.048,.338,.184],[.048,.123,.352,.035],[.105,.209,.376,-.148],[.136,.238,.385,-.202],[.16,.259,.395,-.227],[.195,.282,.4,-.243],[.225,.301,.398,-.26],[.3,.33,.375,-.338],[.41,.358,.362,-.402],[.5,.373,.418,-.43],[.59,.38,.431,-.438],[.7,.374,.416,-.424],[.8,.343,.37,-.383],[.9,.271,.285,-.302],[.97,.174,.173,-.198],[1,0,0,0]].map(([n,t,e,i])=>[vm(n),t,(e+i)/2,(e-i)/2]);function Ru(n,t,e,i,s,r,o,a){let c=n?s*(e[a]-n[a])/(e[0]-n[0]):a===2?0:e[a]-t[a],l=i?s*(i[a]-t[a])/(i[0]-t[0]):a===2?0:e[a]-t[a];return t[a]*o*o*(1+2*r)+e[a]*r*r*(1+2*o)+r*o*(o*c-r*l)}var nf={width:0,center:0,radius:0};function $b(n){let t=vm(n),e=0;for(;e<Yr.length-2&&t>Yr[e+1][0];)e++;let i=Yr[e-1],s=Yr[e],r=Yr[e+1],o=Yr[e+2],a=r[0]-s[0],c=(t-s[0])/a,l=1-c;return nf.width=Ru(i,s,r,o,a,c,l,1),nf.center=Ru(i,s,r,o,a,c,l,2),nf.radius=Ru(i,s,r,o,a,c,l,3),nf}var fe=n=>Math.exp(-n*n),pm=n=>1-ce(.09,.24,n),mm=n=>ce(.102,.294,n);function gm(n,t,e,i,s,r,o){let a=i.center+e*i.radius;if(t>.84||t<.015||e<=0)return a;let c=Math.abs(n),l=-.017*fe((c-.21)/.156)*fe((t-.46)/.114),f=-.048*fe((c-.296)/.105)*fe((t-.542)/.116),h=-.022*fe((c-.107)/.105)*fe((t-.445)/.126),u=-.053*fe((c-.189)/.184)*fe((t-.579)/.089)*ce(.375,.522,t),d=.035*fe((c-.078)/.085)*fe((t-.601)/.085),m=-.029*fe((c-.154)/.13)*(fe((t-.343)/.057)+.71*fe((t-.49)/.059)),g=.016*fe((c-.21)/.077)*fe((t-.415)/.084),p=(h+u+d+m+g)*ce(.014,.082,c)*ce(.16,.3,t),A=o?.066*fe((t-.369)/.106)*fe(n/.078):.052*fe((t-.368)/.109)*fe(n/.074),x=o?.064*fe((t-.281)/(t<.281?.036:.048))*fe(n/.082):.061*fe((t-.281)/.044)*fe(n/.064),v=.016*fe((t-.208)/.041)*fe(n/.095),w=t-.157-.008*s*ce(0,.059,c),C=(.019+.018*r)*fe(w/.024)*fe(n/.12),M=-.017*fe((c-.154)/.093)*fe((t-.161)/.106)*ce(.035,.168,c),B=((o?.003:.012)+.009*s)*fe((c-.177)/.109)*fe((t-.275)/.08),D=o?(.016*fe((t-.063)/.048)-.029*fe((t-.17)/.068)-.026*fe((t-.217)/.041))*fe(n/.184)*ce(.26,.34,a):0;return a+(D+l+f+p+A+x+v+C+M+B)*ce(0,.55,e)*ce(.015,.074,t)*ce(.84,.615,t)}function xm(n,t){let e=new ie,i=[],s=n*(t-1)+2;e.setAttribute("position",new Gt(new Float32Array(3*s),3));for(let r=0;r<n;r++){let o=(r+1)%n;i.push(0,1+o,1+r);let a=1;for(;a+n<s-1;a+=n)i.push(a+r,a+o,a+r+n,a+o,a+o+n,a+r+n);i.push(a+r,a+o,s-1)}return e.setIndex(i),e}function tM(){let e=xm(24,20),i=e.attributes.position,s=new Gt(new Float32Array(3*i.count),3);e.setAttribute("ear",s);for(let r=0,o=0;r<=20;r++){let a=-Math.cos(Math.PI*r/20),c=Math.sin(Math.PI*r/20);for(let l=0;l<(r===0||r===20?1:24);l++){let f=-l*Math.PI*2/24,h=c*Math.sin(f),u=c*Math.cos(f),d=Math.sqrt(h*h+a*a),m=.016*fe((d-.79)/.108)*ce(-.45,.145,a),g=.012*fe((d-.49)/.132)*ce(-.55,.43,a-h)*ce(-.5,.05,a),p=.026*fe((h-.12)/.49)*fe((a+.03)/.59),A=.0345*u+(m+g-p)*ce(0,.45,u),x=h*.084*(1+.251*a);s.setXYZ(o,h,a,u);let v=ce(.35,1,a),w=.013*fe((a+.47)/.38)*ce(.03,.81,-h),C=(.0068+.001*a-.028*ce(.26,.88,-a))*c*c-.004*ce(.64,1,-a),M=.003*u*ce(.16,.89,-a),B=.004*fe((a+.66)/.28)*ce(.15,.7,u),D=.034*ce(.32,.69,h)+.009*ce(.12,.65,a)*ce(0,.48,h),b=.015*ce(.1,.63,-a)*ce(.16,.8,-u);i.setXYZ(o++,.3445+.87*A-.49*x+.023*a+C-.005*v-.009*ce(.7,1,a)-D+w-b+M,.3365+.121*a+.016*v+.0085*c*c,-.075+.49*A+.87*x-.036*a+.011*v+.017*ce(.45,1,-a)+B)}}return e.computeVertexNormals(),e}function wm(n,t=!1){function e(A){let x=$b(A);return t&&(x.width*=1+.34*(1-ce(.019,.232,A))),x}let i=new Re,s=64,r=64;i.name="Anime head";let o=xm(s,r),a=new Pe(o,n),c=o.index;o.attributes.position.setUsage(Je),a.name="Anime face",i.add(a);let l=tM();for(let A of[-1,1]){let x=new Pe(l,n);x.name=A>0?"Left ear":"Right ear",x.scale.x=A,i.add(x)}let f=Array.from({length:r+1},(A,x)=>{let v=.5-.5*Math.cos(Math.PI*x/r);return{y:v,...e(v)}}),h,u,d;function m(A,x){let v=e(x),w=v.width?A/v.width:0;return gm(A,x,Math.sqrt(Math.max(0,1-w*w)),v,u,d,t)}function g(A,x){let v=x;if(h&&x<.24){let w=Math.max(0,x),C=Math.min(.24,x+.09*h);for(let M=0;M<16;M++){v=(w+C)*.5;let B=Math.abs(A)<.1&&x>.045?1:mm(m(A,v));v-.09*h*pm(v)*B<x?w=v:C=v}}return m(A,v)}function p(A={}){let x=Fn(A.jawOpen??0,0,1),v=Fn(A.smile??0,0,1),w=Fn(A.pucker??0,0,1);if(x===h&&v===u&&w===d)return;let C=h==null,M=v===u&&w===d;h=x,u=v,d=w;let B=o.attributes.position,D=0;for(let y=0;y<=r;y++){let E=f[y],{y:Q,width:F}=E;if(!C&&Q>(M?.24:.58))break;let R=.09*h*pm(Q);for(let L=0;L<(y===0||y===r?1:s);L++){let z=L*2*Math.PI/s,k=F*Math.sin(z),O=M?B.getZ(D):gm(k,Q,Math.cos(z),E,u,d,t),q=Q-R*mm(O);B.setXYZ(D++,k,q,O)}}B.needsUpdate=!0;let b=o.index;o.index=c,o.computeVertexNormals(),o.index=b,o.computeBoundingSphere()}return p(),{group:i,head:a,depth:g,update:p,dispose(){i.removeFromParent(),o.dispose(),l.dispose()}}}var Qu=1024,qr=Qu-1;function eM(n,t){let e=new Map,i=new Uint32Array(n.length*2),s=0;for(let r=0;r<n.length;r+=3)for(let o=0;o<3;o++){let a=n[r+o],c=n[r+(o+1)%3],l=Math.min(a,c)*t+Math.max(a,c),f=e.get(l);f===void 0?(e.set(l,s),i[s++]=a,i[s++]=c,i[s++]=r/3,i[s++]=n.length/3):i[f+3]=r/3}return i}function ym(n,t,e,i,s,r){if(t===i)return;let o=(s-e)/(i-t),a=Math.ceil(Math.min(t,i)),c=Math.floor(Math.max(t,i)),l=e+(a-t)*o;for(let f=a;f<=c;f++,l+=o){let h=4*f+r;l<n[h]&&(n[h]=l),l>n[h+1]&&(n[h+1]=l)}}function bm(n){let t=n.attributes.position,e=n.index.array,i=t.count,s=eM(e,i),r=new Uint8Array(e.length/3+1),o=new Float32Array(i),a=new Float32Array(i),c=new Float32Array(Qu*4),l=new Qs(c,Qu,1,Mn,Qn);l.magFilter=l.minFilter=cn,l.generateMipmaps=!1;let f=new pe,h=new oe,u=new oe,d={headSpans:{value:l},headRect:{value:f},headOutlineValid:{value:!1}},m;function g(A){let x=1/0,v=1/0,w=-1/0,C=-1/0,M=t.array;for(let B=0,D=0;B<i;B++,D+=3){let b=M[D],y=M[D+1],E=M[D+2],Q=A[3]*b+A[7]*y+A[11]*E+A[15];if(!(Q>1e-6))return!1;o[B]=(A[0]*b+A[4]*y+A[8]*E+A[12])/Q,a[B]=(A[1]*b+A[5]*y+A[9]*E+A[13])/Q,x=Math.min(x,o[B]),w=Math.max(w,o[B]),v=Math.min(v,a[B]),C=Math.max(C,a[B])}if(!(w>x&&C>v))return!1;f.set(x,v,qr/(w-x),qr/(C-v));for(let B=0;B<i;B++)o[B]=(o[B]-x)*f.z,a[B]=(a[B]-v)*f.w;for(let B=0;B<c.length;B+=4)c[B]=c[B+2]=qr,c[B+1]=c[B+3]=0;for(let B=0,D=0;B<e.length;B+=3,D++){let b=e[B],y=e[B+1],E=e[B+2];r[D]=+((o[y]-o[b])*(a[E]-a[b])>(a[y]-a[b])*(o[E]-o[b]))}for(let B=0;B<s.length;B+=4){if(r[s[B+2]]===r[s[B+3]])continue;let D=s[B],b=s[B+1];ym(c,a[D],o[D],a[b],o[b],0),ym(c,o[D],a[D],o[b],a[b],2)}return l.needsUpdate=!0,!0}function p(A,x){h.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse).multiply(A.matrixWorld),!(m===t.version&&h.equals(u))&&(m=t.version,u.copy(h),d.headOutlineValid.value=g(h.elements))}return{uniforms:d,update:p,dispose:()=>l.dispose()}}var Mm=`
uniform sampler2D headSpans;
uniform vec4 headRect;
uniform bool headOutlineValid;
varying vec4 headClip;
vec4 headSpan(float t){
  float q=clamp(t,0.,${qr}.);
  int i=min(${qr-1},int(q));
  return mix(texelFetch(headSpans,ivec2(i,0),0),texelFetch(headSpans,ivec2(i+1,0),0),q-float(i));
}
float headOutline(float stroke,float weight){
  if(!headOutlineValid)return 0.;
  vec2 p=(headClip.xy/headClip.w-headRect.xy)*headRect.zw;
  vec2 lr=headSpan(p.y).rg,bt=headSpan(p.x).ba;
  vec2 px=max(fwidth(p),vec2(1.e-6));
  vec2 span=min(p-vec2(lr.x,bt.x),vec2(lr.y,bt.y)-p);
  // At diagonal edges an axis-aligned span overestimates distance by up
  // to sqrt(2). Derivatives convert the projected span to normal distance.
  vec2 dx=dFdx(span),dy=dFdy(span);
  vec2 tilt=sqrt(dx*dx+dy*dy);
  vec2 along=span/clamp(tilt,px,1.414214*px);
  float dist=min(along.x,along.y);
  float width=clamp(weight*${qr}./px.y,.84,3.25)*stroke;
  return 1.-smoothstep(width-.6,width+.6,dist);
}
`;var{PI:nM,sin:l7,cos:f7,sqrt:h7,abs:u7,pow:d7,max:iM,min:sM,exp:A7}=Math,p7=2*nM,di=n=>sM(1,iM(0,n)),sf=(n,t,e)=>n+(t-n)*e,hs=(n,t,e)=>{let i=di((e-n)/(t-n));return i*i*(3-2*i)};var rM=.1855,oM=.409,_m=.0905,Jr=48,Kr=12;function aM(n,t){return new Me({name:"Violet iris and sclera",uniforms:{gaze:{value:new ht},irisSize:{value:t?new ht(.442,.481):new ht(.6,.798)},side:{value:n}},side:xe,toneMapped:!1,vertexShader:`
      attribute float opening;
      varying vec2 localEye;
      varying float lid;
      varying float profile;
      void main(){
        lid=opening;
        vec3 axis=vec3(modelViewMatrix[0][2],modelViewMatrix[1][2],modelViewMatrix[2][2]);
        profile=smoothstep(.4,.98,abs(normalize(axis).x));
        localEye=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`uniform vec3 shotTint;

      uniform vec2 gaze,irisSize;
      uniform float side;
      varying vec2 localEye;
      varying float lid;
      varying float profile;
      float oval(vec2 uv,vec2 size){
        float r=length(uv/size);
        float aa=max(.015,.55*fwidth(r));
        return 1.-smoothstep(1.-aa,1.+aa,r);
      }
      void main(){
        vec2 p=(localEye-vec2(-.096,.011)-gaze)/irisSize;
        float r=length(p);
        float light=smoothstep(-.21,1.04,-p.y);
        vec3 iris=mix(vec3(.035,.012,.008),vec3(.59,.245,.052),light);
        iris+=vec3(.025,.01,.004)*smoothstep(.15,.65,abs(p.x));
        float pupil=oval(p+vec2(.089,.143),vec2(.28,.292));
        iris=mix(iris,vec3(.024,.008,.04),pupil*.795);
        // Soft lower crescent, dark limbal ring and a cool upper lid shadow.
        iris+=vec3(.108,.083,.071)*exp(-85.*pow(abs(r-.69),2.))*smoothstep(.36,.78,-p.y);
        vec3 ring=mix(vec3(.040,.015,.029),vec3(.19,.079,.09),light);
        iris=mix(ring,iris,oval(p,vec2(.852,.872)));
        vec3 white=mix(vec3(.99,.91,.92),vec3(.59,.48,.54),smoothstep(.40,1.,lid));
        vec3 color=mix(white,iris,oval(p,vec2(1.)));
        color*=1.-.42*smoothstep(.79,1.,lid);
        // The reflection moves and dims toward grazing angles.
        // Both eyes catch the key on the same side of the face.
        vec2 glint=vec2(p.x*side,p.y);
        float key=oval(glint-vec2(-.581+profile*.235,.254),vec2(.208,.154));
        float fill=oval(glint-vec2(.462,-.476),vec2(.075,.055));
        color=mix(color,vec3(1.,.966,1.),max(key,.56*fill)*(1.-profile*.57));
        gl_FragColor=vec4(color*shotTint,1.);
        #include <colorspace_fragment>
      }`})}function Em(n,t,e,i){let s=new ie,r=[],o=t+1,a=new Gt(new Float32Array((n+1)*o*3),3);a.setUsage(Je),s.setAttribute("position",a);for(let l=0;l<n;l++)for(let f=0;f<t;f++){let h=l*o+f;r.push(h,h+o,h+1,h+1,h+o,h+o+1)}s.setIndex(r);let c=new Pe(s,e);return c.name=i,c}function Cm(n,t,e,i,s,r){let o=t===1?"Left":"Right",a=aM(t,s),c=Em(Jr,Kr,a,o+" eye");n.add(c);let l=c.geometry.attributes.position,f=new Gt(new Float32Array(l.count*2),2),h=new Gt(new Float32Array(l.count),1);c.geometry.setAttribute("uv",f),c.geometry.setAttribute("opening",h);for(let D=0;D<l.count;D++)h.setX(D,D%(Kr+1)/Kr);function u(D,b,y,E,Q){let F=t*(s?.164+.075*y:rM+_m*y),R=r+(s?.077:_m)*E;D.setXYZ(b,F,R,e(F,R)+Q)}function d(D){D.geometry.attributes.position.needsUpdate=!0,D.geometry.computeBoundingSphere()}function m(D,b,y,E=0){let Q=E?3:2,F=Em(Jr,Q-1,b,o+" "+D);n.add(F);let R=F.geometry.attributes.position;return L=>{let z=L(0),k=z;for(let O=0;O<=Jr;O++){let q=L(Math.min(1,(O+1)/Jr)),$=q[0]-z[0],ct=q[1]-z[1],wt=.5*k[2]/Math.max(1e-6,Math.hypot($,ct)),Dt=Q*O;u(R,Dt,k[0]+ct*wt,k[1]-$*wt,y),E&&u(R,Dt+1,k[0],k[1],y+E*k[2]),u(R,Dt+Q-1,k[0]-ct*wt,k[1]+$*wt,y),z=k,k=q}d(F)}}let g=m("upper lid",i.lash,.0058),p=m("lash wing",i.lash,.0056),A=m("outer lash",i.lash,.0056),x=m("lid crease",i.crease,.003),v=m("brow",i.brow,.003,.037),w,C,M,B;return(D,b)=>{let y=(b.browDensity??68)/68,E=(b.browLength??0)*.01,Q=b.creatorLashes,F=b.lashStyle==="none"?0:.5+(Q?.UpperLength??.5),R=F>0?.5+(Q?.FibreWidth??.5):0,L=[y,E,F,R].join("/"),z=di(D["blink"+o]??0),k=di(D["brow"+o]??0),O=di(D.smile??0);if(a.uniforms.gaze.value.set(t*Ii.clamp(D.lookX??0,-1,1)*(s?.64:.38),Ii.clamp(D.lookY??0,-1,1)*(s?.165:.31)),w===z&&C===k&&M===O&&B===L)return;B=L,w=z,C=k,M=O;let $=N=>Math.pow(Math.sin(Math.PI*N),.645),ct=N=>(.16-.01*N)*(1-$(N)),wt=N=>$(N)*(-.285+O*.52),Dt=N=>ct(N)+sf($(N)*(s?.421+.195*(N-.5):.611+.201*(N-.5)),wt(N),z),st=N=>ct(N)+sf($(N)*((s?-.416:-.751)+O*.247),wt(N),z);if(c.visible=z<.999,c.visible){for(let N=0;N<=Jr;N++){let lt=N/Jr,vt=2*lt-1,Mt=st(lt),yt=Dt(lt);for(let Nt=0;Nt<=Kr;Nt++){let Qt=Nt/Kr,et=N*(Kr+1)+Nt,S=sf(Mt,yt,Qt);u(l,et,vt,S,.0015+6e-4*(1-vt*vt)*4*Qt*(1-Qt)),f.setXY(et,vt,S)}}f.needsUpdate=!0,d(c)}g(N=>{if(N>.75){let Mt=(N-.75)*4,yt=Mt*Mt;return[1-.254*yt,st(1-.127*yt),(s?.134:.274)*(1-.25*z)*(1-Mt)]}let lt=1-(1-N/.75)**2,vt=(s?.118+.044*lt:.168+.178*lt)*Math.min(1,lt*5)*(1-.25*z);return[2*lt-1,Dt(lt)+vt*.28*(1-lt*lt*lt),vt]});let Bt=Dt(.912);p(N=>[.824+(s?.277:.483)*N*F,Bt+.014-.264*N+.126*N*N,(s?.126:.216)*R*(1-N)*(1-.35*z)]);let W=Dt(.801);A(N=>[.602+.461*N*F,W+.012+.158*N*N,(s?0:.21)*R*(1-N)]),x(N=>[1.21*N-.918,(s?.496:.768)+.316*N-.241*N*N+.142*Math.sin(Math.PI*N)-.29*z,.059*$(N)]),v(N=>s?[-1.605+N*3.202,.674+.431*N+.262*Math.sin(Math.PI*N)+k*(.373-.21*N),.54*(1-.48*N)*Math.min(1,N*18)*Math.min(1,(1-N)*4)]:[-1.072+N*(2.26+.23*E),1.444+.242*Math.pow(Math.sin(Math.PI*N),.825)+k*(.27-.08*N),.24*y*$(N)*(1.52-1.19*N)])}}function Bm(n,t=!1){let e=t?.462:oM,i=new Re;i.name="Anime eyes";let s=l=>new sn({color:l,side:xe,toneMapped:!1}),r={lash:s(4400426),crease:s(12423810),brow:s(6767929)},o=[Cm(i,1,n,r,t,e),Cm(i,-1,n,r,t,e)];function a(l={},f={}){for(let h of o)h(l,f)}function c(){let l=new Set;for(let f of i.children)f.geometry.dispose(),l.add(f.material);for(let f of l)f.dispose();i.removeFromParent(),i.clear()}return a(),{group:i,update:a,dispose:c,level:e}}function cM(n,t,e,i){let{geometry:s}=n,{position:r}=s.attributes,o=new Gt(new Float32Array(r.count*4),4).setUsage(Je);s.setAttribute("lipEdge",o);let a=[new pe,new pe];n.material.uniforms.chin={value:a},n.onBeforeRender=l=>l.getCurrentViewport(e.value);function c(l,f){let h=l<t?l:l-t,u=l+t>=r.count?l:l+t,d=r.getX(u)-r.getX(h),m=(r.getY(u)-r.getY(h))/d,g=(r.getZ(u)-r.getZ(h))/d;for(let p=0;p<=2;p++){let A=l+f*p;o.setXYZW(A,r.getY(A)-r.getY(l),r.getZ(A)-r.getZ(l),m,g)}}return()=>{for(let l=0;l<4;l++)a[0].setComponent(l,i(.035*l,.04)),a[1].setComponent(l,i(.065*l,.1));for(let l=0;l<r.count;l+=t)c(l+2,-1),c(l+12,1);o.needsUpdate=!0}}function Pm(n,t,e,i,s,r,o,a={value:1},c=!1,l={value:0}){let f=new ie,h=(e+1)*i,u=new Gt(new Float32Array(h*3),3).setUsage(Je),d=new Gt(new Float32Array(h*4),4).setUsage(Je);f.setAttribute("position",u),f.setAttribute("color",d);let m=[];for(let C=0;C<e;C++)for(let M=0;M<i-1;M++){let B=C*i+M;m.push(B,B+1,B+i,B+1,B+i+1,B+i)}f.setIndex(m);let g={value:new pe},p=new Me({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{neutral:o??{value:0},halfWidth:a,viewport:g,speech:l,quiet:{value:Number(c)}},vertexShader:`
      uniform float neutral,halfWidth,speech,quiet;
      #ifdef LIP_STROKE
      uniform vec4 viewport,chin[2];
      attribute vec4 lipEdge;
      // A depth test hides occluded pixels but passes empty background.
      // Trace the crease ray down to the chin and taper the paint before
      // it crosses the silhouette. Each row is a conservative chord.
      float chinDepth(vec3 p,vec3 eye,float y,float stepSize,vec4 profile){
        vec2 at=p.xz-eye.xz*(p.y-y)/eye.y;
        float x=abs(at.x)/stepSize;
        int i=int(min(x,2.));
        return min((3.-x)*stepSize,mix(profile[i],profile[i+1],x-float(i))-at.y);
      }
      #endif
      varying vec4 pigment;
      void main(){
        vec3 axis=normalize(vec3(modelViewMatrix[0][2],modelViewMatrix[1][2],modelViewMatrix[2][2]));
        float turn=smoothstep(.58,.99,abs(axis.x)/max(.0001,length(axis.xz)));
        float x=abs(position.x);
        // Let the far corner recede behind the cheek before
        // the near corner moves into profile.
        float start=mix(-halfWidth-.092,.118,neutral*turn);
        float end=halfWidth+mix(.008,.096*turn-.006,neutral);
        float visible=smoothstep(start-.007,start+.007,position.x*sign(axis.x))*(1.-smoothstep(end-.008,end+.008,x));
        pigment=color;
        pigment.a*=visible;
        if(quiet>.5){
        vec4 centerView=modelViewMatrix*vec4(0.,.14,.38,1.);
        vec3 sight=normalize((vec4(-centerView.xyz,0.)*modelViewMatrix).xyz);
        float profile=smoothstep(.67,.99,abs(sight.x));
        float startLip=mix(-halfWidth-.015,.012,profile);
        float nearLip=smoothstep(startLip-.009,startLip+.014,position.x*sign(axis.x));
        pigment.a*=mix(nearLip,1.,max(neutral,speech));
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #ifdef LIP_STROKE
        // From above the lip can turn edge-on and reverse winding.
        // Enforce a minimum width perpendicular to the projected crease,
        // with its original centre depth and taper. A distant mouth still
        // shrinks with the head. Leave profiles and speech alone.
        if(neutral>.78&&dot(lipEdge,lipEdge)>0.){
          vec3 c=position-vec3(0.,lipEdge.xy);
          vec4 view=modelViewMatrix*vec4(c,1.);
          vec3 eye=projectionMatrix[2][3]==0.?axis:normalize((vec4(-view.xyz,0.)*modelViewMatrix).xyz);
          float high=smoothstep(.78,.99,neutral)*smoothstep(.2,.55,eye.y)*(1.-smoothstep(.65,.98,turn));
          if(high<=0.)return;
          float inside=max(chinDepth(c,eye,.04,.035,chin[0]),chinDepth(c,eye,.10,.065,chin[1]));
          pigment.a*=mix(1.,smoothstep(.001,.008,inside),high);
          float amount=high*smoothstep(.15,.4,eye.z)*(1.-smoothstep(.2,.9,turn));
          if(lipEdge.x==0.||amount<=0.)return;
          mat4 mvp=projectionMatrix*modelViewMatrix;
          vec4 anchor=projectionMatrix*view;
          vec4 tangent=mvp*vec4(1.,lipEdge.zw,0.);
          vec2 px=.5*viewport.zw;
          vec2 t=(tangent.xy*anchor.w-anchor.xy*tangent.w)*px;
          vec2 up=vec2(-t.y,t.x)/max(length(t),.00001);
          float scale=px.y*projectionMatrix[1][1]*length(modelViewMatrix[1].xyz)/anchor.w;
          // The .00592-unit opaque core covers .95px at portrait size.
          float minimum=lipEdge.x*min(160.,.64*scale);
          vec2 delta=(gl_Position.xy/gl_Position.w-anchor.xy/anchor.w)*px;
          float projected=dot(delta,up)/minimum;
          anchor.xy+=up*minimum*anchor.w/px;
          gl_Position=mix(gl_Position,anchor,amount*(1.-smoothstep(.65,1.,projected)));
        }
        #endif
      }`,fragmentShader:`uniform vec3 shotTint;

      varying vec4 pigment;
      void main(){
        gl_FragColor=vec4(pigment.rgb*shotTint,pigment.a);
        #include <colorspace_fragment>
      }`});o&&(p.defines={LIP_STROKE:1});let A=new Pe(f,p),x=o&&cM(A,i,g,s);A.name=t,n.add(A);let v=0;function w(C,M,B,D=1){u.setXYZ(v,C,M,s(C,M)+r),d.setXYZW(v++,B.r,B.g,B.b,D)}return C=>{v=0;for(let M=0;M<=e;M++)C(2*M/e-1,w);o?.value>.78&&x(),u.needsUpdate=d.needsUpdate=!0,f.computeBoundingSphere()}}function Sm(n,t=!1){let e=new Re;e.name="Anime articulation";let i={value:0},s={value:1},r={value:0},o=Pm(e,"Mouth \xB7 lip line, enamel, cavity and tongue",56,18,n,.0026,s,r,t,i),a=Pm(e,"Nose \xB7 underside accent",10,5,n,.0015),c=new Vt(t?4727082:6039852),l=new Vt(12613992),f=new Vt(16774380),h=new Vt(t?3479075:5710643),u=new Vt(t?9716820:14843778),d=new Vt(t?6300466:12277094),m=new Vt,g,p,A,x;function v({jawOpen:C=0,smile:M=0,pucker:B=0,speaking:D=!1}={}){if(i.value=Number(D),D===x&&g===C&&p===M&&A===B)return;x=D,g=C,p=M,A=B;let b=t?di(C)*hs(.011,.05,C):di(C),y=di(B),E=di(M)*(1-y),Q=t&&!D?hs(.012,.26,b):0,F=(D?.099-.012*b:t?.102-.042*Q:.071)+.024*E-.041*y+.002*b;r.value=F;let R=hs(.01,.18,b);s.value=(1-R)*(1-E)*(1-y),m.copy(c).lerp(h,.8*R),o((L,z)=>{let k=(F+(t?.033:.092)*s.value)*L,O=L*L,q=Math.sqrt(1-O),ct=.1517+((D?.005:t?.022-.033*hs(0,.175,b):.003)+.014*E)*O+.004*E-.002*y-.075*b*(.13*(1-E)+.34*y)*(1-q),wt=((D?.096:.075)+Q*(.15*b-.024))*b*q*(1-(.38-.24*Q)*O*(1-y)),Dt=ct-wt,st=((t?.0063-.0026*Q:.0052)+6e-4*y)*Math.pow(q,.64),Bt=(t?0:s.value)*(1-hs(.004,.024,Math.abs(k))),W=(t?1:.72+.28*R)*(1-.91*Bt);z(k,ct+1.8*st,m,0),z(k,ct+.8*st,m,W),z(k,ct,m,W);let N=(D?wt*.84:t?0:wt)*(.16+.18*E)*(1-y)*(1-hs(.55,.95,Math.abs(L)));z(k,ct,f,R),z(k,ct-N,f,R),z(k,ct-N,h,R);let lt=Dt+wt*(D?.32:t?.14*Q:.42)*(1-O*(1-.61*y)),vt=ct-N;z(k,(2*vt+lt)/3,h,R),z(k,(vt+2*lt)/3,h,R),z(k,lt,h,R),z(k,lt,u,R),z(k,(lt+Dt)/2,u,R),z(k,Dt,d,R),z(k,Dt,c,W),z(k,Dt-.8*st,c,W),z(k,Dt-1.8*st,c,0);let Mt=ct-.075*b-.029;z(k,Mt+.014,l,0),z(k,Mt,l,.31*(1-hs(0,.65,Math.abs(k/F)))),z(k,Mt-.013,l,0)}),a((L,z)=>{let k=.009*L,O=.252-.003*L,q=.65*(1-L*L)**2;z(k,O+.025,l,0),z(k,O+.007,l,q*.59),z(k,O,c,q),z(k,O-.004,l,q*.63),z(k,O-.011,l,0)})}function w(){for(let C of e.children)C.geometry.dispose(),C.material.dispose();e.removeFromParent(),e.clear()}return v(),{group:e,update:v,dispose:w}}function Tm(n=!1){let t=new Re;t.name="Anime face rig";let e=new Me({uniforms:{...ql(),beard:{value:0},grey:{value:0},skin:{value:new Vt("#e7bbaa")},jawOpen:{value:0},neckAxis:{value:new I(0,1,0)},neckCenter:{value:new I},neckFade:{value:new pe}},vertexShader:`
      ${Cu}
      varying vec3 local,viewNormal,fold,axis,sight,toEye,headLight,headFill;
      varying float neckAmount;
      attribute vec3 ear;
      attribute float neck;
      varying vec4 headClip;
      void main(){
        local=position;
        vec3 key=animeKey();
        headLight=normalize((vec4(key,0.)*modelMatrix).xyz);
        headFill=normalize((vec4(key*vec3(-1.,1.,-1.),0.)*modelMatrix).xyz);
        neckAmount=neck;
        axis=normalize(vec3(modelViewMatrix[0][2],modelViewMatrix[1][2],modelViewMatrix[2][2]));
        fold=ear;
        viewNormal=normalMatrix*normal;
        vec4 view=modelViewMatrix*vec4(position,1.);
        toEye=-view.xyz;
        sight=projectionMatrix[2][3]==0.?vec3(0.,0.,1.):-view.xyz;
        gl_Position=projectionMatrix*view;
        headClip=gl_Position;
      }`,fragmentShader:`uniform vec3 shotTint;

      ${Jp}
      ${Mm}
      uniform vec3 skin,neckAxis,neckCenter;
      uniform float jawOpen,beard,grey;

  float hairGrain(vec2 point){
    vec3 hash=fract(point.xyx*vec3(.1031,.103,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    return fract((hash.x+hash.y)*hash.z);
  }

  float hairTufts(vec2 field,float width){
    field.y+=hairGrain(vec2(floor(field.x),3.7));
    vec2 cell=floor(field);
    vec2 within=fract(field);
    float seed=hairGrain(cell);
    float along=within.y;
    float center=.32+.32*seed+.14*along*(1.-along)*(seed*2.-1.);
    float taper=smoothstep(.03,.31,along)*(1.-smoothstep(.42+.24*seed,.99,along));
    return (1.-smoothstep(.01,.06+width*taper,abs(within.x-center)))*taper*(.28+.72*seed);
  }

  vec3 shortBeard(vec3 skinColor,vec3 point,float light,float opening){
    float hinge=.09*opening*smoothstep(.102,.294,point.z);
    float height=point.y;
    for(int stepIndex=0;stepIndex<3;stepIndex++){
      height=point.y+hinge*(1.-smoothstep(.09,.24,height));
    }
    float across=abs(point.x);
    float wrap=across+.63*max(0.,.32-point.z);
    float side=smoothstep(.15,.43,wrap);
    float pixel=max(fwidth(wrap),fwidth(height));
    float detail=1.-smoothstep(.002,.009,pixel);
    float flow=wrap-height*(.28+.26*side)+.005*sin(46.*height+18.*point.x);
    vec2 strand=vec2(flow*65.,height*17.+3.*wrap)+step(0.,point.x)*13.7;
    float fine=hairTufts(strand*vec2(2.4,1.9)+.53,.29)*detail;
    float tuft=hairTufts(strand,.29)*(1.-smoothstep(.005,.019,pixel));
    float cheek=.087+.014*(1.-smoothstep(.011,.05,across))
      +.151*smoothstep(.068,.325,wrap)+.209*smoothstep(.335,.49,wrap);
    cheek+=.006*sin(32.*wrap+.4)+.003*sin(83.*point.x+12.*height)+.013*tuft+.008*fine;
    if(beard==3.||beard==5.)cheek+=smoothstep(.096,.23,wrap)*(beard==3.?.065:.095);
    if(beard==2.)cheek-=.042*(1.-smoothstep(.19,.35,wrap));
    float temple=smoothstep(.43,.56,wrap);
    cheek+=temple*(.204-.241*smoothstep(.044,.155,point.z));
    float fade=.009+min(.018,pixel*.8)+.012*temple;
    float coverage=1.-smoothstep(-fade,fade,height-cheek);
    float sideburn=smoothstep(-.065,-.019,point.z+.008*sin(height*24.)-.018*smoothstep(.36,.52,height));
    float jaw=length(vec2(point.x/.2093,(point.z+.05)/.2455));
    coverage*=smoothstep(1.14,1.24,jaw)*sideburn;
    float arc=height+.051*pow(across/.167,1.85);
    float contour=arc-.202-.014*smoothstep(.0,.047,across);
    float thickness=.005+.015*smoothstep(.0,.05,across)-.013*smoothstep(.093,.188,across);
    if(beard==5.)thickness+=.012;
    if(beard==4.)thickness*=.63;
    float whisker=hairTufts(vec2(across*19.,arc*125.+across*5.),.31)*detail;
    float border=.004+min(.012,pixel*.65);
    float moustache=(1.-smoothstep(thickness-border,thickness+border,abs(contour)-whisker*.004))
      *(.72+.28*smoothstep(.0,.014,across))*(1.-smoothstep(.159,.193,across))*smoothstep(.197,.275,point.z);
    float sheen=.18+.4*light+.11*sin(41.*wrap-15.*height)+.07*sin(89.*flow);
    vec3 fiber=mix(vec3(.012,.005,.012),vec3(.081,.026,.031),clamp(sheen+.59*tuft+.42*fine,0.,1.));
    fiber=mix(fiber,vec3(.026,.01,.015)+vec3(.065,.024,.016)*whisker,moustache);
    if(beard==2.)moustache*=.06;
    if(beard==4.)coverage*=1.-smoothstep(.085,.132,across);
    if(beard==5.)fiber=mix(fiber,vec3(.39,.27,.22),smoothstep(.164,.35,wrap)*(.48+.48*tuft));
    if(beard==6.){coverage=0.;moustache*=1.-smoothstep(.096,.137,across);}
    if(beard==7.){moustache=0.;coverage*=.65;fiber+=vec3(.051,.016,.006);}
    fiber=mix(fiber,vec3(.39,.34,.31),grey);
    return mix(skinColor,fiber,max(coverage,moustache));
  }

      uniform vec4 neckFade;
      varying vec3 local,viewNormal,fold,axis,sight,toEye,headLight,headFill;
      varying float neckAmount;
      void main(){
        vec3 n=normalize(viewNormal);
        // The broad planes of the skull receive the light. The small
        // eye socket and lip normals never get a vote on a face shadow.
        float front=smoothstep(-.22,.31,local.z);
        float base=local.y+.445*front-.01;
        float feather=.016+.109*animeSoftness;
        // Turn the cheek up into the ear. Move its light boundary with
        // the same hinge as the surface and roll it with the studio key.
        float z=local.z;
        float floorY=.21-z*(1.8-z*(7.2-12.*z));
        floorY-=.09*jawOpen*(1.-smoothstep(.09,.24,floorY))*smoothstep(.102,.294,z);
        floorY+=.043*(headLight.y-.7)-.12*local.x*headLight.x;
        float cheekZone=smoothstep(.065,.145,abs(local.x))*smoothstep(-.045,.015,z)*
          (1.-smoothstep(.211,.282,z))*(1.-smoothstep(.195,.292,local.y));
        float band=max(.006+.025*animeSoftness,.5*fwidth(local.y-floorY));
        float chin=smoothstep(-band,band,local.y-floorY);
        float soft=mix(smoothstep(.374-feather,.374+feather,base),chin,cheekZone);
        vec3 plane=normalize((local-vec3(0.,.48,0.))*vec3(1.29,1.,1.));
        float key=.86+.14*smoothstep(-.34,.8,dot(plane,headLight));
        // Two mirrored, head-local shadow boundaries describe the
        // forehead, cheek and bridge. Azimuth moves the terminator
        // sideways. Elevation independently controls the jaw accent.
        float lateral=-clamp(18.*headLight.x,-1.,1.)*local.x;
        float horizontal=length(headLight.xz);
        float yaw=acos(clamp(headLight.z/max(.00001,horizontal),-1.,1.));
        float bridge=.046*exp(-pow(abs(local.y-.305)*15.,2.));
        float temple=.064*exp(-pow(abs(local.y-.47)*9.,2.));
        float distanceToShadow=lateral+.295*yaw-.49+temple-bridge;
        float side=smoothstep(-feather,feather,distanceToShadow);
        // Carry a sidelight around the temple instead of fading a
        // detached patch to zero at the edge of the facial plane.
        float cap=1.-smoothstep(-.18,.14,dot(plane,headLight));
        float portrait=smoothstep(-.06,.26,local.z)*(1.-smoothstep(.54,.79,local.y));
        float power=smoothstep(.004,.22,horizontal)*smoothstep(.27,.79,yaw);
        float face=mix(cap,side,portrait)*power*smoothstep(-.28,-.06,local.z);
        float jaw=(1.-smoothstep(.0,.086,local.y))*smoothstep(-.38,.18,local.z);
        float accent=.19*jaw*smoothstep(-.16,.89,headLight.y);
        float k=soft*key*(1.-min(.83,animeFaceLight*(1.14*face+2.*accent)));
        // Fade out the painted boundary at the temples. The rear skull
        // catches the studio key and counterlight on a smooth ellipsoid.
        vec3 dome=normalize((local-vec3(0.,.607,-.012))*vec3(1.48,1.,1.18));
        float sky=dot(dome,headLight);
        float bounce=dot(dome,headFill);
        float diff=sky-bounce;
        float lift=.5*(sky+bounce+sqrt(diff*diff+.182))+
          dome.x*(.08*dome.x+.67*headLight.x);
        float blur=.048+.158*animeSoftness;
        float broad=smoothstep(-.17,.96,lift);
        float spot=smoothstep(.21-blur,.21+blur,lift);
        float curved=mix(broad,spot,.54+.32*animeBands);
        float nape=(1.-smoothstep(.17,.29,local.y))*(1.-smoothstep(.05,.32,abs(local.x)));
        float rearKey=curved*(.92+.08*smoothstep(.3,.92,lift))*(1.-.17*nape);
        k=mix(rearKey,k,smoothstep(-.262,-.066,local.z));
        vec3 shadowTone=mix(vec3(.95,1.045,1.06),vec3(1.01,.725,.664),animeWarmth);
        vec3 day=vec3(1.175,1.546,1.586);
        vec3 color=skin*mix(day,shadowTone,min(1.4,2.*animeShadow*(1.-k)));
        vec2 cheek=(vec2(abs(local.x),local.y)-vec2(.219,.296))*vec2(9.,16.);
        color=mix(color,vec3(1.,.32,.26),.20*exp(-dot(cheek,cheek))*front);
        
    if(beard<.5){
    float tipMask=smoothstep(.31,.38,local.z);
    float edgeY=local.y-.268-.33*abs(local.x);
    float crease=1.-smoothstep(.004,.012,abs(edgeY));
    float noseInk=crease*(1.-smoothstep(.012,.049,abs(local.x)))*tipMask;
    color=mix(color,vec3(.18,.044,.04),.83*noseInk);
    color+=vec3(.22,.094,.035)*tipMask*exp(-dot(vec2(local.x+.01,local.y-.294),vec2(local.x+.01,local.y-.294))*4100.);
    }
    bool earSurface=dot(fold,fold)>.5;
        // Use the exterior of each projected shell, never a grazing
        // normal on an interior landmark. The ears have their own rim.
        float ink=headOutline(2.*animeInk,earSurface?.022:.0075);
        if(earSurface){
          // A curved inner fold runs from the root to the concha.
          vec2 p=fold.xy;
          float d=length((p-vec2(-.111,.13))*vec2(1.18,1.));
          float hollow=1.-smoothstep(.282,.897,d);
          float lip=(1.-smoothstep(.014,.1,abs(d-.67)))*smoothstep(-.46,.08,p.y);
          float inner=(1.-smoothstep(.017,.088,abs(d-.51)))*smoothstep(.22,.48,p.y);
          // The outer bowl and the projecting tragus meet below
          // the opening. Scale their strokes by the local slope.
          float ridge=p.x-.306+.112*cos(12.*(p.y-.081));
          float line=(1.-smoothstep(.025,.115,abs(ridge)))*(1.-smoothstep(.29,.47,abs(p.y-.01)));
          float rim=p.x+.57-4.3*p.y*p.y;
          float curve=abs(rim)*inversesqrt(1.+74.*p.y*p.y);
          float foldInk=(1.-smoothstep(.012,.065,curve))*(1.-smoothstep(.19,.36,p.x));
          float bowl=smoothstep(-.2,.27,ridge)*(1.-smoothstep(.28,.63,d));
          float outer=smoothstep(-.08,.36,fold.z);
          vec3 baseTone=mix(vec3(1.03,1.,1.07),vec3(1.17,1.35,1.40),smoothstep(-.85,-.14,fold.z));
          // Carry the head tone into the root. Restrict warm reflected
          // light and painted line work to the thin outer fold.
          vec3 earTone=skin*mix(baseTone,vec3(.868,.711,.68),outer*hollow);
          float rimLight=smoothstep(.54,.93,d)*(1.-smoothstep(.43,.88,p.x));
          color=mix(color,earTone,.37+.46*outer);
          color+=skin*vec3(.13,.019,.006)*animeWarmth*rimLight;
          float pigment=max(lip*.638+inner*.4,max(line*.55,foldInk*.33)+bowl*.13);
          color*=1.-outer*min(.92,2.*animeDetailInk*pigment);
          ink*=1.-smoothstep(.69,.94,p.x);
        }
        if(neckAmount>-.5){
          // The collar flares into the shoulders. A grazing normal on
          // this slope can draw a second edge inside the neck. Only
          // admit ink near the two flanks of the rotating neck axis.
          vec3 p=local-neckCenter;
          vec3 radius=p-neckAxis*dot(p,neckAxis);
          vec3 turn=axis-neckAxis*dot(axis,neckAxis);
          float inward=abs(dot(radius,turn))/max(.0001,length(radius)*length(turn));
          float flank=1.-smoothstep(.21,.51,inward);
          float rearJoin=smoothstep(.56,.93,neckAmount)*smoothstep(.19,.82,-axis.z);
          ink=animeOutline(n,normalize(sight),toEye)*flank*(1.-rearJoin);
          // Light the collar once and place the line after blending.
          vec3 lower=animeThroat(skin,dot(n,mat3(viewMatrix)*animeKey()),.115);
          // Use the moving neck cylinder for the broad shadow. The
          // stepped edge of the source cut must not draw a forked line.
          vec3 outward=radius/max(.0001,length(radius));
          float keySide=dot(outward,headLight);
          float fillSide=dot(outward,headFill);
          float level=dot(neckAxis,headLight);
          float anterior=smoothstep(-.2,.99,outward.z);
          float arch=smoothstep(.58,1.,-outward.z);
          // Roll the jaw shadow around the throat. Leave the nape
          // exposed to the counterlight below the base of the skull.
          float reach=.586+.12*arch-.506*anterior+.087*(.7-level)+.033*fillSide;
          float tilt=outward.x*headLight.x;
          reach+=.08*arch*tilt;
          float edge=.072+.156*animeSoftness+.13*arch;
          float under=smoothstep(reach-edge,reach+edge,mix(neckAmount,.25+2.18*dot(p,neckAxis),.75*anterior));
          float indirect=mix(keySide,.2+.8*fillSide,(1.-anterior)*(1.-under));
          float contact=.11+under*(.58+.61*anterior)*smoothstep(-.45,.85,level);
          contact+=.17*arch*smoothstep(.08,.6,neckAmount)*(1.-under)*smoothstep(.03,.98,level);
          contact*=1.-.56*anterior;
          contact+=.035*smoothstep(-.3,.35,tilt)*arch;
          vec3 throat=animeThroat(skin,indirect,contact);
          float collar=neckAmount<.25?smoothstep(0.,1.,dot(neckFade,vec4(local,1.))):1.;
          vec3 shaded=animeChinShade(mix(lower,throat,collar),skin,local,headLight,jawOpen);
          color=mix(shaded,color,smoothstep(.66,1.,neckAmount));
        }
        
   if(neckAmount>-.5){
     float underJaw=smoothstep(.08,.47,neckAmount)* (1.-smoothstep(.72,1.,neckAmount));
     color*=mix(vec3(1.),vec3(.69,.56,.67),underJaw);
   }
   if(beard>.5 && neckAmount<-.5 && !earSurface){
     float u=abs(local.x);
     float noseFront=smoothstep(.324,.38,local.z);
     float bridgeY=clamp((local.y-.268)/.16,0.,1.);
     float ridge=.078-.049*bridgeY;
     float noseWidth=clamp(.65*fwidth(u-ridge),.003,.014);
     float ridgeStroke=(1.-smoothstep(.009-noseWidth,.009+noseWidth,abs(u-ridge)))*smoothstep(.252,.284,local.y)*(1.-smoothstep(.385,.447,local.y));
     float nostril=1.-smoothstep(.003,.008,abs(local.y-.249-.023*smoothstep(.028,.073,u)));
     float noseBase=nostril*(1.-smoothstep(.070,.083,u));
     float ridgeLight=smoothstep(.26,.29,local.y)*(1.-smoothstep(.329,.421,local.y))*(1.-smoothstep(.004,.028,abs(local.x+.019)));
     float highSide=smoothstep(-.235,.235,axis.x);
     float farSide=mix(step(.0,local.x),step(local.x,.0),highSide);
     float cheekLight=mix(.11,.87,1.-farSide);
     float noseWing=(1.-smoothstep(.003,.009,abs(u-.074+.34*(local.y-.268))))*smoothstep(.261,.27,local.y)*(1.-smoothstep(.286,.301,local.y));
     color+=vec3(.57,.32,.115)*ridgeLight*noseFront;
     color=mix(color,vec3(.081,.014,.026),noseFront*max(max(.89*noseBase,.88*noseWing),.92*ridgeStroke*farSide));
     float cheekZoneInk=smoothstep(.194,.264,local.z)*smoothstep(.09,.132,u)*(1.-smoothstep(.265,.292,u))*cheekLight;
     float cheekCut=local.y-.31-.525*(u-.134)-1.12*(u-.155)*(u-.155);
     float facet=max(0.,1.-abs(u-.189)/.084);
     float planeShade=smoothstep(-.024*facet-.005,-.024*facet,cheekCut)*(1.-smoothstep(-.005,0.,cheekCut));
     float planeLight=smoothstep(.0,.004,cheekCut)*(1.-smoothstep(.021*facet,.021*facet+.004,cheekCut));
     color=mix(color,vec3(.145,.017,.024),cheekZoneInk*planeShade*.54);
     color+=vec3(.47,.279,.129)*planeLight*cheekZoneInk;
     float lipShade=(1.-smoothstep(.027,.043,u))*(1.-smoothstep(.003,.007,abs(local.y-.115+.073*jawOpen)));
     color=mix(color,vec3(.183,.042,.032),lipShade*.71*smoothstep(.31,.36,local.z));
     float lowerLid=.395+2.7*pow(abs(u-.151),2.);
     float crease=(1.-smoothstep(.002,.008,abs(local.y-lowerLid)))*smoothstep(.091,.128,u)*(1.-smoothstep(.206,.253,u));
     color=mix(color,vec3(.117,.025,.039),.61*crease*smoothstep(.177,.272,local.z));
     color=shortBeard(color,local,k,jawOpen);
   }
   color=mix(color,vec3(.13,.047,.039),ink*smoothstep(0.,.18,animeInk));
        gl_FragColor=vec4(color*shotTint,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=wm(e,n);for(let{geometry:d}of i.group.children){let m=d.attributes.position.count;d.attributes.neck||d.setAttribute("neck",new Tr(new Int8Array(m).fill(-1),1)),d.attributes.ear||d.setAttribute("ear",new Tr(m*3,3))}let s=i.group.children.map(d=>{let m=bm(d.geometry);return Object.assign(e.uniforms,m.uniforms),d.onBeforeRender=(g,p,A)=>{m.update(d,A),Object.assign(e.uniforms,m.uniforms),e.uniformsNeedUpdate=!0},d.userData.outline=m.uniforms.headSpans.value,m}),r=Bm(i.depth,n),o=Sm(i.depth,n);t.add(i.group,r.group,o.group);let a,c={};function l(d,m,g){g&&(c=g),m&&e.uniforms.skin.value.set(m);let p=JSON.stringify([d,c]);a!==p&&(e.uniforms.jawOpen.value=Ii.clamp(d.jawOpen??0,0,1),i.update(d),r.update(d,c),o.update(d),a=p)}function f(){for(let d of s)d.dispose();r.dispose(),o.dispose(),i.dispose(),e.dispose(),t.removeFromParent()}function h(d,m){d.animeHead.value=t.visible,t.visible&&(d.animeViewToHead.value.copy(t.matrixWorld).invert().multiply(m.matrixWorld),d.animeJawOpen.value=e.uniforms.jawOpen.value)}l({});let u=r.level+.02;return{group:t,head:i.head,update:l,dispose:f,projectChin:h,shading:d=>Jl(e.uniforms,d),eyeSeat:new I(0,u,i.depth(0,u))}}var zn=2*Math.PI;function Im(n,t){let e=new Map,i=[];for(let o=0;o<n.length;o+=3){let a=n[o],c=n[o+1],l=n[o+2];!t[a]&&!t[c]&&!t[l]?i.push(a,c,l):t[a]&&!t[c]&&!t[l]?e.set(c,l):t[c]&&!t[l]&&!t[a]?e.set(l,a):t[l]&&!t[a]&&!t[c]&&e.set(a,c)}let s=[],r=e.keys().next().value;for(;e.has(r);){s.push(r);let o=e.get(r);e.delete(r),r=o}if(e.size||s.length<3||r!==s[0])throw Error("Expected one closed neck opening");return{ring:s,triangles:Uint32Array.from(i)}}function fM(n,t,e){let i=a=>Math.atan2(t[3*a],t[3*a+2]-e),s=0;for(let a=1;a<n.length;a++)Math.abs(i(n[a]))<Math.abs(i(n[s]))&&(s=a);let r=n.slice(s).concat(n.slice(0,s)),o=r.map((a,c)=>i(a)+(c&&i(a)<-.5?zn:0));for(let a=1;a<o.length;a++)o[a]-o[a-1]>Math.PI&&(o[a]-=zn),o[a]<o[a-1]-Math.PI&&(o[a]+=zn);for(let a=0;a<5;a++)for(let c=0;c<o.length;c++){let l=c?o[c-1]:o.at(-1)-zn,f=c+1===o.length?o[0]+zn:o[c+1];o[c]=.5*o[c]+.25*(l+f)}return{ids:r,angles:o}}function hM(n,t,e){let i=t.angles.length,s=e.angles.length,r=({angles:c},l)=>l>=c.length?1/0:(c[l]+(l+1===c.length?c[0]+zn:c[l+1]))*.5,o=0,a=0;for(;o<i||a<s;){let c=t.start+o%i,l=e.start+a%s;r(t,o)<r(e,a)?n.push(c,t.start+ ++o%i,l):n.push(c,e.start+ ++a%s,l)}}function uM(n,t){let e=m=>n[3*m]/.2093,i=m=>(n[3*m+2]+.05)/.2455,s=Uint8Array.from({length:n.length/3},(m,g)=>+(n[3*g+1]<.38&&e(g)**2+i(g)**2<1)),r=Im(t,s),o=[],a=[],c=new Map;function l(m,g){if(s[m])return l(g,m);let p=m*s.length+g;if(c.has(p))return c.get(p);let A=e(m),x=i(m),v=e(g)-A,w=i(g)-x,C=A*v+x*w,M=v*v+w*w,B=(-C-Math.sqrt(C*C-M*(A*A+x*x-1)))/M,D=Math.atan2((A+B*v)*.2093,(x+B*w)*.2455),b=o.length;return o.push({a:m,b:g,t:B,theta:D<0?D+zn:D}),c.set(p,b),b}for(let m=0;m<t.length;m+=3){let g=s[t[m]]+s[t[m+1]]+s[t[m+2]];if(!g||g===3)continue;let p=[];for(let A=0;A<3;A++){let x=t[m+A],v=t[m+(A+1)%3];s[x]||p.push(~x),s[x]!==s[v]&&p.push(l(x,v))}for(let A=2;A<p.length;A++)a.push(p[0],p[A-1],p[A])}let f=o.map((m,g)=>g).sort((m,g)=>o[m].theta-o[g].theta),h=f.map(m=>o[m]),u=new Map(f.map((m,g)=>[m,g])),d=new Map(r.ring.map((m,g)=>[m,g+h.length]));return{...r,rim:h,angles:h.map(m=>m.theta),patch:a.map(m=>m<0?d.get(~m):u.get(m))}}var Qi=48,zu=Array.from({length:Qi},(n,t)=>t*zn/Qi);function Dm(n){let t=n.angles,e=t.length;return zu.map(i=>{i<t[0]&&(i+=zn);let s=0;for(;s+1<e&&t[s+1]<i;)s++;let r=(s+1)%e,o=t[r]+(r?0:zn),a=Fn((i-t[s])/(o-t[s]),0,1);return[n.start+s,n.start+r,a]})}var us=(n,t)=>new I().fromArray(n,3*t),rf=(n,[t,e,i])=>us(n,t).lerp(us(n,e),i);function dM(n,t,e,i){let s=new Uint8Array(i),r=new I,o=new I,a=new I,c=new I,l=new I,f=new I,h=new I,u=new I;return(d,m,g)=>{s.fill(0);for(let p=0;p<30;p++){let A=!1;for(let x=0;x<t;x+=3){let v=n[x],w=n[x+1],C=n[x+2];if(s[v]<p&&s[w]<p&&s[C]<p)continue;r.fromArray(d,3*v),o.fromArray(d,3*w),a.fromArray(d,3*C),c.fromArray(m,3*v).add(u.fromArray(m,3*w)).add(u.fromArray(m,3*C)).normalize(),l.subVectors(o,a),f.subVectors(a,r),h.subVectors(r,o),u.crossVectors(f,h);let M=u.dot(c),B=Math.min(.015**2,.055*Math.max(l.lengthSq(),f.lengthSq(),h.lengthSq())),D=Math.max(B,u.length()*g);if(M>=D*.9999)continue;l.cross(c),f.cross(c),h.cross(c),v<e&&l.set(0,0,0),w<e&&f.set(0,0,0),C<e&&h.set(0,0,0);let b=(D-M)/Math.max(1e-10,l.lengthSq()+f.lengthSq()+h.lengthSq());v>=e&&(r.addScaledVector(l,b).toArray(d,3*v),s[v]=p+1),w>=e&&(o.addScaledVector(f,b).toArray(d,3*w),s[w]=p+1),C>=e&&(a.addScaledVector(h,b).toArray(d,3*C),s[C]=p+1),A=!0}if(!A)break}}}function AM(n){let t=[],e=n.anchor,i=n.triangles;for(let s=0;s<i.length;s++){let r=i[s]*3,o=i[s%3===2?s-2:s+1]*3;e[r+1]>1.4&&e[r+1]<1.54&&t.push(r,o)}return(s,r)=>{let o=0,a=-1/0,c=1/0;for(let l=0;l<t.length;l+=2){let f=t[l],h=t[l+1],u=s[f+1],d=s[h+1];if(!(u<=r&&d>r))continue;let m=(r-u)/(d-u),g=s[f]+m*(s[h]-s[f]),p=s[f+2]+m*(s[h+2]-s[f+2]);o=Math.max(o,Math.abs(g)),a=Math.max(a,p),c=Math.min(c,p)}return{width:o,front:a,back:c}}}function Rm(n,t){let e=n.anchor,i=Uint8Array.from({length:n.vertexCount},(yt,Nt)=>+(Nt<24049&&e[3*Nt+1]>1.466-.01*ce(.012,.049,e[3*Nt+2]))),s=Im(n.triangles,i),r=t.getObjectByName("Anime face").geometry,o=r.attributes.position.array,a=uM(o,r.index.array);r.setIndex(new Gt(a.triangles,1));let c=fM(s.ring,e,0),l={angles:a.angles},f=4,h=8,u=f+h;c.start=0;let d=yt=>c.ids.length+(yt-1)*Qi;l.start=d(u);let m=l.start+a.rim.length,g=m+a.ring.length,p=new ie,A=[],x=new Float32Array(3*g),v=new Float32Array(g),w=new Float32Array(x.length),C=new Float32Array(Qi*3),M=new Float32Array(Qi*3),B=c,D;for(let yt=1;yt<=u;yt++){let Nt=yt===u?l:{angles:zu,start:d(yt)},Qt=yt<=f?.25*yt/f:.25+.75*(yt-f)/h;v.fill(Qt,Nt.start,Nt.start+Nt.angles.length),hM(A,B,Nt),yt===f&&(D=A.length),B=Nt}let b=dM(A,D,d(1),d(f+1));A.push(...a.patch.map(yt=>l.start+yt)),v.fill(1,m),p.setAttribute("position",new Gt(x,3).setUsage(Je)),p.setAttribute("normal",new Gt(w,3).setUsage(Je)),p.setAttribute("neck",new Gt(v,1)),p.setAttribute("ear",new Gt(new Int8Array(x.length),3)),p.setIndex(A);let y=new Pe(p,t.getObjectByName("Anime face").material);y.name="Anime neck",t.add(y);let E=Dm(c),Q=Dm(l),F=AM(n),R=n.jointNames.indexOf("neck_01"),L=n.jointNames.indexOf("neck_02"),z=new Be,k=new Be,O=new Be,q=new Be,$=new I,ct=new I,wt=new I,Dt,st,Bt,W,N;function lt(yt){let Nt=t.scale.x;z.copy(t.quaternion).invert();let Qt=J=>us(yt.joints,J),et=us(yt.restJoints,R).lerp(us(yt.restJoints,L),.57),{width:S,front:nt,back:ft}=F(yt.restBodyPositions??yt.restPositions,et.y);Dt=Fn(S*.94/Nt,.111,.221),st=Number.isFinite(nt)?Fn((nt-ft)*.48/Nt,.126,.222):Dt,Bt=Number.isFinite(nt)?Fn(((nt+ft)*.5-et.z)/Nt,-.045,.079):0,O.fromArray(yt.restRotations,4*L).normalize().invert(),k.fromArray(yt.rotations,4*L).normalize().multiply(O).premultiply(z);let ot=new I(0,1,0).applyQuaternion(k),at=ce(0,.63,-ot.z),It=new I(0,-.17-.16*at,.041).multiplyScalar(Nt),pt=It.clone().applyQuaternion(k).sub(It);pt.addScaledVector(ot,Math.max(0,-ot.z)*.13*Nt),O.fromArray(yt.restRotations,4*R).normalize().invert(),q.fromArray(yt.rotations,4*R).normalize().multiply(O).premultiply(z);let Pt=new I(0,1,0),T=ce(.6,.98,Math.abs(ot.x)),_=ce(.84,.99,ot.z)+ce(.7,.99,-ot.z),G=ot.z-wt.copy(Pt).applyQuaternion(q).z,K=Math.min(.16,Math.hypot(.16*T,.16*_,.13*ce(.28,.64,G)));K&&pt.addScaledVector(ot.lerp(Pt,.65).normalize(),Nt*K),t.position.add(pt.applyQuaternion(t.quaternion)),N=.72-.47*ce(.15,.38,G);let it=Math.abs(O.copy(k).invert().multiply(q).y);k.slerp(q,.58-.12*ce(.04,.19,it)),W=2*Math.atan2(k.y,k.w),W>Math.PI&&(W-=zn),W<-Math.PI&&(W+=zn),ct.copy(t.position),$.copy(Qt(R)).lerp(Qt(L),.57).sub(ct).applyQuaternion(z).divideScalar(Nt)}function vt(yt){let Nt=C.length;for(let Qt=1;Qt<=f;Qt++){let et=d(Qt)*3,S=v[d(Qt)],nt=w.subarray(et,et+Nt),ft=.65*ce(0,.04,S)*ce(.27,.15,S);M.set(nt);for(let ot=0;ot<6;ot++){C.set(nt);for(let at=0;at<Nt;at++){let It=(C[(at+Nt-3)%Nt]+C[(at+3)%Nt])*.5;nt[at]+=ft*(It-C[at])}}for(let ot=0;ot<Nt;ot+=3)yt.fromArray(M,ot),wt.fromArray(nt,ot).normalize().sub(yt).clampLength(0,.16).add(yt).normalize().toArray(nt,ot)}}function Mt(yt){let Nt=t.scale.x,Qt=r.attributes.normal.array;c.ids.forEach((At,bt)=>{wt.fromArray(yt.positions,At*3).sub(ct).applyQuaternion(z).divideScalar(Nt).toArray(x,3*bt),wt.fromArray(yt.normals,At*3).applyQuaternion(z).toArray(w,3*bt)}),a.ring.forEach((At,bt)=>{wt.fromArray(o,3*At).toArray(x,3*(m+bt)),wt.fromArray(Qt,3*At).toArray(w,3*(m+bt))}),a.rim.forEach(({a:At,b:bt,t:rt},dt)=>{let Wt=3*(l.start+dt);wt.fromArray(o,3*At).lerp(us(o,bt),rt).toArray(x,Wt),wt.fromArray(Qt,3*At).lerp(us(Qt,bt),rt).normalize().toArray(w,Wt)});let et=new I(0,1,0).applyQuaternion(k),S=-1/0;for(let At=0;At<c.ids.length;At++)S=Math.max(S,wt.fromArray(x,3*At).dot(et));let nt=Math.max(0,S+.026-$.dot(et)),ft=$.clone().addScaledVector(et,nt),ot=new I(0,1,.19).applyQuaternion(k).normalize(),{neckAxis:at,neckCenter:It,neckFade:pt}=y.material.uniforms;at.value.copy(ot),It.value.set(0,0,Bt).applyQuaternion(k).add(ft),pt.value.set(et.x,et.y,et.z,-S).multiplyScalar(1/(ft.dot(et)-S));let Pt=Q.map(At=>rf(x,At)),T=Q.map(At=>rf(w,At).normalize()),_=new I,G=new I,K=new I,it=new I,J=new I,kt=new I,_t=new I(0,1,0);for(let At=0;At<Qi;At++){let gt=function(tt,St,te,_e,ve,rn){let We=1-St;wt.copy(te).multiplyScalar(We*We*(1+2*St)).addScaledVector(_e,St*St*(1+2*We)).addScaledVector(ve,St*We*We).addScaledVector(rn,-We*St*St).toArray(x,3*(d(tt)+At))},bt=zu[At],rt=Math.sin(bt),dt=Math.cos(bt),Wt=rf(x,E[At]),jt=rf(w,E[At]).normalize(),Tt=new I(rt*Dt,0,dt*st+Bt).applyQuaternion(k).add(ft),$t=new I(rt,0,dt).applyQuaternion(k),U=ot.clone().addScaledVector($t,-Fn(jt.dot(ot)/Math.max(.3,jt.dot($t)),0,2.5)),Et=Math.max(.012,Tt.clone().sub(Wt).dot(ot)),xt=U.multiplyScalar(Et),ut=ot.clone().multiplyScalar(Et*.9);for(let tt=1;tt<=f;tt++)gt(tt,tt/f,Wt,Tt,xt,ut),wt.copy(jt).lerp($t,tt/f).normalize().toArray(w,3*(d(tt)+At));for(let tt=1;tt<h;tt++){let St=tt/h,te=bt-W*St,_e=te+W;K.set(Dt*Math.sin(te),0,st*Math.cos(te)+Bt).applyQuaternion(k).add(ft);let ve=(_e/zn+1)*Qi,rn=Math.floor(ve)%Qi,We=(rn+1)%Qi;_.copy(Pt[rn]).lerp(Pt[We],ve%1),G.copy(T[rn]).lerp(T[We],ve%1).normalize(),it.set(Math.sin(_e),0,Math.cos(_e));let Ua=ce(.4,-.9,it.z),co=_.distanceTo(K);J.copy(ot).multiplyScalar(co*(1.05+.18*Ua)),kt.copy(it).multiplyScalar(-G.y).addScaledVector(_t,G.dot(it)).normalize().multiplyScalar(co*(.83+.12*Ua)),gt(f+tt,St,K,_,J,kt)}}b(x,w,N),p.computeVertexNormals(),vt(it),c.ids.forEach((At,bt)=>wt.fromArray(yt.normals,At*3).applyQuaternion(z).toArray(w,3*bt)),a.ring.forEach((At,bt)=>wt.fromArray(Qt,At*3).toArray(w,3*(m+bt))),a.rim.forEach(({a:At,b:bt,t:rt},dt)=>wt.fromArray(Qt,3*At).lerp(us(Qt,bt),rt).normalize().toArray(w,3*(l.start+dt))),p.attributes.position.needsUpdate=!0,p.attributes.normal.needsUpdate=!0,p.computeBoundingSphere()}return{prepare:lt,update:Mt,removed:i,triangles:s.triangles,dispose:()=>p.dispose()}}var $n=On?24:40;function pM(n,t){let e=new Float32Array($n*9),i=new Float32Array(e.length),s=new Float32Array($n*3),r=[],o=[n[1]-.08,n[1],n[4]+.02];for(let f=0;f<$n;f++){let h=Ot*f/$n,u=Math.sin(h),d=Math.cos(h);s.set([u,0,d],f*3);for(let[m,g]of[1.44,1.49,1.52].entries()){let p=m*$n+f,A=t*[.356,.238,.222][m];if(e.set([.058*u,g,.058*d],p*3),i.set([A*u,o[m],A*d+n[m===2?5:2]],p*3),m===2)continue;let x=m*$n+(f+1)%$n;r.push(p,x,p+$n,p+$n,x,x+$n)}}let a={anchor:e,triangles:r,vertexCount:e.length/3,jointNames:["neck_01","neck_02"]},c=new Float32Array([0,0,0,1,0,0,0,1]),l={normals:s,restPositions:i,restRotations:c,restJoints:n,joints:new Float32Array(6),positions:new Float32Array($n*3),rotations:new Float32Array(8)};return{body:a,motion:l}}function Qm(n,t,e){let{body:i,motion:s}=pM(t,e),r=Rm(i,n.group),o=new Be,a=new Be,c=new I,l=new I,f=new I,h=new Be,u=new Be,d=new I,m=s.normals.slice(),g=new I().fromArray(t),p=new Be,A=new Be;return n.group.scale.setScalar(e),function(v,w,C){c.fromArray(v),l.fromArray(v,3),f.fromArray(v,6),u.fromArray(v,9).normalize(),n.group.rotation.set(w,C,0,"YXZ"),h.copy(n.group.quaternion),n.group.quaternion.premultiply(a.fromArray(v,21).normalize()),p.fromArray(v,13).normalize(),A.fromArray(v,17).normalize(),o.identity().slerp(h,.21).premultiply(p),a.identity().slerp(h,.54).premultiply(A),o.toArray(s.rotations),a.toArray(s.rotations,4),f.sub(l).applyQuaternion(A.invert()).applyQuaternion(a),l.sub(c).applyQuaternion(p.invert()).applyQuaternion(o).add(c),c.toArray(s.joints),l.toArray(s.joints,3);for(let M=0;M<s.positions.length;M+=3)d.fromArray(s.restPositions,M).sub(g).applyQuaternion(u).add(c).toArray(s.positions,M),d.fromArray(m,M).applyQuaternion(u).toArray(s.normals,M);n.group.position.set(0,-.262,.054).multiplyScalar(e).applyQuaternion(n.group.quaternion).add(l).add(f),r.prepare(s),r.update(s)}}var _n=n=>Z(n,"figure"),Lu=_n("#f2b34a"),va=_n("#251930"),mM=_n("#903b28");function zi(n,t,e,i,s,r,o=0){Ae(n,64,3,(a,c)=>{let l=a*Ot;return[e*Math.sin(l),t+Math.sin(l)*s+Math.cos(l)*o+i*(c-.5),(e+.043)*Math.cos(l)-.008]},r)}function of(n,t,e){let i=new es(t.map(a=>new I(...a))),s=new Ls(i,15,e,9,!1),r=s.attributes.position,o=new I;for(let a=0;a<=15;a++){let c=i.getPointAt(a/15),l=1-.97*X(a,7,15);for(let f=0;f<=9;f++){let h=a*10+f;o.fromBufferAttribute(r,h).lerp(c,1-l),r.setXYZ(h,o.x,o.y,o.z)}}s.computeVertexNormals(),Yt(n,s,va)}function gM(n){let t=Jt(771),e=["#271a26","#39212c","#422731","#311c28"].map(_n);Ut(n,[0,.552,-.163],[.396,.37,.354],va,28),Ut(n,[0,.77,-.064],[.412,.312,.488],va,24);for(let i=0;i<3;i++){let s=[14,11,8][i];for(let r=0;r<s;r++){let o=(r+.28*i)*Ot/s,a=[.348,.293,.172][i],c=[.774,.905,.982][i]+t()*.075-.317*(1-X(Math.cos(o),-.42,.64))*(1-i*.44);Ut(n,[a*Math.sin(o),c,a*Math.cos(o)*1.12-.033],[.112+t()*.042,.129,.128],e[r%4],10).rotation.set(t(),o,-.4-t()*.6)}}for(let i of[-1,1])of(n,[[.28*i,.88,.24],[.376*i,.64,.107],[.322*i,.321,.09]],.042),of(n,[[.27*i,.74,-.31],[.325*i,.45,-.304],[.265*i,.278,-.225]],.097);zi(n,.693,.437,.142,.033,mM),zi(n,.704,.443,.096,.033,Lu),zi(n,.659,.446,.013,.033,_n("#ffdd83")),of(n,[[-.024,.966,.337],[-.132,.862,.454],[-.223,.762,.449],[-.209,.666,.458],[-.153,.582,.422]],.043),of(n,[[.11,.98,.363],[.191,.894,.44],[.292,.8,.405],[.308,.602,.316]],.049)}function vM(n,{wrap:t,shawl:e}){if(Ut(n,[0,.79,-.081],[.46,.326,.537],_n(t?.[0]||"#454e86"),28),Ut(n,[0,.47,-.233],[.369,.32,.28],va),e){let s=_n(t[1]);for(let r of[-1,1]){let o=Ut(n,[r*.355,.384,-.16],[.092,e.length,.24],_n(t[0]),16);o.rotation.x=.18}zi(n,.7,.462,.171,e.slant,s),zi(n,.66,.468,.025,e.slant,Lu),zi(n,.81,.439,.093,-.7*e.slant,_n(t[0]));return}let i=_n(t?.[0]||"#404684");for(let[s,r]of[.125,-.094,.068,-.04].entries()){let o=Yt(n,new nn(.35,.098,10,46),s%2?i:_n(t?.[1]||"#6172a4"),[0,.945-s*.072,-.037]);o.rotation.set(Math.PI/2,0,0),o.rotateX(r),o.rotateY(r),o.scale.y=1.16}zi(n,.652,.449,.079,-.027,Lu),zi(n,.674,.451,.023,-.027,_n("#ffdf9e")),zi(n,.621,.45,.009,-.027,_n("#805136"));for(let s of[-1,1])fs(n,[[.39*s,.67,.095],[.346*s,.535,.096],[.327*s,.352,.075]],.041,va)}function zm(n,t,e){let{skin:i}=e,s=Tm(e.mature);n.add(s.group);let r=Xe(s.group);e.curls?gM(r):vM(r,e),s.head.material.uniforms.beard.value=Number(e.beard);let o=s.head.geometry.index,a=Qm(s,t,e.size),c=Am(s,r,e.features,o);if(e.grey&&fm(r,s.head,e.grey),um(r),e.woman){let d=Yt(r,$l(),_n(e.wrap[0]));d.scale.setScalar(1/e.size),d.position.set(0,.43,-.11)}let l={value:Nn("#ffffff")},f=new Map;s.group.traverse(d=>{let m=d.material;m?.isShaderMaterial&&(m.uniforms.shotTint=l),d.name.endsWith("brow")&&d.material.color.set("#32212a"),m?.isMeshBasicMaterial&&f.set(m,m.color.clone())});function h(d){l.value.set("#fff2e4").lerp(Nn("#e9c3d6"),d);for(let[m,g]of f)m.color.copy(g).multiply(l.value);s.shading(Pu(d))}function u(d,{clock:m},{turn:g,pitch:p,shock:A,eyes:x},v){let w=Math.max(x,1-Math.abs((m+e.blinkAt)%3.71-2.96)*9),C=v?.jawOpen??A*.34;c({lookX:g*.43,lookY:-p*.84,blinkLeft:w,blinkRight:w,browLeft:A*.64,browRight:A*.57,...v,jawOpen:C},i),a(d,p,g,C)}return{light:h,move:u,dispose:s.dispose}}var Zr=(n,t)=>Array.from({length:n.length/t},(e,i)=>n.subarray(i*t,(i+1)*t));var xM=On?.5:1;function Uu({coords:n,indices:t}){let e=new ie,i=new Gt(new Float32Array(n.length*1.5),3).setUsage(Je);return e.setAttribute("position",i),e.setIndex(new Gt(t,1)),e.setAttribute("uv",new Gt(n,2)),{layer:e,position:i}}var km=(n,t,e,i,s)=>(n*(1-i)+t*i)*(1-s)+e*s;function ku(n,{left:t,right:e,idle:i},{mix:s,calm:r}){let o=n.array;for(let a=0;a<o.length;a++)o[a]=km(t[a],e[a],i[a],s,r)*1e-4;n.needsUpdate=!0}var Fu=({left:n,right:t,idle:e},i,{mix:s,calm:r})=>km(n[i],t[i],e[i],s,r),xa=(n,{left:t,right:e,idle:i})=>({left:n[t],right:n[e],idle:n[i]});function wM(n,t,e,i){let s=t.layer.index.array,r=new Map;for(let p=0;p<s.length;p++){let A=s[p],x=s[p%3===2?p-2:p+1];r.delete(x+","+A)||r.set(A+","+x,[A,x])}let o=new Map([...r.values()].filter(([p])=>t.layer.attributes.uv.getY(p)>1.3)),a=[...o.keys()];if(!a.length||a.some(p=>!o.has(o.get(p))))throw Error("Open shoulder edge");let c=new ie,l=new Gt(new Float32Array(a.length*12),3);c.setAttribute("position",l);let f=[];for(let[p,A]of a.entries()){let x=a.indexOf(o.get(A));for(let v=0;v<3;v++){let w=p*4+v,C=x*4+v;f.push(C,w,w+1,C,w+1,C+1)}}c.setIndex(f);let h=Yt(n,c,Z(e,"figure").clone());h.material.userData={profile:"figure",collar:i},h.frustumCulled=!1;let u=new I,d=new Be,m=new I,g=new I;return function(A){u.fromArray(A),d.fromArray(A,9).normalize(),i.origin.value.copy(u),i.turn.value.makeRotationFromQuaternion(d).transpose();for(let[x,v]of a.entries()){l.copyAt(4*x,t.position,v),m.fromBufferAttribute(t.position,v).sub(u);for(let w=1;w<=3;w++){let C=w/3;g.set(0,w===3?-.034:w===1?.018:.009,0).applyQuaternion(d).addScaledVector(m,1-C).add(u),l.setXYZ(4*x+w,g.x,g.y,g.z)}}l.needsUpdate=!0,c.computeVertexNormals()}}var Lm=25,Um=6;function Fm(n,t,e,i={}){let s=Of[e.figure],{clips:r}=e,o=Zr(e.heads,Lm),a=Zr(e.grips,Um),c=Xe(n),l=Xe(c),{skin:f,cloth:h}={...s,...i},u={origin:{value:new I},turn:{value:new oe}},d=Zl(h,f,xM),m=t.layers.map((R,L)=>{let z={...Uu(R),frames:[]},k=d[L];L!==1&&(k.userData.collar=u),L===0&&(k.userData.sleeves=!0);let O=Yt(l,z.layer,k);return O.frustumCulled=!1,L!==2&&$p(O),z}),g=wM(l,m[0],h,u),p=zm(l,o[0],{...s,...i}),A=Yt(c,new He(1.28,.97),new sn({map:ef,transparent:!0,color:2495530,opacity:.76,depthWrite:!1}),[0,.012,0]);A.castShadow=!1;let x=new Float32Array(Lm),v=new Float32Array(Um),w=new oe,C=new Set,M="",B=0;function D(R,L){let[z]=r[R];for(let[k,{frames:O,position:q}]of m.entries())Zr(L[k],q.array.length).forEach(($,ct)=>O[z+ct]=$);C.add(R)}D("idle",e.standing);function b(R,L,z){let k=C.has(R)?R:"idle",[O,q]=r[k],$=k==="walk"?L%q:Math.max(0,Math.min(1,L))*(q-1),ct=[k,$,z].join();if(ct===M)return;M=ct;let wt=Math.floor($),Dt={left:O+wt,right:O+(wt+1)%q,mix:$-wt,idle:r.idle[0],calm:z};for(let st of m)ku(st.position,xa(st.frames,Dt),Dt),st.layer.computeVertexNormals();for(let[st,Bt]of[[o,x],[a,v]]){let W=xa(st,Dt);for(let N=0;N<Bt.length;N++)Bt[N]=Fu(W,N,Dt)}g(x);for(let st of[1,4,7])x[st]-=s.neckDrop}function y(R,L,z){if(c.visible=!!R,!R)return;let{x:k,y:O,z:q,heading:$,tilt:ct=0,phase:wt=0,walk:Dt}=R,{calm:st=0,breath:Bt=0,lean:W=0,slope:N=[0,0]}=R;b(kp(R),Dt==null?wt:Dt/s.step,st),c.position.set(k,O,q),c.rotation.set(ct,$,W),c.scale.set(1,1+.0042*Bt,1),A.rotation.set(-Math.PI/2-Math.atan(N[1]),Math.atan(N[0]),0);let{turn:lt=0,pitch:vt=0,shock:Mt=.04,eyes:yt=0}=R;p.move(x,L,{turn:lt+B,pitch:vt,shock:Mt,eyes:yt},z)}function E(){return l.updateWorldMatrix(!0,!1),new I(x[6],x[7],x[8]).applyMatrix4(l.matrixWorld)}function Q(R){let L=E();L.y-=.02;let{x:z,z:k}=new I(0,0,1).transformDirection(c.matrixWorld);return{target:L,angle:Math.atan2(z,k)+R}}function F(){return c.updateMatrix(),l.updateMatrix(),w.multiplyMatrices(c.matrix,l.matrix)}return{root:c,body:l,grips:v,learn:D,update:y,dispose(){for(let{map:R}of d)R.dispose();p.dispose()},bodyMatrix:F,gaze:Q,knows:R=>C.has(R),light:p.light,react(R){B=R}}}var wa=12,yM=(n,t)=>.05+.1*Math.sin(1.7*n)*Math.cos(1.3*t)+.04*Math.sin(n*5+t*4),Ou=(n,t)=>X(Math.abs(n),1.71,4)*yM(n,t);var bM=24,Om=8,Nm=.3,Hm=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),Nu=(n,t)=>Math.sqrt(Hm(n,t))||1;function MM(n,[t,e,i,s],r){let o=Nu(t,e),a=Nu(e,i),c=Nu(i,s),l=[0,1].map(u=>{let d=i[u]-e[u],m=a*((e[u]-t[u])/o-(i[u]-t[u])/(o+a)+d/a),g=a*(d/a-(s[u]-e[u])/(a+c)+(s[u]-i[u])/c);return{start:e[u],leave:m,square:3*d-2*m-g,cube:m+g-2*d}}),[f,h]=l;for(let u=0;u<r;u++){let d=u/r;n.push([f.start+d*(f.leave+d*(f.square+d*f.cube)),h.start+d*(h.leave+d*(h.square+d*h.cube))])}}function _M(n,t){let e=n.length,i=(o,a)=>[2*o[0]-a[0],2*o[1]-a[1]],s=o=>o<0?i(n[0],n[1]):o<e?n[o]:i(n[e-1],n[e-2]),r=[];for(let o=0;o<e-1;o++){let a=Hm(s(o),s(o+1)),c=Math.min(bM,Math.ceil(2*a/t));MM(r,[s(o-1),s(o),s(o+1),s(o+2)],c)}return r.push(n[e-1]),r}function EM(n,t){let e=[0];for(let a=1;a<n.length;a++){let[[c,l],[f,h]]=[n[a-1],n[a]];e.push(e[a-1]+Math.hypot(f-c,h-l))}let i=e.at(-1),s=Math.max(1,Math.ceil(i/t)),r=1;return{samples:Array.from({length:s+1},(a,c)=>{let l=i*c/s;for(;r<e.length-1&&e[r]<l;)r++;let f=tn((l-e[r-1])/(e[r]-e[r-1])),[[h,u],[d,m]]=[n[r-1],n[r]];return[h+(d-h)*f,u+(m-u)*f]}),length:i}}function CM(n){let t=[];for(let e=0;e<n.length-1;e+=Om){let i=Math.min(n.length-1,e+Om),[s,r]=n[Math.floor((e+i)/2)],o=n.slice(e,i+1);t.push({first:e,last:i,x:s,z:r,radius:Math.max(...o.map(a=>Math.hypot(a[0]-s,a[1]-r)))})}return t}function $r(n,{step:t=2.5}={}){let{samples:e,length:i}=EM(_M(n,t),t),s=i/(e.length-1),r=CM(e);function o(h,u,d={}){let m=1/0,g=0;for(let p of r)if(!(Math.hypot(p.x-h,p.z-u)-p.radius>=m))for(let A=p.first;A<p.last;A++){let x=e[A],v=e[A+1],w=v[0]-x[0],C=v[1]-x[1],M=tn(((h-x[0])*w+(u-x[1])*C)/(w*w+C*C)),B=Math.hypot(h-x[0]-M*w,u-x[1]-M*C);B>=m||(m=B,g=A+M)}return d.distance=m,d.position=g,d}function a(h,u={}){let d=h/s,m=Math.max(0,Math.min(e.length-2,Math.floor(d))),g=e[m],p=e[m+1];return u.x=g[0]+(p[0]-g[0])*(d-m),u.z=g[1]+(p[1]-g[1])*(d-m),u}let c={},l={};function f(h,u={}){return a(h-Nm,c),a(h+Nm,l),u.angle=Math.atan2(l.x-c.x,l.z-c.z),a(h,u)}return{corners:n,samples:e,length:i,nearest:o,pointAt:a,placeAt:f}}var gn={halfWidth:12,level:-1.45,depth:1.2,bank:1.05},Gm=3.4,BM=[18,70],PM=[12,26];function Vm(n,t,e){let i=$r(t.map(([a,c])=>P0(n,a,c)),{step:4}),s={},r=(a,c)=>i.nearest(a,c,s).distance-gn.halfWidth;function o(a,c,l){let f=r(a,c),h=Math.max(X(f,...BM),1-X(Math.hypot(a,c),...PM)),u=h===1?l:(gn.level+gn.bank)*(1-h)+l*h;if(f>Gm)return u;let d=e?1-X(Math.hypot(a-e.x,c-e.z),e.radius,e.radius+3):0,m=gn.depth-d*(gn.depth-(e?.depth??gn.depth));return gn.level+(u-gn.level)*X(f,0,Gm)-m*X(-f,-.1,3)}return{course:i,waterGap:r,bed:o}}var Xm=new Float64Array(4),Wm=new Float64Array(4);function jm(n,t){let e=t*t,i=e*t;n[0]=(2*e-i-t)/2,n[1]=(3*i-5*e+2)/2,n[2]=(4*e-3*i+t)/2,n[3]=(i-e)/2}function Ym({spacing:n,half:t,decimetres:e}){let i=2*t+1,s=r=>Math.max(0,Math.min(i-1,r));return(r,o)=>{let a=r/n+t,c=o/n+t,l=Math.floor(a),f=Math.floor(c);jm(Xm,a-l),jm(Wm,c-f);let h=0;for(let u=0;u<4;u++)for(let d=0;d<4;d++)h+=Wm[u]*Xm[d]*e[s(f+u-1)*i+s(l+d-1)];return h/10}}var qm={jordan:{spacing:30,half:8,decimetres:[570,502,424,338,259,206,166,116,64,28,3,-15,-22,-19,-14,-11,-9,569,489,383,289,223,178,133,77,33,8,-11,-22,-24,-21,-17,-14,-12,570,485,360,259,201,159,103,44,10,-7,-18,-24,-24,-22,-19,-18,-16,542,448,330,240,188,141,78,24,-3,-17,-22,-23,-21,-20,-21,-20,-18,507,406,307,235,185,129,63,17,-7,-20,-22,-19,-16,-16,-17,-16,-13,499,395,304,239,189,128,61,17,-7,-19,-19,-14,-11,-10,-10,-7,-6,497,392,302,239,190,134,70,22,-8,-20,-19,-13,-8,-5,-4,-4,-5,485,383,294,231,186,138,83,30,-7,-22,-22,-16,-9,-4,-2,-4,-5,474,383,292,225,179,136,89,41,0,-21,-25,-21,-12,-4,-1,-3,-4,461,386,299,229,180,138,99,58,15,-16,-28,-25,-16,-7,-2,-4,-7,475,411,327,255,200,158,124,86,40,-2,-25,-27,-19,-11,-7,-9,-14,532,472,389,313,247,197,158,117,71,26,-9,-24,-21,-14,-11,-13,-18,567,513,448,392,325,254,195,144,100,57,12,-18,-22,-15,-12,-13,-17,558,512,477,458,410,331,250,187,138,87,32,-10,-23,-16,-11,-11,-14,535,506,489,487,465,400,315,245,192,133,59,-1,-23,-19,-11,-11,-13,516,502,489,484,467,415,341,278,230,169,82,9,-21,-21,-14,-13,-17,499,487,474,461,437,387,325,273,234,176,87,15,-18,-24,-18,-16,-19]},sukkot:{spacing:30,half:8,decimetres:[-72,-67,-61,-58,-54,-46,-37,-34,-36,-26,-11,6,23,36,46,58,71,-81,-77,-71,-67,-63,-56,-46,-41,-41,-35,-24,-7,14,30,43,54,64,-86,-82,-76,-70,-67,-62,-53,-44,-41,-41,-37,-22,0,21,36,45,52,-81,-78,-73,-67,-64,-62,-55,-46,-40,-41,-44,-35,-16,8,24,32,35,-69,-66,-63,-59,-57,-56,-50,-42,-35,-35,-42,-41,-28,-8,6,13,14,-59,-55,-51,-49,-47,-44,-38,-30,-24,-26,-34,-38,-33,-22,-15,-8,-6,-52,-47,-43,-40,-37,-33,-26,-17,-12,-16,-22,-26,-24,-19,-18,-16,-15,-47,-42,-38,-35,-31,-26,-18,-8,-2,-4,-4,0,2,2,-2,-6,-9,-44,-38,-34,-31,-27,-22,-15,-6,0,2,10,23,30,26,19,12,6,-41,-35,-29,-27,-24,-20,-14,-7,0,5,14,29,42,43,37,29,22,-39,-32,-26,-23,-19,-13,-5,2,8,12,18,31,45,49,49,44,39,-38,-31,-24,-17,-4,13,29,38,40,34,30,37,45,48,50,50,52,-40,-32,-22,-3,26,64,92,107,108,87,56,43,43,44,44,48,58,-45,-37,-19,13,59,111,148,169,178,150,92,53,43,40,40,45,60,-48,-37,-15,20,67,117,151,173,185,161,104,59,43,38,37,44,57,-49,-36,-13,15,50,84,106,121,127,110,77,52,41,36,37,45,53,-48,-34,-15,5,29,49,60,65,64,55,48,45,40,36,38,45,52]},penuel:{spacing:30,half:8,decimetres:[-822,-815,-812,-811,-808,-798,-783,-766,-748,-733,-723,-712,-682,-627,-542,-432,-304,-794,-769,-750,-742,-746,-755,-764,-768,-774,-778,-775,-769,-759,-727,-651,-526,-380,-740,-687,-642,-615,-611,-629,-654,-676,-700,-725,-740,-751,-764,-764,-716,-603,-454,-712,-634,-559,-504,-477,-482,-507,-538,-574,-614,-652,-687,-723,-752,-747,-673,-545,-723,-630,-530,-443,-384,-362,-373,-405,-447,-491,-538,-591,-647,-705,-745,-723,-631,-756,-660,-544,-430,-337,-277,-259,-278,-318,-364,-414,-474,-543,-624,-705,-738,-687,-803,-704,-580,-451,-330,-230,-169,-153,-179,-224,-280,-346,-424,-522,-638,-724,-713,-845,-742,-613,-482,-350,-223,-120,-62,-54,-84,-138,-213,-305,-420,-563,-691,-720,-864,-769,-640,-512,-381,-246,-127,-43,0,7,-22,-93,-193,-316,-475,-636,-709,-870,-804,-678,-550,-425,-299,-189,-108,-47,-2,10,-27,-103,-214,-377,-565,-686,-867,-848,-741,-610,-486,-377,-293,-230,-169,-105,-56,-41,-65,-142,-296,-499,-657,-845,-884,-817,-693,-566,-472,-415,-369,-313,-246,-174,-114,-86,-120,-250,-450,-624,-795,-887,-874,-777,-657,-566,-511,-468,-422,-365,-289,-209,-147,-139,-233,-412,-581,-726,-852,-896,-844,-737,-627,-542,-483,-448,-415,-362,-290,-218,-176,-227,-371,-514,-679,-808,-895,-881,-779,-640,-517,-440,-404,-386,-363,-324,-266,-205,-212,-307,-414,-691,-796,-891,-889,-783,-628,-486,-393,-338,-305,-290,-283,-259,-207,-180,-220,-286,-765,-836,-901,-878,-765,-609,-463,-357,-279,-217,-183,-188,-206,-190,-146,-132,-156]},karkor:{spacing:60,half:21,decimetres:[87,91,94,99,101,100,99,96,91,87,81,77,72,69,72,74,72,69,65,74,91,119,170,214,241,264,261,267,337,367,371,359,368,411,432,425,407,368,343,358,346,363,409,81,85,89,92,94,94,93,90,85,81,77,72,68,64,67,71,73,63,67,96,132,150,175,193,207,245,283,294,338,370,368,362,378,414,432,424,406,372,366,390,378,359,389,77,80,83,87,87,87,86,85,80,75,72,70,63,62,64,68,70,58,65,95,115,126,146,167,204,247,280,302,334,355,329,310,333,395,405,384,389,390,387,409,410,385,380,74,76,77,80,81,81,80,79,77,72,68,65,58,57,61,64,67,62,56,74,91,113,147,172,208,230,237,263,308,331,296,258,291,366,363,312,340,392,416,431,435,423,403,70,70,71,72,76,74,73,73,72,68,64,61,55,54,56,59,62,64,56,60,79,96,118,143,175,180,214,266,278,272,247,225,277,340,328,270,294,363,414,440,447,451,444,64,64,66,67,68,67,69,68,66,62,59,55,51,50,52,55,59,61,58,50,60,69,84,110,133,170,224,224,197,190,198,226,269,295,268,233,248,286,334,373,399,430,457,58,58,59,61,63,65,63,64,61,56,53,51,49,44,50,53,54,55,56,48,50,54,66,86,116,155,166,151,161,201,236,267,270,245,207,214,253,280,298,320,347,383,438,51,52,54,56,57,57,57,57,55,51,47,48,46,41,47,49,52,52,52,48,44,49,56,67,87,107,113,147,201,247,258,245,217,189,183,211,261,322,371,402,425,448,474,45,46,49,51,52,52,51,51,48,47,44,45,43,36,42,46,49,50,50,48,40,44,46,51,65,79,103,155,205,219,196,169,157,175,219,244,247,290,373,433,453,470,491,41,43,44,45,46,46,45,44,42,42,41,43,41,37,39,41,48,49,49,44,42,38,40,44,55,64,80,120,157,148,129,132,155,209,285,321,313,286,308,356,384,438,477,35,38,38,41,41,41,41,39,38,40,39,41,37,35,37,37,43,45,44,39,40,37,36,37,43,50,58,82,104,101,115,149,192,235,289,317,344,350,328,331,366,426,473,31,33,34,34,37,36,36,34,35,37,38,38,33,31,36,35,40,43,41,37,37,37,34,30,32,40,54,66,78,93,126,174,216,235,236,242,311,359,334,331,341,362,429,28,29,29,31,34,33,31,31,32,33,34,34,32,31,34,33,33,37,37,34,31,33,31,27,27,35,49,58,66,83,124,168,180,174,176,221,293,307,266,256,262,297,364,24,24,24,28,30,29,27,29,30,28,32,27,28,29,31,31,30,32,34,30,27,30,28,27,26,27,36,46,52,65,93,120,124,130,156,204,236,227,209,215,258,323,355,19,19,21,24,24,25,23,25,26,30,28,23,26,28,28,28,29,32,32,26,25,26,26,22,24,22,27,34,39,46,65,87,97,117,156,186,179,171,197,250,298,327,314,15,17,17,20,20,21,19,21,24,26,24,21,25,25,22,23,25,28,26,23,20,21,22,19,19,20,21,23,26,33,48,65,89,140,180,170,146,177,239,289,288,267,242,12,13,14,15,16,17,17,18,20,21,19,18,22,21,20,21,20,23,21,19,18,18,18,16,16,19,17,16,18,25,37,54,91,148,172,142,132,174,228,262,239,206,193,8,10,9,12,13,12,15,16,17,17,17,16,17,20,20,21,16,18,17,17,16,14,14,12,14,15,16,13,13,19,27,42,76,119,128,113,130,160,189,207,190,167,162,7,7,8,9,9,9,11,12,14,13,13,12,13,16,18,20,14,13,13,13,12,11,9,10,12,12,9,9,9,15,24,35,55,79,91,117,154,162,153,152,149,140,141,5,4,4,5,7,7,8,8,9,11,10,10,11,14,15,16,14,11,9,10,10,8,7,8,9,10,4,5,8,13,22,34,47,63,97,140,145,125,113,116,120,131,146,-1,0,0,2,4,3,5,5,6,5,6,7,10,10,10,12,11,8,7,7,8,4,3,6,6,5,2,2,4,9,16,28,39,53,88,111,100,91,96,108,128,169,189,-5,-4,-2,-1,0,-1,1,3,2,1,4,6,9,7,6,7,8,6,5,4,2,0,0,4,3,3,1,0,0,5,14,22,32,44,59,68,74,87,117,156,172,233,276,-8,-8,-7,-4,-3,-3,-1,-1,-5,-2,1,4,6,4,2,3,2,3,3,1,-1,-1,-3,-1,-2,-2,-3,-5,-3,2,12,19,30,41,50,57,69,105,165,222,239,274,310,-12,-12,-11,-8,-8,-7,-6,-8,-6,-2,0,2,2,1,-1,-2,-2,0,0,-1,-2,-3,-5,-6,-6,-5,-9,-8,-6,0,7,17,26,34,43,50,59,96,163,230,251,245,234,-17,-17,-16,-12,-12,-11,-11,-11,-5,-4,-3,-1,-1,-2,-4,-6,-5,-5,-4,-5,-3,-5,-7,-9,-10,-7,-8,-10,-11,-6,2,11,19,28,34,39,44,73,132,184,183,163,167,-20,-19,-18,-16,-15,-12,-14,-11,-9,-7,-5,-4,-6,-7,-9,-9,-9,-8,-7,-8,-5,-8,-10,-12,-14,-11,-10,-12,-15,-10,-3,3,10,17,25,26,30,50,90,119,117,147,195,-26,-26,-24,-22,-20,-16,-18,-16,-14,-9,-9,-9,-10,-10,-12,-13,-12,-12,-12,-12,-9,-11,-14,-16,-17,-15,-15,-16,-18,-15,-9,-4,2,9,12,14,21,37,58,76,110,166,184,-33,-31,-32,-29,-23,-19,-20,-21,-16,-12,-13,-13,-14,-15,-17,-16,-14,-15,-16,-15,-12,-14,-17,-20,-20,-19,-19,-20,-20,-20,-18,-13,-7,-2,2,4,13,29,45,58,90,125,119,-32,-33,-35,-33,-28,-23,-26,-24,-18,-16,-17,-18,-18,-19,-20,-19,-18,-18,-18,-18,-18,-20,-21,-24,-23,-24,-22,-23,-22,-22,-21,-18,-16,-12,-8,-4,6,20,32,43,62,80,86,-16,-24,-32,-37,-33,-30,-27,-24,-21,-20,-20,-22,-22,-22,-24,-25,-22,-20,-20,-21,-20,-23,-24,-27,-25,-27,-27,-27,-26,-26,-27,-25,-23,-20,-16,-13,-3,9,22,35,50,62,89,-9,-16,-21,-31,-36,-31,-27,-24,-25,-23,-24,-25,-25,-24,-27,-29,-28,-25,-25,-25,-25,-27,-26,-29,-29,-31,-29,-29,-30,-30,-28,-30,-27,-25,-23,-17,-8,4,17,30,42,51,82,-4,-11,-17,-28,-40,-34,-31,-29,-28,-28,-28,-27,-30,-31,-30,-31,-32,-29,-30,-28,-29,-31,-32,-34,-33,-33,-33,-34,-33,-33,-33,-33,-32,-32,-28,-22,-12,-1,9,23,33,37,52,-3,-7,-14,-25,-38,-37,-33,-32,-31,-32,-32,-31,-32,-33,-33,-35,-34,-35,-34,-34,-33,-34,-35,-36,-37,-37,-34,-36,-36,-36,-37,-35,-35,-36,-32,-25,-17,-8,2,13,19,23,28,-3,-7,-11,-20,-35,-41,-36,-33,-33,-35,-35,-35,-36,-36,-37,-38,-38,-40,-38,-37,-35,-38,-39,-39,-38,-40,-37,-40,-40,-39,-38,-39,-40,-40,-35,-31,-22,-14,-6,3,6,9,17,-2,-10,-16,-23,-33,-42,-42,-36,-35,-36,-37,-38,-40,-39,-41,-40,-41,-41,-41,-40,-41,-41,-41,-41,-42,-43,-42,-43,-44,-42,-41,-41,-44,-43,-41,-36,-29,-21,-15,-7,-4,3,12,-3,-9,-15,-21,-26,-35,-44,-42,-36,-38,-37,-39,-42,-42,-44,-42,-42,-44,-43,-44,-45,-44,-43,-46,-44,-45,-44,-45,-46,-44,-45,-43,-46,-47,-45,-39,-34,-28,-22,-15,-8,2,12,0,-6,-11,-17,-24,-31,-44,-48,-42,-38,-38,-40,-44,-43,-44,-44,-44,-46,-47,-49,-46,-47,-47,-48,-48,-46,-48,-48,-50,-50,-48,-45,-49,-51,-48,-44,-38,-33,-26,-19,-11,-1,9,2,-4,-11,-17,-24,-33,-41,-42,-50,-48,-43,-42,-44,-47,-48,-48,-49,-49,-50,-50,-48,-51,-50,-50,-51,-49,-51,-51,-52,-53,-52,-49,-53,-54,-50,-45,-39,-35,-28,-20,-12,-3,5,4,-2,-11,-18,-26,-33,-35,-37,-42,-50,-48,-47,-46,-47,-49,-51,-51,-51,-51,-51,-51,-53,-53,-49,-53,-54,-54,-54,-55,-55,-54,-51,-56,-56,-51,-46,-41,-36,-29,-22,-15,-6,2,5,-4,-12,-17,-22,-26,-30,-34,-38,-44,-51,-47,-43,-45,-49,-53,-56,-54,-52,-53,-54,-53,-54,-55,-56,-57,-59,-57,-58,-58,-58,-56,-56,-58,-52,-49,-44,-37,-29,-21,-16,-9,0,1,-4,-8,-13,-18,-23,-29,-34,-39,-42,-49,-53,-46,-45,-48,-49,-54,-57,-54,-55,-54,-56,-56,-58,-59,-61,-61,-62,-63,-62,-62,-60,-62,-61,-55,-52,-46,-38,-29,-23,-18,-11,-4,4,1,-3,-11,-16,-22,-29,-34,-38,-43,-46,-52,-52,-47,-48,-51,-53,-58,-59,-56,-55,-57,-57,-61,-59,-62,-63,-64,-66,-67,-69,-64,-64,-62,-60,-55,-47,-39,-32,-26,-21,-15,-10,6,1,-5,-11,-17,-22,-26,-30,-35,-43,-47,-51,-53,-49,-50,-51,-51,-56,-60,-61,-58,-60,-60,-61,-61,-63,-66,-66,-68,-68,-71,-68,-66,-65,-60,-55,-48,-42,-36,-29,-24,-19,-14]},ofra:{spacing:30,half:8,decimetres:[-446,-437,-426,-415,-402,-389,-373,-353,-334,-316,-295,-275,-260,-249,-235,-217,-198,-457,-444,-432,-420,-407,-393,-378,-362,-346,-330,-311,-294,-280,-267,-252,-236,-217,-455,-441,-427,-411,-395,-377,-359,-344,-331,-320,-308,-296,-284,-271,-257,-242,-223,-444,-427,-406,-383,-358,-332,-307,-287,-272,-266,-267,-268,-264,-251,-235,-219,-201,-423,-401,-370,-336,-300,-262,-228,-199,-182,-182,-198,-219,-223,-207,-184,-164,-145,-393,-369,-328,-280,-230,-182,-139,-106,-93,-104,-133,-164,-174,-155,-126,-99,-77,-354,-336,-286,-224,-163,-106,-61,-33,-30,-52,-88,-119,-129,-112,-81,-47,-19,-317,-306,-253,-185,-118,-59,-18,0,-2,-25,-56,-80,-84,-65,-33,4,35,-291,-285,-237,-172,-106,-52,-18,-3,0,-9,-26,-37,-31,-9,22,58,89,-279,-271,-232,-176,-119,-72,-43,-22,-4,7,9,12,24,47,75,109,141,-268,-256,-223,-179,-132,-93,-62,-33,-4,20,37,52,71,94,122,153,187,-249,-234,-207,-171,-133,-99,-64,-31,-1,26,54,81,107,132,159,191,225,-229,-212,-191,-161,-126,-92,-55,-24,3,32,66,103,135,162,191,223,259,-216,-195,-176,-151,-119,-85,-49,-21,6,37,73,116,156,187,218,252,290,-210,-186,-166,-141,-114,-83,-47,-19,9,39,77,123,167,204,238,273,311,-212,-186,-161,-135,-110,-80,-47,-16,14,46,85,132,178,218,253,289,327,-224,-194,-163,-133,-105,-75,-44,-12,22,58,101,149,193,231,266,303,343]},shechem:{spacing:30,half:8,decimetres:[685,622,564,512,455,404,365,337,313,285,254,218,176,133,100,77,60,552,512,468,432,389,336,288,252,223,199,180,154,115,78,53,35,24,427,402,373,347,312,263,218,184,153,132,126,112,76,39,16,0,-13,328,308,285,258,225,192,167,144,114,90,84,78,47,11,-11,-26,-41,245,224,198,171,147,134,124,107,82,58,46,38,18,-8,-25,-40,-58,153,131,111,95,85,81,73,58,44,33,24,15,1,-18,-35,-54,-75,75,61,50,39,34,31,25,20,17,18,19,16,1,-21,-46,-73,-97,45,35,23,9,3,-2,-3,3,6,7,12,12,-1,-23,-52,-84,-115,48,39,24,4,-11,-15,-12,-3,0,-1,0,-2,-13,-33,-61,-93,-128,68,60,46,18,-11,-19,-12,-2,-1,-8,-14,-20,-28,-46,-74,-108,-142,91,77,57,26,-2,-9,-5,3,2,-13,-25,-32,-39,-58,-90,-126,-160,104,81,47,16,0,-3,-2,3,-1,-18,-32,-41,-55,-85,-122,-152,-177,112,87,51,20,2,-7,-10,-11,-18,-37,-52,-67,-90,-128,-163,-180,-191,118,94,64,39,15,-4,-17,-29,-42,-59,-75,-98,-125,-158,-190,-203,-211,124,107,88,68,46,16,-10,-32,-49,-62,-80,-105,-133,-163,-198,-220,-234,155,140,128,113,91,55,18,-11,-34,-52,-71,-96,-128,-166,-203,-227,-246,209,186,175,165,145,110,67,29,-6,-35,-54,-72,-107,-155,-195,-223,-246]}},Jm={jordan:[[345,-179],[235,-161],[154,-171],[93,-151],[53,-117],[13,-102],[4,-43],[-15,-20],[-19,4],[2,34],[72,101],[93,146],[105,211],[178,367]]};var SM=26,Hu=Hi.hills,TM=n=>n<Hu?Hu*(n-wa)/((Hu-wa)*n):1;function DM(n){let t=Ym(qm[n]),[e,i]=Nf(n,1,0),[s,r]=Nf(n,0,1);return(o,a)=>t(e*o+s*a,i*o+r*a)}function IM(n){return(t,e)=>{let i=Math.hypot(t,e);if(i<=wa)return Ou(t,e);let s=TM(i),r=X(i,wa,SM),o=n(t*s,e*s);return r===1?o:Ou(t,e)*(1-r)+o*r}}function RM(n){let t=DM(n),e=IM(t),i=yn[n].hasRiver?Vm(n,Jm[n],yn[n].ford):null;return{measured:t,river:i,height:i?(s,r)=>i.bed(s,r,e(s,r)):e}}var Gu=Object.fromEntries(Object.keys(yn).map(n=>[n,RM(n)])),Li=(n,t,e)=>Gu[n].height(t,e),QM={x:0,z:0,turn:0},En=n=>we(n).stand??QM;function Ln(n,t,e){let{x:i,z:s,turn:r}=En(n),o=Math.cos(r),a=Math.sin(r);return{x:i+t*o+e*a,z:s-t*a+e*o}}function Ys(n){let{x:t,z:e}=En(n);return Li(Ie(n),t,e)}function Km(n){let t=Ys(n),e=Ie(n);return(i,s)=>{let r=Ln(n,i,s);return Li(e,r.x,r.z)-t}}var Xu={};Ee(Xu,{build:()=>NM,saddleHeight:()=>ya});function af(n,t,e,i=0){let s=new nn(e,.21*e,6,20,1.24*Math.PI),r=s.attributes.position;for(let a=0;a<r.count;a++){let c=a%21/20,l=c*Math.PI*1.24,f=e*(1-.26*Math.sin(c*Math.PI)),h=new I(f*Math.cos(l),f*Math.sin(l),0);h.lerp(new I().fromBufferAttribute(r,a),Math.sin(c*Math.PI)),r.setXYZ(a,...h)}s.computeVertexNormals();let o=Yt(n,s,Z("#ffcd64"),t);return o.rotation.set(0,i,.88*Math.PI),o}var Ht=()=>new Re;function ge(n,t,e,i){return Yt(n,new bn(...e),Z(i),t)}function Ai(n="world"){let t=new ke({vertexColors:!0,roughness:.94,side:xe});return t.userData.profile=n,t}function Zm(n){let t=tf(n);for(let e of n.children)e.geometry.dispose();return t.deleteAttribute("uv"),t}var pi=n=>jr(Zm(n));function ee(n,t,e){return Yt(n,pi(t),Ai(e))}function cf(n,t,e){return Yt(n,Zm(t),Ai(e))}var lf=Z("#362132"),mi=Z("#ba7841"),zM=Z("#e5a667"),Vu=Z("#7c422c"),ff=Z("#552633");function LM(n){Lt(n,[.48,1.27,0],[.88,1.55,0],.277,mi,.153),Ut(n,[.855,1.53,0],[.17,.17,.154],mi),Lt(n,[.84,1.49,0],[1.04,2.18,0],.159,mi,.101),Ut(n,[1.15,2.209,0],[.24,.144,.123],mi),Ut(n,[1.315,2.163,0],[.176,.092,.116],zM,10),Ut(n,[1.33,2.107,0],[.132,.054,.087],mi,9);for(let t of[-1,1])Ut(n,[1.133,2.239,.117*t],[.032,.024,.016],lf,7),Ut(n,[1.427,2.188,.084*t],[.023,.011,.008],lf,6),Lt(n,[1.01,2.246,.062*t],[.933,2.386,.104*t],.048,mi,.014),fs(n,[[1.38,2.237,0],[1.36,2.16,.118*t],[1.31,2.055,0]],.014,ff,8),fs(n,[[1.36,2.16,.118*t],[.92,1.89,.2*t],[.26,1.953,.16*t]],.009,ff)}function UM(n,t){for(let e of[-1,1]){let i=(s,r)=>[-.5+.88*s,1.23+r*(.57+.11*Math.sin(Math.PI*s))+.025*Math.sin(s*7),e*(.345-.16*r**4+.016*Math.cos(20*s))];Ae(n,12,6,i,Z("#922e35"));for(let s of[.06,.15])Ae(n,12,1,(r,o)=>{let a=i(r,s+o*.033);return a[2]+=e*.005,a},Z("#efb358"));Lt(n,[.27*e,1.79,0],[.32*e,2.09,0],.052,Vu,.036),t&&fs(n,[[.78,1.82,0],[.93,1.7,e*.167],[1.044,1.57,0]],.026,ff)}if(Ut(n,[0,1.937,0],[.32,.085,.209],Vu),t){for(let e of[-1,1])Lt(n,[1.044,1.57,0],[1.06,1.496,e*.084],.008,ff);af(n,[1.06,1.46,0],.091,Math.PI/2)}}function kM(n,t){let e=Ht();Ut(e,[0,1.28,0],[.82,.423,.318],mi),Ut(e,[-.14,1.57,0],[.46,.425,.309],mi,10),Lt(e,[-.682,1.35,0],[-.947,.947,0],.045,mi,.02),Ut(e,[-.946,.925,0],[.041,.091,.04],Vu,6);let i=()=>e.children.reduce((a,{geometry:c})=>a+(c.index??c.attributes.position).count,0),s=i();LM(e);let r=i();UM(e,t);let o=(t?cf:ee)(n,e,"figure");return{torso:o,glance:t&&FM(o.geometry,s,r)}}function FM({attributes:n},t,e){let{position:i,normal:s}=n,r=i.array.slice(t*3,e*3),o=s.array.slice(t*3,e*3),a=0;return c=>{if(c===a)return;a=c;let l=Math.sin(c),f=Math.cos(c);for(let h=t;h<e;h++){let u=(h-t)*3,d=r[u]-.58,m=r[u+2];i.setX(h,.58+d*f+m*l),i.setZ(h,m*f-d*l),s.setX(h,o[u]*f+o[u+2]*l),s.setZ(h,o[u+2]*f-o[u]*l)}i.needsUpdate=s.needsUpdate=!0}}function OM(n){let t=Ai("figure"),e=new Ce,i=(c,l,f)=>{let h=Ht();c?(Lt(h,[0,.08,0],[0,-.6,0],c,f,l),Ut(h,[0,-.6,0],[l*1.17,l*1.17,l*1.17],f,7)):Ut(h,[.038,0,0],[.109,.061,.072],lf,7);let u=new ze(pi(h),t,4);return u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,n.add(u),u},s=i(.126,.058,mi),r=i(.056,.038,Z("#a26138")),o=i(0,0,lf);function a(c,l,f,h,u,d){e.position.set(f,h,u*.163),e.rotation.z=d,e.updateMatrix(),c.setMatrixAt(l,e.matrix),c.instanceMatrix.needsUpdate=!0}return(c,l,f,h,u,d)=>{let m=f*.493,g=1.22-u,p=.268*Math.sin(h)*d,A=.061+.112*Math.max(0,Math.cos(h))*d,x=Math.atan2(p,g-A),v=f*Math.acos(tn(Math.hypot(p,g-A)/1.2));a(s,c,m,g,l,x+v),a(r,c,m+.6*Math.sin(x+v),g-.6*Math.cos(x+v),l,x-v),a(o,c,m+p,A,l,0)}}var ya=(n=0)=>2.022-.82*tn(n);function NM(n,{crescents:t=!1,heading:e}={}){let i=Xe(n);i.rotation.y=-Math.PI/2;let{torso:s,glance:r}=kM(i,t),o=OM(i);function a({travel:c=0,kneel:l=0,glance:f=0}){let h=ya()-ya(l),u=e??n.rotation.y;i.position.set(-Math.sin(u)*c,0,Math.cos(u)*c),s.position.y=-h,r&&r(f);let d=tn(Math.abs(c)*3)*(1-tn(l));for(let m=0;m<4;m++){let g=m<2?-1:1,p=m%2?-1:1,A=c*Ot/1.36+(g<0?Math.PI:0)-p*.32;o(m,g,p,A,h,d)}}return a({}),a}var HM=.56,GM=n=>we(n).things?.filter(({name:t})=>t==="saddle-camel")??[];function $m(n,t){let e=Wn(t),i=GM(t.shot.number).map(r=>{let{travel:o=0,kneel:a=0}=r.state(e);return{away:Vn(n,{x:r.x,z:r.z+o}),kneel:a}});if(!i.length)throw Error("No camel for a rider in verse "+t.shot.number);let{kneel:s}=i.reduce((r,o)=>o.away<r.away?o:r);return(ya(s)-HM)*(1-(n.calm??0))}var ba=[0,0,0];function VM(n){return"bmp".includes(n)?ba:"\u0251a\xE6\u0250".includes(n)?[.65,.08,0]:"e\u025B\u0259".includes(n)?[.37,.35,0]:"ij\u026A".includes(n)?[.22,.52,0]:"o\u0254".includes(n)?[.5,0,.65]:"u\u028A".includes(n)?[.27,0,.86]:"fv".includes(n)?[.1,.15,0]:"\u0283\u0292t\u0282".includes(n)?[.16,0,.29]:"sz".includes(n)?[.14,.27,0]:new RegExp("\\p{L}","u").test(n)?[.21,.04,.05]:ba}function XM(n){let t=[[0,ba]],e=ba;for(let[i,[s,r,o]]of n.entries()){let a=n[i+1]?.[2],c="\u02CC\u02C8".includes(o)?a:o,l=o==="\u02D0"?e:VM(c||" ");if(o===" "&&r-s<.058)continue;let f="bmp".includes(o);t.push([s+(r-s)*(f?0:.39),l]),(f||r-s>.13)&&t.push([r-.21*(r-s),l]),e=l}return t.push([n.at(-1)[1]+.045,ba]),t}function tg(n){let t=n.map(e=>e.cues?XM(e.cues):null);return(e,i)=>{let s=t[e-1];if(!s||i>=s.at(-1)[0])return;let r=s.findIndex(m=>m[0]>i);if(r<1)return;let[o,a]=s[r-1],[c,l]=s[r],f=X(i,Math.max(o,c-.114),c),[h,u,d]=a.map((m,g)=>m+(l[g]-m)*f);return{jawOpen:h,smile:u,pucker:d,speaking:!0}}}function eg(n,t,e,i){let{keepsMoving:s=[],holdsPose:r=[]}=we(t.shot.number);if(!n||!t.rest||s.includes(e))return n;let{rest:o,clock:a}=t,c=X(o,0,1),l=(x,v)=>x+(v-x)*c,{turn:f=0,pitch:h=0,shock:u=.04,eyes:d=0,phase:m=0,calm:g=0}=n,p=.17*Math.sin(a*.47+i*2.1)+.05*Math.sin(a*1.13+i),A=r.includes(e);return{...n,turn:l(f,n.attentive?f+p*.31:f*.35+p),pitch:l(h,(n.attentive?h:.04)+.045*Math.sin(a*.71+i)),shock:l(u,.03),eyes:l(d,0),phase:A?m:m*(1-c),calm:A?g:Math.max(g,c),breath:c*Math.sin(a*1.9+i),lean:c*.009*Math.sin(a*.62+i*3)}}var ng={rise:1,distance:3},Ma=.4;function ig(n,t,e,i){let s=am(),r=tg(e),o=new Map,a=(g,p,A,x)=>Fm(p,A,x,{...Pn[g],role:g});for(let g of ys)s.add(g,a(g,n,i.get(Ao(bu[g])),i.get(Oi(g))));function c(g){let p=null;return{chunks:[Ao(bu[g]),Op(g)],later:Hp(g),parent:n,scene:t,make(A,x,v){p=a(g,A,x,v),A.userData.discard=p.dispose},overview(){let A=new Ue(42,1,.04,20),{root:x}=p;return x.visible=!0,A.position.copy(x.position),A.position.y+=ng.rise,A.position.z+=ng.distance,A},join:()=>s.add(g,p),forget(){s.remove(g),p=null}}}let l=ws.filter(g=>!Mu(g)&&Object.values(cs).some(p=>p[g])),f=Object.fromEntries(l.map(g=>[Oi(g),c(g)]));function h(g){return o.has(g)||o.set(g,Km(g)),o.get(g)}function u(g,p){if(!g||g.y!==void 0)return g;let A=g.seat&&$m(g,p),{x,z:v,heading:w}=g,C=h(p.shot.number),M=B=>(C(x+Ma*Math.sin(B),v+Ma*Math.cos(B))-C(x-Ma*Math.sin(B),v-Ma*Math.cos(B)))/(2*Ma);return{...g,y:C(x,v)+(A||0),slope:[M(w+Math.PI/2),M(w)]}}function d({shot:{number:g},time:p,ended:A}){let x=!A&&we(g).speakers.find(({from:v,to:w})=>p>=v&&p<=w);return x?.role?{[x.role]:r(g,p)}:{}}function m(g){let p=Fp(g),A=d(g);for(let[x,v]of s.present())v.update(u(eg(p[x],g,x,ws.indexOf(x)),g),g,A[x]);return Object.values(A)[0]}return{registry:s,plans:f,move:m,learn({role:g,clip:p},{layers:A}){return s.get(g)?.learn(p,A),!!s.get(g)},isReady:g=>Object.entries(cs[g]).every(([p,A])=>A.every(x=>s.get(p)?.knows(x))),light(g){for(let[,p]of s.present())p.light(g)}}}var Wu=.78,hn=[0,1,2,3,4,5,6,7,8,9,10,11],_a=[12,13,14,15];function ju(n,t,e,i=Wu,s=600){for(let r=0;r<s;r++){let o=e(r);if(!(!o||!t.isWalkable(o.x,o.z))&&n.every(a=>Vn(a,o)>=i))return o}return null}function hf(n,t,e,i){let s=[];for(;s.length<n;){let r=ju(s,t,e,i);if(!r)throw Error("No room for "+n+" people, only for "+s.length);s.push({...r,id:s.length})}return s}function Ea(n,{count:t,x:e,z:i,radius:s},r,o=Wu){let a=[],c=1.2*o/Wu;return hf(t,r,()=>{if(!a.length||n()<.34){let h=n()*Ot,u=s*n()**.6;a.push({x:e+u*Math.sin(h),z:i+u*Math.cos(h)})}let f=a[Math.floor(n()*a.length)];return{x:f.x+Le(n,-c,c),z:f.z+Le(n,-c,c)}},o)}var WM=.4,sg=n=>$r(n,{step:WM});var qs={gap:.95,uneven:.24,abreast:[-.62,.62,0]};function og({count:n,way:t,first:e,pace:i,seconds:s,wide:r=1,seed:o,land:a}){let c=Jt(o),l=sg(t),f=Array.from({length:n},(u,d)=>({back:qs.gap*d+Le(c,-qs.uneven,qs.uneven),aside:r*(qs.abreast[d%qs.abreast.length]+Le(c,-qs.uneven,qs.uneven))}));function h({back:u,aside:d},m,g){l.placeAt(e+m-u,g),g.x+=d*Math.cos(g.angle),g.z-=d*Math.sin(g.angle)}return f.map((u,d)=>{let m={};for(let g of[0,i*s])if(h(u,g,m),!a.isWalkable(m.x,m.z))throw Error(`Man ${d} of the column walks into something`);return{id:d,style:hn[(d*5+3)%hn.length],place:d===3?"walker":void 0,mode:"walk",move(g,p){p.travel=sr(g,i,s),h(u,p.travel,p)}}})}var jM=1.06;function ag({count:n,x:t,z:e,radius:i,toward:s,sitting:r=[],standing:o,seed:a,land:c}){let l=Jt(a),f={isWalkable:(u,d)=>!c.spoilsPicture(u,d)&&c.isWalkable(u,d)},h=[...r,...o];return Ea(l,{count:n,x:t,z:e,radius:i},f,jM).map((u,d)=>{let m=h[d%h.length];return{...u,style:m,angle:gi(u,s)+Le(l,-.6,.6),mode:r.includes(m)?"sit":"stand",share:1}})}var rg={sitting:[12,13],standing:[14,15]};function cg({count:n,circles:t,walkers:e,pace:i,seconds:s,seed:r,land:o}){let a=Jt(r),c=t.flatMap(({x:f,z:h,radius:u,count:d,sits:m,bearings:[g,p]=[0,Ot]})=>Array.from({length:d},(A,x)=>{let v=g+(p-g)*(x+.5+Le(a,-.2,.2))/d,w={x:f+u*Math.sin(v),z:h+u*Math.cos(v)};if(!o.isWalkable(w.x,w.z))throw Error("No room for a man of the camp");let C=m?rg.sitting:rg.standing;return{...w,angle:v+Math.PI,style:C[x%2],mode:m?"sit":"stand",share:1}})),l=e.map(({from:[f,h],to:[u,d]},m)=>{let g=Math.atan2(u-f,d-h);return{style:_a[m%_a.length],pose:1,mode:"walk",move(p,A){A.travel=sr(p,i,s),A.x=f+A.travel*Math.sin(g),A.z=h+A.travel*Math.cos(g),A.angle=g}}});if(c.length+l.length!==n)throw Error("Another number of men in the camp");return[...c,...l].map((f,h)=>({...f,id:h}))}var ds={spread:.8,waking:.5,slowing:5,apart:.95,tries:4e3},Yu=n=>ds.spread*(n*5%hn.length)/hn.length;function lg({count:n,z:t,width:e,depth:i,free:s,pace:r,from:o,length:a,seed:c,land:l}){let f=Jt(c),h=[],u=(m,g)=>{for(let p=0;p<=a;p+=.4)if(!l.isWalkable(m,g-p))return!1;return!0};function d(m,g){if(Math.abs(m.x-g.x)>=ds.apart)return!0;let p=g.z-m.z,A=p+r*(Yu(g.style)-Yu(m.style));return p*A>0&&Math.min(Math.abs(p),Math.abs(A))>=ds.apart}for(let m=0;h.length<n;m++){if(m===ds.tries)throw Error("No room for "+n+" men who run");let p={x:(f()<.5?-1:1)*Le(f,s,e),z:t+Le(f,0,i),style:hn[h.length%hn.length]};u(p.x,p.z)&&h.every(A=>d(p,A))&&h.push(p)}return h.map((m,g)=>{let p=o+Yu(m.style);return{...m,id:g,place:g===0?"runner":void 0,angle:Math.PI,move({run:A},x){let v=r*Math.max(0,A-p),w=a-ds.slowing,C=v<w?v:a-ds.slowing*Math.exp((w-v)/ds.slowing);x.z=m.z-C,x.mode="run",x.travel=C,x.share=X(A,p,p+ds.waking)*X(a-C,.02,1.6)}}})}var fg=[[1.8,-.48,3],[3.7,.1,1],[4.1,.84,4],[6.8,-.77,5],[8.35,.34,2],[9.24,1.22,0],[10.9,-.88,4],[12.95,.08,3],[13.21,1.31,1],[15.63,-.5,0],[16.72,.69,2],[18.75,-1.32,5],[19.08,.02,3],[20.55,1.62,1],[22.03,-.21,4],[23.9,.65,2],[24.42,-1.24,0],[25.96,1.5,3],[26.8,.32,5],[27.22,-.85,1]];function ug({seed:n,land:t,count:e,focus:i}){let s=Jt(n),r={isWalkable:(a,c)=>t.isWalkable(a,c)&&!t.spoilsPicture(a,c)&&t.waterGap(a,c)>3.2},o=[[-2.6,-.5],[2.72,-.34],[-4.3,-2.7],[4.1,-3.1],[.2,-3.7],[-1.4,-5.8],[2.8,-6.3]];return hf(e,r,()=>{let[a,c]=o[Math.floor(s()*o.length)];return{x:a+Le(s,-1.6,1.6),z:c+Le(s,-1.4,1.4)}},.88).map(a=>({...a,mode:"stand",angle:gi(a,i)+Le(s,-.11,.11),pitch:Math.atan2(1.48-i.y,Math.hypot(a.x-i.x,a.z-i.z)),style:hn[a.id%hn.length]}))}var qu=[.71,.79,.83,.91,.75,.87];function hg(n,t){let e=X(-n,7,13)*Math.sin((n+10)*.39),i=1+.48*X(-n,9,17)+.64*X(n,-5,0);return .72+e+i*t-.45*X(n,-4,1)}function YM([n,t,e],i){return{id:i,style:e,wading:!0,mode:"walk",slope:.075+i%4*.017,pitch:.12+i%3*.064,move({time:s},r){let o=s*qu[e];r.z=o-n,r.x=hg(r.z,t),r.angle=Math.atan2(hg(r.z+.12,t)-r.x,.12),r.travel=o+e*.39}}}function dg({count:n,seed:t,land:e}){let i=Jt(t),s=hf(n-fg.length,e,()=>{let o=28*i()**1.45,a=1+Le(i,-1,1)*(4+.48*o)+5*Math.sin(o*.41),c=-34-o-Math.abs(a)*.21;return e.waterGap(a,c)<4.7?null:{x:a,z:c,angle:Math.atan2(1-a,-30-c),mode:"stand",pitch:Le(i,.03,.29)}},.88),r=fg.map(YM);return r.concat(s.map(o=>({...o,id:o.id+r.length,style:hn[qu.length+o.id%(hn.length-qu.length)]})))}function Ag({people:n,target:t=[0,0]},e){let[i,s]=t;return n.map(([r,o,a,c="bow"],l)=>({id:l,x:r,z:o,style:a,figure:a>=16?2:0,angle:gi({x:r,z:o},{x:i,z:s}),mode:c,move({time:f,clock:h},u){if(c==="stand")return;let d=.18+a%5*.21;u.share=e*X(f,d,d+1.15)*(.95+.05*Math.sin(h*1.5+a))}}))}function qM({people:n}){return n.map(([t,e,i,s],r)=>({x:t,z:e,id:r,style:i,angle:s,figure:i>=16?2:0,mode:r<7?"bow":"stand",move({clock:o},a){a.mode!=="stand"&&(a.share=(r===0?.23:.5)*(1+.95*Math.sin(o*1.48+r*1.9)))}}))}var pg={harvest:qM,bowing:n=>Ag(n,1),mourning:n=>Ag(n,.57)};var JM=3.2;function KM({seed:n,land:t,...e}){let i=Jt(n),s={x:0,z:0};return Ea(i,e,{isWalkable:(o,a)=>t.waterGap(o,a)>JM&&!t.spoilsPicture(o,a)&&t.isWalkable(o,a)}).map(o=>({...o,angle:gi(o,s)+Le(i,-.5,.5),style:hn[Math.floor(i()*hn.length)],mode:"stand"}))}var to={room:1.06,styles:[0,1,2,3,5,6],first:.2,every:.42,takes:1.5},mg=[4,7,8,9,10,11];function ZM({count:n,x:t,z:e,radius:i,farther:s,seed:r,land:o}){let a=Jt(r),c={isWalkable:(u,d)=>!o.spoilsPicture(u,d)&&o.isWalkable(u,d)},l=Ea(a,{count:n,x:t,z:e,radius:i},c,to.room).map((u,d)=>{let m=d%to.styles.length,g=to.first+to.every*m;return{...u,angle:Le(a,-1.2,1.2)-.35,style:to.styles[m],mode:"sit",move:({time:p},A)=>A.share=X(p,g,g+to.takes)}}),f=[...l],h=Array.from({length:s},(u,d)=>{let m=ju(f,c,()=>({x:t+Le(a,-5,26),z:e-i-Le(a,2,24)}));if(!m)throw Error("No room behind the resting men");let g={...m,id:l.length+d,angle:Le(a,-.9,.9),style:mg[d%mg.length],mode:"stand"};return f.push(g),g});return[...l,...h]}var $M=[9,3,8,10,11];function t8({people:n,land:t}){return n.map(([e,i,s],r)=>{if(!t.isWalkable(e,i))throw Error("A son stands inside something");return{x:e,z:i,id:r,size:s,angle:gi({x:e,z:i},{x:.6,z:1.4})+.3*Math.sin(r*2.4),style:$M[r],mode:"stand"}})}var Ui={styles:hn,length:11,spread:.7};function e8(n,{count:t,x:e,z:i,radius:s,from:r,to:o},a){let c=[];for(let l=0;l<t;l++){let f=Ot*(l+Le(n,-.28,.28))/t,h=s*(l%2?1.22:1)+Le(n,-.25,.25),u={x:e+h*Math.sin(f),z:i+h*Math.cos(f)};a.isWalkable(u.x,u.z)&&c.push({...u,bearing:f})}return c.map((l,f)=>{let h=Ui.styles[f%Ui.styles.length],u=r-.6+Ui.spread*h/Ui.styles.length,d=o-.7+Ui.spread*(h*5%Ui.styles.length)/Ui.styles.length,m=l.bearing+Math.PI;return{id:f,style:h,place:f===7?"runner":void 0,move({time:g},p){let A=Ui.length*(1-X(g,u,d));p.x=l.x+A*Math.sin(l.bearing),p.z=l.z+A*Math.cos(l.bearing),p.angle=m,p.travel=40+Ui.length-A,p.mode="run",p.share=X(A,0,.9)}}})}var Ca={styles:_a,groups:8,delay:.55};function n8(n,{scattering:t},e,i){return e.escapes(t,n).map((s,r)=>{let o=r%Ca.groups,a=Ca.delay*o;return{id:i+r,style:Ca.styles[o%Ca.styles.length],pose:Math.floor(o/Ca.styles.length),isFar:!0,move({run:c},l){s.at(Math.max(0,c-a),l),l.mode="run",l.share=1,l.travel=100+l.distance}}})}function i8({seed:n,land:t,...e}){let i=Jt(n),s=e8(i,e,t);return[...s,...n8(i,e,t,s.length)]}var Ju={gathered:KM,resting:ZM,ring:i8,sons:t8,wading:dg,witnesses:ug,column:og,waiting:ag,encamped:cg,charge:lg,...pg};var gg=(n,t)=>(n+2048)*4096+t+2048;function uf(n){let t=new Map;for(let e of n){let i=gg(Math.floor(e.x/20),Math.floor(e.z/20));t.has(i)||t.set(i,[]),t.get(i).push(e)}return function(i,s,r,o){for(let a=Math.floor((i-r)/20);a<=Math.floor((i+r)/20);a++)for(let c=Math.floor((s-r)/20);c<=Math.floor((s+r)/20);c++)for(let l of t.get(gg(a,c))??[])o.add(l);return o}}function s8(n,t,e){let{east:i,south:s}=t,r=Math.cos(n.angle),o=Math.sin(n.angle),a=n.halfWidth+.5,c=n.halfDepth+.5,l=n.x-t.x,f=n.z-t.z,{ahead:h,across:u}=e;for(let d=0;d<4;d++){let m=d===0||d===3?-a:a,g=d<2?-c:c,p=l+m*r+g*o,A=f-m*o+g*r;h[d]=p*i+A*s,u[d]=A*i-p*s}return e.along=l*i+f*s,e.aside=f*i-l*s,e.side=e.aside<0?1:-1,e}function Ku({ahead:n,across:t,side:e},i){let s=-1/0;for(let r=0;r<4;r++){let o=(r+1)%4;if(s=Math.max(s,e*t[r]-.9*Math.abs(i-n[r])),(n[r]-i)*(n[o]-i)>=0)continue;let a=(i-n[r])/(n[o]-n[r]);s=Math.max(s,e*(t[r]+a*(t[o]-t[r])))}return s}function r8(n,t){if(n.side===t.side||Math.abs(n.along-t.along)>24)return!1;let e=i=>Ku(n,i)+Ku(t,i)>0;return n.ahead.some(e)||t.ahead.some(e)}function o8(n){let t=n.filter(e=>n.some(i=>Math.abs(i.aside)>Math.abs(e.aside)&&r8(e,i)));for(let e of t)e.side=-e.side;return n}function vg(n){let t=new Set,e=[],i=()=>e.pop()??{along:0,aside:0,side:1,ahead:[0,0,0,0],across:[0,0,0,0]};function s(a,c){t.clear();for(let u=c-51.5;u<=c+51.5;u+=20/2)n(a.x+a.east*u,a.z+a.south*u,10,t);let f=[];for(let u of t){let d=u.x-a.x,m=u.z-a.z;Math.abs(m*a.east-d*a.south)>=10||Math.abs(d*a.east+m*a.south-c)<51.5&&f.push(s8(u,a,i()))}o8(f);let h=({along:u})=>Math.abs(u-c)<25/2+15;for(let u of f)h(u)||e.push(u);return f.filter(h)}function r(a){a.casts&&e.push(...a.casts),a.casts=null}function o(a,c,l){let f=Math.floor(l/25);c.part!==f&&(r(c),c.part=f,c.casts=s(a,(f+.5)*25)),c.least=-1/0,c.most=1/0;for(let h of c.casts){let u=Ku(h,l);h.side>0?c.least=Math.max(c.least,u):c.most=Math.min(c.most,-u)}return c}return{spanAt:o,forget:r}}function xg({least:n,most:t},e){return n>t?(n+t)/2:Math.max(n,Math.min(t,e))}var a8={sprint:4.2,jog:2.6,tires:100,settles:300},{sprint:df,jog:wg,tires:Ba,settles:Af}=a8,yg=(df-wg)/(Af-Ba);function bg(n){if(n<=0)return 0;if(n<=Ba)return df*n;let t=Math.min(n,Af)-Ba;return df*(Ba+t)-yg*t*t/2+wg*Math.max(0,n-Af)}function Mg(n){return n<=0?0:df-yg*Math.max(0,Math.min(n,Af)-Ba)}function Zu({x:n,z:t},e){let i=e.x-n,s=e.z-t,r=Math.hypot(i,s);return{x:n,z:t,east:i/r,south:s/r,length:r}}var Pa={x:0,z:45},_g=430,c8=25,l8=.9,Eg=.7,f8=1.4,Cg={along:22,aside:5},h8=({x:n,z:t,size:e,radius:i=e})=>({x:n,z:t,angle:0,halfWidth:i,halfDepth:i});function Bg(n,t){let{tents:e,walls:i,land:s,height:r,isWalkable:o}=n,a=[...s.fires,...s.kits,...s.animals,...s.rocks].map(h8),{spanAt:c}=vg(uf([...i,...a])),l=[];function f(u,d){let{east:m,south:g}=Zu(Pa,u),p=d*(Math.hypot(u.halfWidth,u.halfDepth)+f8);return Zu({x:u.x-g*p,z:u.z+m*p},{x:u.x+m*1e4,z:u.z+g*1e4})}let h=u=>d=>{let m=Vn(Pa,u);return Math.abs(u.east*d.south-u.south*d.east)*Math.min(m,d.reach)>Cg.aside||Math.abs(m-d.reach)>Cg.along};for(let u of e.toSorted((d,m)=>Vn(Pa,d)-Vn(Pa,m))){if(l.length===t)break;let d=f(u,l.length%2?1:-1);o(d.x,d.z)&&l.every(h(d))&&l.push({...d,reach:Vn(Pa,d)})}if(l.length<t)throw Error("Only "+l.length+" of "+t+" men can run");return l.map(u=>{let d={},m=g=>xg(c(u,d,g),0);return function(p,A){let x=bg(p),v=m(x),w=Math.atan2(m(x+Eg)-v,Eg);A.x=u.x+u.east*x-u.south*v,A.z=u.z+u.south*x+u.east*v,A.y=r(A.x,A.z),A.angle=Math.atan2(u.east,u.south)-w,A.distance=x,A.speed=Mg(p),A.presence=X(p,0,l8)*(1-X(x,_g-c8,_g))}})}var pf={oak:{crown:2.7,height:5.4,blocks:1.7},olive:{crown:1.7,height:3.4,blocks:1.5},willow:{crown:1.6,height:6,blocks:1.3},palm:{crown:1.7,height:5,blocks:.5},shrub:{crown:.65,height:.9,blocks:.8},reed:{blocks:.45},tuft:{},distantTree:{}},eo={rock:1.5,kit:1.2,animal:1.1,fire:.62},Pg={long:[2.7,1.9],small:[1.3,1.5]};var Sa=4,Sg=(n,t)=>n*4096+t;function Tg(n){let t=i=>({x:s,z:r,size:o})=>({x:s,z:r,radius:i*o}),e=Object.entries(pf).filter(([,{blocks:i}])=>i).flatMap(([i,{blocks:s}])=>n[i].map(t(s)));return[...n.fires,...n.kits.map(t(eo.kit)),...n.animals.map(t(eo.animal)),...n.rocks.map(t(eo.rock)),...n.bluff.map(t(eo.rock)),...e]}function Dg(n){let t=Math.max(...n.map(({radius:i})=>i)),e=new Map;for(let i of n){let s=Sg(Math.floor(i.x/Sa),Math.floor(i.z/Sa));e.has(s)||e.set(s,[]),e.get(s).push(i)}return(i,s,r)=>{let o=Math.ceil((t+r)/Sa),a=Math.floor(i/Sa),c=Math.floor(s/Sa);for(let l=a-o;l<=a+o;l++)for(let f=c-o;f<=c+o;f++)for(let h of e.get(Sg(l,f))??[])if(Math.hypot(h.x-i,h.z-s)<h.radius+r)return!0;return!1}}var u8=["long","small","bedding","stores","cooking"],As=["x","z","size"],d8={tents:[...As,"angle","shade","kind"],kits:[...As,"angle","kind"],animals:[...As,"angle","resting"],fires:[...As,"radius"],bluff:[...As,"angle"],village:[...As,"angle"],rocks:[...As,"angle"]},A8=n=>d8[n]??As;var p8=(n,t)=>n==="kind"?u8[t]:t/100;var Ig=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>{let i=A8(t);return[t,Array.from({length:e.length/i.length},(s,r)=>Object.fromEntries(i.map((o,a)=>[o,p8(o,e[r*i.length+a])])))]}));function mf(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function $u(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r),c=mf(e,i)*(1-o)+mf(e+1,i)*o,l=mf(e,i+1)*(1-o)+mf(e+1,i+1)*o;return c*(1-a)+l*a}var no=`
float groundHash(vec2 cell){vec3 p=fract(cell.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float groundNoise(vec2 point){
 vec2 root=floor(point),blend=fract(point);
 blend=blend*blend*(3.-2.*blend);
 return mix(mix(groundHash(root),groundHash(root+vec2(1,0)),blend.x),
  mix(groundHash(root+vec2(0,1)),groundHash(root+1.),blend.x),blend.y);
}`;function Ta(n,t,{x:e,z:i,angle:s,halfWidth:r,halfDepth:o}){let a=n-e,c=t-i,l=Math.cos(s),f=Math.sin(s);return Math.hypot(Math.max(0,Math.abs(a*l-c*f)-r),Math.max(0,Math.abs(a*f+c*l)-o))}var m8=1.5,g8=56,Rg=({x:n,z:t})=>Math.hypot(n,t)>g8;function Qg({x:n,z:t,angle:e,size:i,kind:s,shade:r}){let[o,a]=Pg[s].map(c=>c*i);return{x:n,z:t,angle:e,size:i,kind:s,shade:r,halfWidth:o,halfDepth:a}}var v8={house:[3.1,2.9],tower:[3.7,3.7],"broken-tower":[3.7,6.8]};function td([n,t,e,i,s]){let[r,o]=v8[s].map(a=>a*i);return{x:n,z:t,angle:e,size:i,kind:s,halfWidth:r,halfDepth:o}}var zg=n=>n.paths.map(({name:t,width:e,points:i})=>{let{samples:s,nearest:r}=$r(i,{step:m8});return{name:t,width:e,points:s,nearest:r}});function x8(n){return(t,e)=>Math.hypot(n(t+.8,e)-n(t-.8,e),n(t,e+.8)-n(t,e-.8))/1.6}function w8(n){return(t,e,i=[])=>{let r=(n(t+.3,e)-n(t-.3,e))/.6,o=(n(t,e+.3)-n(t,e-.3))/(2*.3),a=Math.hypot(r,1,o);return i[0]=-r/a,i[1]=1/a,i[2]=-o/a,i}}function Lg({name:n}){let{height:t,river:e}=Gu[n],i=e?e.waterGap:()=>1/0;return{height:t,normal:w8(t),steepness:x8(t),waterGap:i,course:e?.course}}var y8=.4,b8=9;function Ug(n,t){let e=Lg(n),i=Ig(t),s=i.tents.map(Qg),r=n.houses.map(td),o=i.village.map(({x:d,z:m,angle:g,size:p})=>td([d,m,g,p,"house"])),a=[...s,...r,...o],c=Dg(Tg(i)),l=uf(a),f=new Set;function h(d,m){f.clear();let g=1/0;for(let p of l(d,m,b8,f))g=Math.min(g,Ta(d,m,p));return g}return{site:n,land:i,terrain:e,...e,tents:s,houses:r,village:o,walls:a,wallGap:h,isWalkable:(d,m,g=y8,p=!1)=>(p||e.waterGap(d,m)>g)&&!c(d,m,g)&&h(d,m)>g,fires:i.fires,paths:zg(n)}}var ed=new Map;function kg(n,t){let e=Ug(yn[n],t);return ed.set(n,e),e}var Fg=n=>ed.delete(n);function Og(n){let t=ed.get(n);if(!t)throw Error("The stage is not there: "+n);return t}var Ng={stone:[.36,.24],ephod:[.31,.17],tomb:[4.1,3.4],sheep:[.31,.67],lamp:[.15,.15],wheat:[3.04,1.93],sheaves:[.64,.42],basket:[.36,.36],"saddle-camel":[.62,1.7],cloak:[.81,.53],"ring-fall":[.2,.2],"ring-heap":[.25,.25],balance:[.69,.21],purple:[.29,.22],chains:[.25,.21],sherds:[.32,.24],thornbush:[.62,.62],tower:[3.7,3.7]};function Gg({id:n}){let t=.95+.15*Math.sin(n*7.77),e=.06*Math.sin(n*3.19);return[t+e,t,t-e]}var Hg=[[1.3,1.3,1.3],[1.2,1.55,1],[.95,1.3,1.4],[1.45,1.8,1.45],[.9,1.05,.9],[1.4,1.6,1.15]];function Vg({id:n}){let t=Hg[Math.floor(n*.618034%1*Hg.length)],e=.9+.12*Math.sin(n*7.77);return t.map(i=>i*e)}var gf=(n,t=1)=>t*(.944+.051*Math.sin(n*5.31)),vf=(n,t)=>t*(1+.093*Math.cos(n*2.35)),xf=({travel:n,style:t,pose:e=0},i,s)=>(n/i+t*3.71+e*.37*s)%s;var Xg=Math.atan(Math.tan(42*Math.PI/360)*(16/9))+.06,Wg=.9,M8=1.9,jg=.19,_8=1.7,id=({seconds:n},t)=>({time:t,clock:t,run:t,progress:t/n,lift:X(t,.12,1.31),sway:Math.sin(t*1.72)}),Yg=({look:[n,t,e],range:i,angle:s,rise:r})=>({x:n+i*Math.cos(r)*Math.sin(s),z:e+i*Math.cos(r)*Math.cos(s),east:-Math.sin(s),south:-Math.cos(s)});function nd(n,{x:t,z:e}){let i=t-n.x,s=e-n.z,r=i*n.east+s*n.south;return{depth:r,angle:Math.atan2(s*n.east-i*n.south,r),away:Math.hypot(i,s)}}function E8(n){return[0,n.poster,n.seconds].flatMap(t=>{let e=id(n,t),i=Object.values(n.actors(e)).filter(Boolean);return[!0,!1].map(s=>{let r=Yg(n.camera(e,s));return{eye:r,places:i,actors:i.map(o=>nd(r,o))}})})}function qg(n){let t=we(n),e=E8(t),i=t.sights.filter(({at:o})=>o).map(({at:o,...a})=>Yg({look:o,...a}));function s({eye:o,places:a,actors:c},l){let f=nd(o,l);return a.some(h=>Math.hypot(h.x-l.x,h.z-l.z)<_8)?!0:f.depth<0?f.away<Wg:Math.abs(f.angle)<Xg&&c.some(h=>f.depth<h.depth)?!0:c.some(h=>Math.abs(f.angle-h.angle)<jg/f.away+jg/h.away)}function r(o,a){let c=nd(o,a);return c.away<Wg||c.depth>0&&c.depth<M8&&Math.abs(c.angle)<Xg}return(o,a)=>e.some(c=>s(c,{x:o,z:a}))||i.some(c=>r(c,{x:o,z:a}))}var C8=.72,B8=.45,P8=({things:n=[]},t)=>n.filter(({holder:e})=>!e).map(({name:e,x:i,z:s,heading:r=0,state:o})=>{let{travel:a=0}=o?.(t)??{},[c,l]=Ng[e];return{name:e,x:i,z:s+a,angle:r,halfWidth:c,halfDepth:l}});function S8(n,t){let e=we(n),i=id(e,e.seconds),s=Object.values(e.actors(i)).filter(Boolean),r=P8(e,i),{x:o,z:a,turn:c}=En(n),l=Math.cos(c),f=Math.sin(c);function h(g,p){let A=Ln(n,g,p);return t.isWalkable(A.x,A.z)&&s.every(x=>Math.hypot(x.x-g,x.z-p)>C8)&&r.every(x=>Ta(g,p,x)>B8)}function u(g){let p=g.x-o,A=g.z-a;g.x=p*l-A*f,g.z=p*f+A*l,g.angle-=c}return{isWalkable:h,waterGap:(g,p)=>{let A=Ln(n,g,p);return t.waterGap(A.x,A.z)},escapes:g=>Bg(t,g).map(p=>({at(A,x){p(A,x),u(x)}})),spoilsPicture:qg(n)}}function T8(n,t){let{move:e,x:i,z:s,...r}=n;return{...r,tint:t==="midian"&&n.isFar?Vg(n):Gg(n),normal:[0,1,0]}}function D8(n,t){let{plan:e,...i}=we(n).crowd,{seed:s,people:r}=yn[Ie(n)];if(!Ju[e])throw Error("No crowd plan "+e);let o=Ju[e]({...i,seed:s+n,land:S8(n,t)});return{field:t,planned:o,drawn:o.map(a=>T8(a,r)),list:[]}}function Jg(n,{height:t,normal:e},i,s){let{turn:r}=En(n),o=Ln(n,i.x,i.z);Object.assign(s,o);for(let a of["mode","share","travel","speed","presence"])s[a]=i[a];s.angle=i.angle+r,s.y=t(o.x,o.z),i.isFar||e(o.x,o.z,s.normal)}var sd=new WeakMap;function Kg(n){let t=Og(Ie(n));sd.has(t)||sd.set(t,new Map);let e=sd.get(t);if(!e.has(n)){let i=D8(n,t);i.planned.forEach((s,r)=>s.move||Jg(n,t,s,i.drawn[r])),e.set(n,i)}return e.get(n)}function Zg(n,t){if(!we(n).crowd)return[];let{field:e,planned:i,drawn:s,list:r}=Kg(n);return r.length=0,i.forEach((o,a)=>{o.move&&(o.move(t,o),Jg(n,e,o,s[a])),s[a].presence!==0&&r.push(s[a])}),r}var $g=(n,t)=>Kg(n).drawn.find(e=>e.place===t);var rd=[0,.018,.031],t1=(n,t)=>t/(2*Math.tan(n*Math.PI/360)),I8=(n,t)=>n*t/.75;function e1(n,t,e,i=0){let s=(r,o)=>e>=I8(r,t)*(o>i?1.15:1);return Math.max(0,n.findLastIndex(s))}function n1(n,t){return n.detail??={height:736,levels:new Map},t>1&&(n.detail.height=t),n.detail}var i1=`
varying vec2 point;
uniform float time;
void main(){
 vec2 uv=point;
 float h=uv.y;
 float x=uv.x*2.-1.+h*(.15*sin(h*9.-time*6.)+.08*sin(h*22.-time*9.));
 float taper=pow(1.-h,.72);
 float outer=.68*taper-.07*cos(9.*x+time*5.)-.09*sin(h*15.-time*8.)-.19*pow(1.-h,18.);
 float flame=outer-abs(x);
 float tip=sin(21.*x+time*7.+sin(time*2.7))*h*.18;
 float strength=flame+tip;
 float opacity=smoothstep(-.02,.015,strength)*smoothstep(.0,.075,h)*(1.-smoothstep(.84,.99,h));
 vec3 red=vec3(1.,.32,.08),amber=vec3(1.,.73,.14),lemon=vec3(1.,.97,.65);
 vec3 colour=mix(red,amber,smoothstep(.04,.08,strength));
 colour=mix(colour,lemon,smoothstep(.175,.205,strength-h*.21));
 gl_FragColor=vec4(colour,opacity);
}`;function s1(n){let t=new ks("#ff9a4d",0,9);return n.add(t),({shot:{number:e},clock:i})=>{let{lamp:s}=we(e);if(t.intensity=s?s.power*(1+.06*Math.sin(13*i)+.05*Math.sin(21*i)):0,!s)return;t.color.set(s.color??"#ff9a4d");let{x:r,z:o}=Ln(e,s.x,s.z);t.position.set(r,Ys(e)+s.y,o)}}function r1(n,t){let{number:e}=n.shot,{look:i,range:s,angle:r,rise:o}=we(e).camera(Wn(n),t),{x:a,z:c}=Ln(e,i[0],i[2]);return{target:[a,Ys(e)+i[1],c],range:s,angle:r+En(e).turn,rise:o}}var R8=.25,Q8=.52,z8=26,L8=[-.35,1.18],o1={story:{narrow:.444,wide:.96},sight:{narrow:.72,wide:.96}},a1=n=>n<.9,c1=({narrow:n,wide:t},e)=>Math.max(1,(a1(e)?n:t)/e),U8=(n,{tilt:t})=>Ii.clamp(n+t,...L8),l1=({target:n,distance:t,rise:e,angle:i})=>Xt().setFromSphericalCoords(t,Math.PI/2-e,i).add(n);function f1(n,{target:t,distance:e,rise:i,angle:s},r=-1/0){let o={target:t,distance:e,rise:U8(i,n),angle:s+n.yaw},{x:a,z:c}=l1(o);return{...o,lowest:Math.max(r,R8+Li(Ie(n.shot.number),a,c))}}function wf(n,t){let{target:e,range:i,angle:s,rise:r}=r1(n,a1(t)),o=Math.min(z8,i*c1(o1.story,t));return f1(n,{target:Xt(...e),distance:o,angle:s,rise:r},e[1]-Q8)}function h1(n,t,{target:e,range:i,angle:s,rise:r}){return f1(n,{target:e,distance:i*c1(o1.sight,t),angle:s,rise:r})}function u1(n,t){if(!n.glide)return t;let e=X(jf(n),0,1),{from:i}=n.glide;if(e===1||!i)return n.glide=null,t;let s=o=>Ii.lerp(i[o],t[o],e),r=Math.atan2(Math.sin(t.angle-i.angle),Math.cos(t.angle-i.angle));return{target:i.target.clone().lerp(t.target,e),distance:s("distance"),rise:s("rise"),lowest:s("lowest"),angle:i.angle+r*e}}function yf(n,t){n.position.copy(l1(t)),n.position.y=Math.max(t.lowest,n.position.y),n.lookAt(t.target),n.fov=42,n.updateProjectionMatrix(),n.updateMatrixWorld(),t.position=n.position.clone(),t.direction=n.getWorldDirection(Xt())}var d1=[{steps:16,speed:4.35,stride:2.784,heads:[[-.0589,1.4036,.1934,-.0564,1.4523,.219,-.0537,1.5031,.2445],[-.0429,1.4325,.1947,-.0371,1.4818,.2185,-.0312,1.5332,.2423],[-.0339,1.4598,.1929,-.0262,1.5095,.2153,-.0182,1.5613,.2376],[-.0298,1.4785,.188,-.0213,1.5294,.2072,-.0126,1.5824,.2261],[-.0338,1.4773,.1887,-.0259,1.5283,.2081,-.0178,1.5812,.2273],[-.0239,1.4548,.2026,-.0155,1.505,.2238,-.0069,1.5572,.2448],[-.0194,1.4289,.208,-.0117,1.4783,.2312,-.0038,1.5297,.2543],[-.0073,1.4161,.1975,6e-4,1.4651,.2215,.0087,1.5161,.2455],[-.0217,1.4273,.1882,-.0168,1.4764,.2127,-.0116,1.5275,.2372],[-.0418,1.4475,.1809,-.0409,1.4971,.2049,-.0398,1.5487,.2288],[-.0615,1.4685,.1754,-.0638,1.5187,.1979,-.066,1.571,.2204],[-.0737,1.4796,.1663,-.0779,1.5307,.1865,-.0821,1.5838,.2065],[-.0715,1.4719,.1838,-.0753,1.5224,.2056,-.0791,1.5749,.2273],[-.0667,1.4437,.1975,-.0691,1.4933,.2214,-.0713,1.5449,.2452],[-.064,1.4117,.1947,-.0646,1.4611,.2191,-.0651,1.5124,.2436],[-.0661,1.3942,.195,-.0662,1.4431,.2204,-.0661,1.4941,.2458]],grips:[[-.2497,1.1091,.4688,.1929,.9711,.3191],[-.1976,1.23,.484,.23,1.0027,.2323],[-.162,1.3103,.4689,.2587,1.0373,.1556],[-.1386,1.3459,.444,.2774,1.072,.1112],[-.1377,1.2987,.4347,.28,1.0695,.1169],[-.1499,1.1911,.4405,.2802,1.0307,.1787],[-.1852,1.0606,.4066,.2539,1.006,.2894],[-.2253,.9617,.3185,.2203,1.0386,.4042],[-.2624,.9614,.2265,.1691,1.1603,.4813],[-.2815,.9902,.1622,.1321,1.2807,.5019],[-.2921,1.0246,.1255,.0928,1.3726,.4889],[-.3009,1.0488,.1186,.0553,1.4062,.4707],[-.304,1.0496,.1595,.0484,1.3398,.4873],[-.3041,1.0256,.2285,.0761,1.2114,.5009],[-.2928,1.0069,.3152,.1141,1.0762,.4675],[-.2742,1.0219,.4148,.1598,.9794,.4019]],layers:[{first:"MQBUAlgANgBxAlkAMABtAmQAZQDQAYsAaQDbAYcAUwDHAZUAUwDDAZEAYADZAYIAYwDaAY4AVQDMAbMAYwDhAZYAagDiAZMAbADfAacAZADqAZ8AcADlAYgAbQDvAZoAXADfAb8AXAABApUATgD8Aa0ASQD6AakAUgD4AaQAUgABAn0AVAAAApEAawBSANn/eQBOANL/dABEANn/eABWANT/NACeAoMATgCyAngARgDAAnkAEADPAioAIQDaAi4ALQC7AhUAXAC9AlsARADPAmQABwBYAmwAJQApAl8AGQAkAmoAPgBjAj4AQgCHAlMAQQCLAkIASgB2Ah4AQgCWAjEARQCgAiUAQwCzAicA5/+dAg0A5f++AisABACuAg0A8v9JAgcACgBNAgAAYQBeAV8AYAB5AS8AXACSASIAVQCCAQ4A/f92Af3/CABZAUEAAwB2AR4AQQB+AWwAPwCjAUgAMgCeAUgAKABpAe//EwB9Adb/FQCDAdH/VAB7AWMAUQCiAT8AFwCSAT8ALwBEAX0AVgAjAU8ARgB9Ae7/LwAyASoAEgBDATAAYABGAX4AJAAeAVUAPgBLAYkAPAAbAUsAGwAoAWEAXgArAV8ACQCBATcA9/92ATIACgB+ATMASwAGAaUAYgASAWcAXgAJAaAAVAAZAWAAJAATAYIAPQAWAVwALQANAWYARgDzAIsAWgDxAI0AaQDcAE0AbwDwAFEAZwAGAUIAXQAFATIAOwAFATMALADxADIALADlAEEAVwCiAO//VQC7AOT/OQDYAAgATgCgAPr/RAC9ANj/OQCwAOn/OADPADcAPACsAPj/RAB9AOH/OgCrALP/VwCnAM7/UQCGAOX/VgCUAOL/NgCcAOP/RQCyALT/PQB5AMn/NwCZALL/BACBAS8ARACWAg0APwCSAjYAWwB2Aj4AYwCVAlUATwCEAlcAOQBxAgoAbwBqAvX/XwCyAjsAPABaAhUAeABVAgYAZwCmAkYAYgBdAiMAUgBSAuH/ZABQAt3/UwBMAhoAQABUAv3/egAlAh8AfAAwAiUAagARAiEAXAAcAgYAbQBOAhsAYgAqAkkATwAXAiUAcAAqAkUAYQD4AWEAbwD5AZoAYwAXAm8AWgAMAmQAVAChAKz/QgCsAKr/WABDANf/dQBoAMj/TQA4AOD/TgBTAOL/ZwBFANb/XQBMAN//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",bends:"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"},{first:"rP/9AUQApv8IAi8Ap//6ATsAFADtAWwAHADXAVcAJQDzAWQANgDmAU8AQQAFAkwARAD2AT8ASAAFAj4ARwAMAisATAARAi4ASQAVAi8Asf/nAT4Az//uAWQAqv/zATYAqf/wAScAuf/YAUMA/v+7AU4A6//qAW0ANgDpAUgAUgDvASEA2//IAVgARgDXATUAJgDFAT0AsP/VATwAy/+8AUYAqP/KASEApv+5ARIAuv+0AToA7P+uAUIAMgDCAT4ASgDfASYALgDEATMAsP+dATcAFQCfAUMAOgCzATsAUADiARYAXADGASsAyv+jAToA8P+QAUUApP+aASAA3f95ATwATQCeAVkAof+RAQgADwCQAVcAUQCsAUMAZwB8ASgAxf+AAT0AGwCHAVcAOgCxAU8Ar/94ATAArf9XASYAPgCXAWQAZwCKATkA2f9TAU0A6P9mAUMAqv9UAf3/xv9BATgAXACGAWAABABgAWcAtv82ASEA2v8eATYAsP8mAfT/QgBSAZAAFQAzAXgAbABOAVYAYwBNATQAAAAnAVYAYABVAYEAawBSAW0AwP8aARoAtf8gAgMAt/8SAvn/pv8UAhoAxP8dAvb/zv8qAvX/GQAwAvX/2f8bAvD/PAAoAgsARQAWAgMALQAuAv7/RwAhAhsATAARAi4ARwAMAisASQAVAi8Apv8IAi8Aqv8AAhoAyv8eAvz/x/8YAvL/v/8WAv//IwAYAu//qf/wAScApv/+ARIATQAPAhAAqf/+AQIAOADvAdv/RQAPAgwAUgDvASEAp//5AQIAzP8IAun/PwANAv7/SQAEAgoAtP/8AfD/pv+5ARIA1P/AAb//RADuAeX/t//bAd7/rf/eAfH/IwDQAcb/UADiARYAUgDiAQYAof+RAQgArP+pAev/QwC7Adr/ZwB8ASgA4/+jAbj/yv+UAb7/NgCsAcr/RACYAdv/6v96AbP/TQB8Aez/WQBvAQgAqv9UAf3/tP9tAdH/yf92Abn/KABZAcz/OQBuAd7/sP8mAfT/5P86Aaz/YwBNATQAXgBMASkA9v88Aav/PgBHAev/SgBIAQQAuf83AbP/zv86Aaj/MABGAdj/GgBAAbT/KwBEAc//sP8JAk0Aqf8UAjgAq/8GAkMAGwD9AW4AJADmAVoALAADAmUAOgD2AU8ARgAUAkkASAAFAj4ASwAVAjwASQAbAigATgAfAisASwAkAiwAt//zAUcA1v/7AWsArv//AT4ArP/8ATAAv//kAUsACADJAVoA8//5AXIAOwD5AUcAVQADAiAA6P/aAVgATADqATUALADcAUUAtv/hAUIA1v/LAUoAqf/cASkApv/LARoAwP/FAUMA8//IAUwAMwDdAT0AUQD1AScANgDaATIAtf+zATcAGwC7AUcAQADRATwAVgD2ARUAYgDiAScAzf+zAUcA9P+vAU8Aov+wASkA5P+WAUgATADFAVcAnv+nARAAFwCxAVwAUQDPAUIAZQCcAS0AzP+ZAUAAIQCrAVoAOwDZAU0AuP+SATIArf90ATIAQADBAWQAaACtATsA2v99AVgA7v+JAUoApf9rAQoAy/9mAUQAXgCvAWEAAwCQAXIAwP9ZASsA5f9IAUMAsf89AQcAQgCCAZcADwBnAYcAawB0AV4AZABvAT0A+/9WAWoAXwCCAYYAaQB7AXQAzf9AASYAtP8sAgsAtv8dAgAAp/8fAiMAw/8nAvz/zP81Avv/FgA9AvT/1/8lAvX/OwA2AgcARQAkAgEAKgA7Avv/RwAvAhcATgAfAisASQAbAigASwAkAiwAqf8UAjgArP8LAiIAyP8oAgMAxv8iAvj/vv8gAgYAIAAkAvH/rP/8ATAAp/8JAhsATQAeAg4ArP8KAgsANgAAAt//RQAeAgsAVQADAiAAq/8FAgsAzP8TAvH/PgAcAv7/SgATAggAsv8JAvb/pv/LARoA0v/PAcT/RQACAuT/uf/qAef/rf/uAfj/IADhAcz/VgD2ARUAVQD4AQQAnv+nARAArP+6AfP/QwDQAdv/ZQCcAS0A4P+zAbv/xv+kAcP/NQC/Ac3/RACtAd3/6P+MAcD/TwCTAfD/WwCJAQ0Apf9rAQoAsP9+Adr/yf+GAcX/JgBtAdj/OwCDAeT/sf89AQcA5f9PAav/ZABvAT0AXwBsATIA9/9SAa//OgBhAfr/SQBkARAAxv9GAcr/1/9LAbr/LwBbAeb/EwBRAcj/KgBZAd3/",bends:"AAD//v39//3//wAAAP/+//4D/v3++fkCAgUACQgHAgUD/gIF/gb/AwMJ/AgG+woF/v8IAgcGAwb9BwIDCfz5AAYJ/foEAgD2AQIBAQECAgEAAgAAAAAAAAIAAQL+AQH+AAH5/QAB/wIIAPz9/wAGCQYB/gX/AP7+/fz7B//5APsA9vr69wIB5en6AvsB////Af7+///9/f/9AAH//wMA//3y/fr2AgH5+v7t9PX4+e3w9OoB6vjw4fjw5OXz6OH39OHi5u/47d3g7un42t3f5ObY3Or+/gAA//0A/fz9/f/9/f//AP8A/v///P72/PL+/vv8/Pr58vr89fT1+Pvx5ff48/H07+34+vjy8vjv5Oft7On69PT08gAAAgL/AgMFAwMEAwP+AAIA/fsBBAILBv3/Av7/+/4EBAURAAADBQL+BAgFBwQG/QwIBggDBgAFDgQCAgMFAQD///v7/P77Bv8B/wH/AwAFAwQEAwQDAAL/AQEAAAAEAP8CAgAAAgUD/wUGAQL/AwgHBAP9BQYCAvwB/wQGAPkAABL7+wj29/n7/PX8/f7//fz+/wD+AP7+/vr9/v/2+P7/Bfn19vPy9Pfw+/v0/vr2BfL5/f35+wL8Afv0+P4C9f8B9f/8/gP7/QD4Bf/+9/cG/vr/AP/+/wEB/wAAAQH+/v7+/wABAAH//v/9//8F/QACAQD3/AEAAP7y8Pz0/PT5+vn29/L0/vz67/MF9ff48/LuAvz59PX7/f76+Pv6+vn7+/r8+/v9/fj3+/v/9ff2+Pb7+vf18vX09Prp9fDy9Pf76vbv7u379O308efq7vL08efr8uj25enq7ODm5/H9/vz9/Pz8+/38/Pr7/P3+/P79/f3+/P36+v/8/fz6/fr/+f35/PXx9vv37QEB+vcD9fD0/AH89vYK7OsL9PMAB/ME+f7+/QEFAQEBAQMCAwMCAP4AA/0AAQP9/P0EAQIABP4B/APwAgYA/+7++vcB+f38+f7/A/71/vr09vXx+/vx/ev8Afb0/Pn48P/+//8AAQEBAwIDAwID/v0A//4AAP8B//4CAwD//gAAAAD8AQL/APv5/Pv5//79+/b49/X39vHz6+P09OTu9Ozr5ODkAP/+/gD/Af7//gEBAQD+AAIBAf0A//4FAwICAQAI/f8E/wQE+gQDBAACB/kDAv8BCAP7AwL7AwUHAv0AAfsB/f8CA/73/gH7AQABAgEBAgEBAf8BAQH//wABAQECAQEDAgH/AwD+/wAAAwD4/wEE/gMLAQEGBwMFBgkEAgcIDQn9DP77CwEACg4DCwn4+Pb3+Pf39/n3+Pn3+Pf3+fr69/f6+vv7+/n8/foG///9/voGAQL9BP37Av/+AAb8Av/9AQIIBP8A/QYD/gYABQUHCQ0ICAD3+Pj3+fn5+fj5+Pn49/j3+fj39/n3+Pj/+vr6+fj6+v0AAQH/AQH///0GBgH+BAYCBgcA/v8LCgABCQwFDQsAABALDfv7+/77/wAAAP4AAAD7+/r6+/39AP78AQH4/Pv78vn+Av79+/j/+/v++/b0+vv4+vP+9fj29Pry8/j79/X/9v318fn89vf5/vz9+/z9//wB/v8AAAAA+/z8/PwA+vv/+gL//vn8A//5+/gC8vf9/wP6+gD6+vj+/vv4+vj5/Pb4/QD8/AH7+v0A/P76/wEAAQD/+QEBAQAAAAEB//77/gD8AAQAAPz+BwL+/QD+/Pv6/Pz/+Pz+Af77/fsJAP37/PX8BPj++fcB/PwD8/j8DRQCAAgHAAEAAQEBAAD/AQIAAAABAQIAAP/+/v/9//8A/gH/AAACBAIKAQP8BPsGBAkGAwcICQkP+QMEBgrzBxQVCBEU/wEMAQj29/jz8/T19fP09fP1+PX59vL29fX4+vb49Pf8+vr2+Pj4APr6+gL4Bf37Bfr8BAT89AP8+QQE+vn6/Af2+vr0/e8C/vgDBP36+fn6+ff49vX39vP19ff4+fj6+Pb59fn59/j4+fj3+vry+vP4+Pr9+vf3BO7z9vfp+v36+PLo8fTh/v3a8vjv6erb6P8AAP4B//v//wD////9AP/+AwD+/AD6//4EAvsCBwH+//sM//4AAw4FA/cDBAICCP32AgUMBQYC/AkABfsA9w368AYF8gEC+QD+AAABAQD/AAH/////AP4AAAAD/v4A/wABAP/+AQD/AgL+BP7/AP0EBgIIBAUAAxQKCAkKChoQDSIFCCMXEBcZHisjAAAA/fv/Bv//AAABAQH9AAAG/P4C//35+QT8/QH8/fz9/v77/QIB/fsB9/gF+PkC+vj6/fv8BPf2//j89/b/+v/+/wP8AgDrAwIBAQMDAwQDAwEBAAEA/wECAgUAAwIGCAP/AwEHAgMBAQMEAwYCBQX8BgIEBAYFBgIC/wAKCAL6BgMFCgIAAQQCCQQA/////v38/P7+/f79AP/+/gT9/v32/Pn3APvy8fj38fTy7fXx8+364u/s6PHp7Orv6+zt8Ojq6enw7Ojp7Ozy6+vt7OTp6eb//v7+/f7//f79/P79/f8B/gD//v7+/v70+vb+/fv5+fHv8fLx7/P08fHw6u/s7/Dx7u7w7Ort7/Lx7Orx8vLv7/Lx7/z6+v/+/wUAAAAAAQH7+/z79v/+AwD+APz6AgH8BQL+AQH6BQkDCQL8/AoI/AAJBAEHB/0BBgYHCwAICQcP9wQK/AQE/gkIEfv8+vv6/vwBAP8BAQAB+vv7+/v4+/sA/Pv+APz8+gD9/PoBAP8BAwH89wEE/vwA//QFBAD8AgEEBPoEAAAGBvv8BgID/////wD++v/+/gD+//3//wP8Af79/gH9BwUE+Pv0AgH3AAP+/Pvw+vr+7gL79wf58vT58e338+Tw+d/99uTK9fnxBwTs/f/c//8AAf8A//7//wD+AP//AAEA//4D/gD8/P7+/QD8AAD7//78/v37+vv8/Pn9/vv7+/v++QH6+ff1AgQF/wQHCAgIAgQHBwcGBQYGBwUFBQUFBQcGCAUEBgcJCAgDCQwHCwMIBwkFBAEFBwoG/gn7Bwz9CAz+/QIJDAQL/v0PBQb/EQMTBAEGCv8GBxMFBwcGBwQFBQUEBgUFBQcEBgQFAwgHBAcLBgkHBwUHCQsRDA4NDwcJDA4ODBMUEA4VEAsPERYYExMWCgkaCAMSFA4YFPr7+/z9+/j8/P39+/v9/fr7/wL7+/z9/Av49wD7/f8H+wPu9vr++/7s9wD5+ez+9gPm9gT+9fkH9fYa9eP9NPPv8/Lv/fLxB/v8+/z8/Pz7+/v7+/37+/z8/PsA+/z8+//8/Pv7APz7+/38+fr5/v75/Pn2+vv7/Pv48/b69fb88/fv7vbo6vn76Obp/v///gP/AP8A//7//gL+/vYC//8AA/0G+Pb/BPwN/v0L/PX//v4PBQL4C/b//PYGAvn9CBH2Bg8FDRnv+B8hKtnv4PID1uAw/wD+/v/+AP///v3//v7/AP7/AAD2//4CAQADAQH//v78AgECAAH+Av8DAgYCAwMBAwcADQMCAAoq+vL39vwI/frz+PcICAgODw8QDg8QEBAPCwsKCgsTDQ0NCQ4XCAsVFhcSFg4XHRwXDw4VKhk3FhUqEA0vKxolIR4NQDwTNRU7IjwPMEMSEEogGCQJCAgJCQ0KDw4PDhAQDwgJCQsJDgoJDwgMDg0KCQ4OCxYMDA0PDA8NFRAMDQwLDAwKCQ0TDQwNCQ8QEBMPEA8ODg8QDwEAAQMFBAUDBAIDBAT8AAEB+fkCAgQDBPX99vT/7vr5A/kKBQD/++0SAgf5AQP3AwcA+f3/9f8WFAf1/CgA+hL2PAUISPUCAQAAAAABAgADBQQEBAMEAP8AAQEDAf8EAAIEBP8DAwP//wICAP0D/wABAgIDAgUA/wf2AgcFBPDtEvcICuv38wL79vr0/////ff8//wA/v7+/vn+Agb3/v4AAfv+BPYB+wgBAwcGBQQMCRD/CAoHDg0OFgYAEhcLFBIWABUQBRURGhAZ8TAnCgAWIA4IAAAAAAD/AP7/AP/+/v7/AAEBAP8GAP/8AP4BAQD+/wMIBAD9AQMQAQ7/AgADAAQIBAUEBf3+CgjxBgD5CRD1BwUTCg0FBQUFCQUEBQYEAwQFAgUFAwEFBQUKBQoJAwEEAgQICA4LBAwSEBQCBxEHIAoLGhUMDxgJCR4aCAQMBiIRCgQQDhAgFQcgJAkEBAUEBAQEAwQDBQQDBQUFBAMEBAMEBAUHBwoBBAcHAQIGCgcGBxAMCggJFQYHCAoKDA8MCwcFCxAIFREJCxANCgoHCAEBAQT6BAMGBQYFBQUHAgECCgIDBQUB/QELAQX6Av8EBQD+BwMFBv73A/MT/xsGEfYbCfn8HhDq7wDyFQH56vg2/Bgd1icV9gEBAgIBBAMGBAMFBQUFAQIDAQIEAgIFAAcGBQICBgYE+gMH/AEHBQj/+goRAv0JCwYVFQD9ACEW+BQdHRsVJw4PERgZAQAAAAYBAAD8/wAA/wMB/wAEAf/9/AMC/Qn/AQL6//v2AQL7BvEH+fz//wX1/AX//AMF+/oEAv0EAAAJA/8BCgH+CwEAEBQG////AP////8A/v4AAP8A//7/AAAAAQAD/wD8AAABAP4C/wEEAgDxAvX7//8AAv79//3+AAYG//sKEQEDDfYGBg/6AwAA/wAB+wEBAv8BAgEBAAD+AAP6AAH9Afn4AQT58v34+fj2+fLv9/n/7+bw8O/29vjn9vTn6u/36vLt5/D16Obt++70+uns7OgAAP8AAAIAAgEBAQECAf//AP8AAQD+Af////0B//8AAPL9/fn4/ff97/T9+P37/fz6/Prt9PsB/O36+vr2/Prz+fv7/AMEBAENAQUBAgICAgICAwQDAQsCAwIEDwr/CwUGDQsIAxIF+AoDCg4B/gH9/fcG/v0ECfz7+/36CPn6AgH6+fn19AL69gYN+QQEAgQEAwMAAgMBAgICBAQCBAMBAwQCBQMCAgQDAgICBgEBCQcCAwD9AgH+AwIDAvf+/Pn//+v/+fX6+vME++/2A+v3AQECBQEEAAQEAgEAAgUDAAAGBQUBAAT9BQUDBP4EAQP9AQYA+gD2BAAC8vgB/fz/9Pf88v32APv2Avr18//+Bw0AAQIBA/8CAAAB//7//gD//wIAAQIBAQD//vwAAQAAAAAAAP79///+/wD///4A+AENAf8AAf/+Af79AgEBAP8H8QIB9Pz4BPb/Af/6+/r6/Pr8+/z8/Pv8/Pr8+vn8+/39+QH++/f7APn+//8C9v7///r2/vLm9vH8+Pvp+frv5fP32+jv3/Ta49zt5N3y+tvs8OP6+/r7+vr7+/z8+/v8/Pv7+/37+/r8/fv//f37/fz8/QD///37Af/78foB+wD/AQIAAgDv+/0BA+3/+v0GAwP//QQFAwQEA//7//r9/Pz9/f0BAgQDAvwB/PwB+AYDAgUJA/wD/P7/Avr9+AEIBAf8CAL+9wj1AQoB+vr8A/z98Oz69/P59eru++zm9AMDBQIC/QL+/v7+/f39BAMEAwMDAwP9BPz9/AMC/f0DCf/9AgP+/f0ICPz3+/39/Pv9+vz6+QP88+bu7+r79/Pp/f0BAgEBAwQDBgICAwEDAv8DAgQBAQMGBQMCAgUE+/MB/wIJAfz+/gcB/QACAwP9AAD/BQcCBgMFAAEAAgQABwQE+vH9Avr+/AH//f7//v///wABAQADAQIB//79/wIE/wD//QEF/v0EA/7z/vv/AP4HCf39+v/+/f/9/fv9Av7++/r69vr6/Pv76/D5+vn5+vn19/b19ff19vf29/b39/j69fP1+fX09/jx9PDw9/X19Pb69fTz+/b08vj29fP08/L0+fP0+PD6+ff2+/j58fL19fL39fv7+vv6/Pn69/j49/f29vr5+vj6+ff59vn09/X6+fj2+PT39Pb39/X3+Pjz8/f39/T39PT6+Pj39fn69fT69fXx9/b49wMDA//9/v78/P37+/sEAgECAPoA/fwA9fIB/QP//QL1+vIEBPn5+QQG/vv++wH++/oJ/vn6AvoB9/38+gn6+fr1/gL8+P4D+QQCBAIDAAH++/38+/v7AwMBAQL6AgP7Av37/AMA+/sB///9AQL7+fv7/v37Av74+/36+f39APz8+vv8+/76++/z+//7AP//AgACAAEBAQIBAP8C//r/AQIAAAED//0ABAj+A/8B/QEFAQQEAAP9CQMHAwYDBgH+A/8CBAkJ+AQMBv0C9AUE/xAI+vn/AP7//v7+/wD//gEBAgD/AP4A///6/gH+Af8A/wD+/v4I+gL9/fsEAQf9AgP3+Pj79fwA+Pby/f/0/xANAQUH+P0D/wH19PX29vX39vb39vb29/f2+Pb19/n69vj69vn8+/v59vr3/PX3+vz86QH+/wD0+/sC9v8BBP77AwH/BPkABAf+AgAA9AQDBQT39vb39vb39/b29/b29vT39vj29/j2+Pb49vr19/b49/vz9/j57/r5APr1+/H07fHw8fb/+PPl7f7n9Pbf7vD27+nd5f///vz5+/v8+/r7+/z+/f7+/vz9+/37APf+/fv///r3/vf/9v0BA/ztA/wBCPUACQH19gUI/Ar//QgGC/0LCQsC+wUSAPz+Dv79/v79/P36/Pz6+/v8//7+/f74/v37/fr8/f38/Pz9/wD7//4BAQAIA/0J+QAIBQEJCwgG/BAJCx0SER8PDhgcDxwT//8AAAAAAAD+//7+/wL/AAQEAQD/+AAC/wL/BQQEAvn8+wP//Pb7CAICA//7Av0EAwUDAv79AgAD/fsF/fr5/Af8Gwb6FRz4/gAA//7//v7//v7+/v/////+/v4EAP4A/QD4AP4AAAAE/v39///29fv7+gT+/f/+/fz//fz+9/b8+QYD9Pj5/QL09PT9/v7//v/9//7+/v7+/Pz+/P76/fz6+/n8/ff+/fr+/vr++f/+/P72Bf4B+v///f79/fsA//r//fr/Afr5//8C+fnw///x7AD7/Pv7+/38/f79/f7+/v78/fz9/fz9/P77/fr9/P78/f0B/QD///z7///8/gEB//wB/fz/AAEB/QIF//0I/v4FB/4FAP7///0A/v/9/f7+/v39/gD//gX//vkDAwH+Av///wL4/AL9CPv6/fwMAQP8+wcCAAENCP7++P/9APz9CP/7/vwA/BMC/wwS+/4A/////P/9/f3//v79///+//4C/wD+AP79+f///fwA//z9/P/8+vr7/P8AAAD6/P3///z9BP8D/AACAgL/AP0GAP0AAQEBAAH/A/8CAQEBAf8AAQD9/wADCf/9BgL5Bwj8+wr/Bf8ADf8L/gIGBBUABg4AAgYMBAUYBgcGBQgRDwQB/x0bAfwUHhP6AQEAAQIBAQEAAgEBAQEBAQEBAgAAAQIAAgAJAQH/AAEIAwICAQL/BAABAwAEAgMCBQX+BQMEAQH/Afz8AfD1BPv7AwAJCAcHCQgICAgICQkICQkHCQgOBwcLCA0JCggIBwoICAoLBwkCDQwMBgUAEQX/Dw4EBAoCBA8PAgMHARUHBAIFEggcEQAYHQEJCgoKCgoJCgkKCQkJCAgICQkICQkJCggMCgsJCQkKCAcJCwgIDA0LBQcLDgsJCw0LDQwHCgsMDQUOEQ8NBwsJBwsRDf38/P36/f79/fz8/fz//fz9APf7/wL8+AP+Bvv9BQAP/Af/7/v6/ADw9/EN+Or+/Pfn+/b2FPzy7/f2Bt/28/UW4fz95x0P8v38/Pz8//z+/f38/fz8/Pz9/f38/fz8/Pz9Av7+/f78/fv8/fv7+vr4+f38/ff7/gD8//f29f4A9fH9/+4KB+7rBfH8"},{first:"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",bends:"////+v8A+vr6AAD6+vz6+vr7+/v7/P78/v0A/v0B/gAB/vv9/P78/f8A/v7/AP4A/v39/f//AP7+AP39//z/AAD/AAAA/wEAAQIB/wICAAICAQAA/gACAQABAQIAAQIBAQH/AgICAQABAAIBAP4BAwMCAf///v///wH/AQABAf8A/P8BAAAA////AP8A/v8AAf8AAP8A///////+///+/wD/AP/9/v/+/v8A//7/Af//AAAAAAAA/v7/AP///f7//v3///8A//7+/v7+/v/+/v/+/v7+///+///////9/f7+//7+/v/+//3//f//AP7+AAD//v/+/f/9///+AP8A/wD9/v79/QD8AAH//vz7+/0DAwIDAAP6/QMD+wMEAwT8/Pz8+v0GBAUFBQIFA///BAT9AAUE/v7+AAEDAwQF//8CAwUBBgP8+fv+AgH/A/8D/P4BA/v6BAMD+/z8+vz8BgUFBf0G+wH8+wUE/AQEBP3//gIF/v7//wADAwQEBQUEAP8BAAIEAgQDAwEC///+/P///Pz8///9/Pv7/fz8/P3+/f3+/v/+//7//wAA//7+/f79/gD+/QAA/gD+/v39//8A/v////3//gL/AP8B/wAB/wD/AQABAQEAAgAAAP/+/wEB/wABAAAA/wH/AAAA/wEAAf4B/gEA/gAAAAABAQAAAAD///7/AAH/AAD/Av8A/fz9/P39/Pz8+/v8+vz8/Pv7/Pz8/Pv9/Pz9/fz7+vr8/Pz7/Pz8+/z8/Pr6/f38+/z6+/z6+/35/Pv7+/v9/P37+/z8/Pz7/Pv7+/v8+/v7/Pz9/fz7+/r7/P37/Pz8/Pv8/Pz7/Pz7/Pz7/f38/P38/Pr7+vr8/f79/vz8/Pv8+/z+//4C/vv8/f4CAQECAAL9/gID/QACAwL9/P37/f4BAwMDAgACAP7+AQP+/wMC//////8BAwID//8DA/8AAAL7/fz+AQD/AP0B/P0BAf79AgEA/fz7/f38AQMCA/0B+wH7/QED/QEBAf7+/wEC///+//4BAQICAwMC////AP8CAwIDAv4BAAD++/39+vv8///6+/v8+/v8+/37/f78/f3+//wA/gAA/fz//v7+/v///v//AP7//v7+AAEAAP7////9AP/9/v3+///+//7//QD//f/+AAECAP7+//7+AAAAAAAB/gEA/gD/AAAAAP8B/wEAAP7/AQABAP///wABAAEBAQEAAAH//wAC9/j29fX19PX2+fj29/bz9Pj49fb49/j09vb19fX4+fr4+Pb49vf29/f39vn49vb4+PX3+Pf5+fb49/f29/j19/X3+Pj49/j5+Pj5+fj3+vn69/b19fj4+Pr5+Pf69vn39/n39/n5+ff4+Pj59vb4+ff5+fj4+fn39/f4+Pn49/f3+Pj4+vv4AQH//wEFBAQFAQX//gUE/gEEAwP+/fz+/P0FBAQEBP0B//z9AAH7/f8B+/v7/Pz9AAEA+vv/AP3+/wABAP8CBAMEBQMEAQEDBP//AgQA/fz+/Pz+BQQDBP4D/v/9/AMB/QIDAfv9+/8A+/v7/f7/AQEB/wAB+vv7/PwB/v4AAPsAAP//BgYHBgYEBwcFBQUFBQUEBgMFAwQFAwMEAgMDBAMEBAICAQEBAQICAQICAAEBAAEBAAAA/wEBAf4A/wAGBQcGBwcGBwYHBwQGCAQGBAUCAwQEAgQFAwMEBAMEBAEDBAMCAwMDAwIBAQECAAECAQIBAwICAgAAAAD+AAACAf8BAP8A+fn68/r69fPz9Pbz8vP39fLy9fPy9PT49/f5+vf29PT29PT09Pb18/X49fP1+Pj29vb08/X09/j29ff29fX6+fr59vf39vf0+fr39Pv79ff4+/r5+vn79vT29vr1+vf7+/b1+vf29/j69vn2+Pj4+Pr39/X18/T1+fn5+fj29/f19fn2AP4DBAcJBgQFBQUEBQUFBQUEBQIEBAMCBAMCBAICAgICAgAA/wAA/wAB/gEAAAAA/gAA/wD//wD+//z+//8HBwkHBQcGBgcFCAYFBQYGBQMEBAMCBAQFAgIDAgMDAgEEBAEAAgMBAgECAAEBAAACAAEBAAD/Af8AAP/+/gAAAAD///7//wD/+v//+/r7AQH7+/z6+/v7+/39///9////AP0CAAIB//3//f79/wH//QAA/wAA//39AAICAP7+Af/+/wH/AP8CAQECAAEBAAMDAgMCBAMDAwD/AAIBAgIDAQIDAAQBAQIBAQQCAv8DAAQD/wABAgMDAgAAAAIC/wEDAQICAgIBAQAD//////3+//////7////9/v//AP///f7+/////f39/v79/v/9/f7//v7////+//8A///+/v39//77/f/9/f39/v7+/v3+/f///v39//3+/fz9/f7//f7+/f7+/f7+/v/9/f/+/v3//f/+AP7+//8A//7+/f7+//39//7//gD9/fz9/f/++vv4/Pj2+PwBAP8C/AD5+gAC+P8BAQL6+Pn49voCAgICAf4B/vv7AAH6/QAA+fn5/Pz/AQAB+/oBAf3//gD4+Pb7//38/vwA9/v+//n4/wD9+Pj49vf3AgIBAvgB+P739wAB+f8AAPr6+f4B+fn5/Pr+/wABAAEA+vz7/PwA/wABAPv/AQEBAgUEAwIDBAQDAwEEAgMCAwEBAAABAQECAgEBAQICAf///wAA/v8AAAAAAf8A/////v/+AAD///8A/v8FBQQDBAQEBQQEBAQEAwQCAgICAQECAgIDAQIBAgEAAgACAgD/AgEBAQABAP8AAf//AQAAAAAAAP7/Af/+AP////7//wH/BQUECAgICQkFAgQGBwUKCgUFCAYEBgQJCAgHCQkDBAQDBAYFCAgHBgQHBwQEBgYHBwcFBQUFBwgHBQUGBgYICAgFBAUGAwUCBwYEAgcHBAQFCAgHCQgGAwQCAwYCCAQICAIEBwQCBAcGBwQEBgYFBgUFBQQEBAUFBQcFBgQEBQYFBgUG+/v5+fn5+fj39/j4+fn5+Pn4+fr6+fn5+vr6/Pv5+fn5+vr7/Pr7/Pv7+vz8/f39+/v7+/v8+/z8+/3+/Pz5+Pn4+Pj4+Pf3+fj5+Pj4+vn6+vr6/Pv6+fn6+fv5+vr6+vv7+vr7+vv7/fv7/f37+vz7+/z8/Pz7+/r8/Pv7/fz7/Pv7/Pv+9vP09Pbz8/T09fX19vT19vj29/n5+fr5+vr5+fj4+Pz8/f38/f39/fz8/f79/v39/vz+/v4B/v/9Af/z8/T09PTz8/Xz9fX08/X49/j6+vv5+vn6+fj4+Pz6+vz6+vz9+/n7+/38/f78/f7//f3+/fz9/P78/AAB/wD9/wH+//sACgoLDAgGCAoREQ4PDREICBERCA4SEBEHBwcIBgkREBAREA0RDQoKDxAICxAQCgoICQoPEBAQCQgODwsNDg4IBwYLDg0LEQsRBwoPEQgHDxAMBwYIBgcIERAREQkRBg0HBhAQCA8RDwgICAwPCgoJCQoMDRAQEBAQCggKCQoQDg4PDgoMAAAEAP7//gEEAwICAgL+AAMC/wICAgP//////v8FBAQEBAIDAgEBAwP/AgMD//7+AQIDBAUDAQAEBAECBgT+//8AAgMCBAIDAAECBAEBAwMD/////v4ABQQDBAEE/wP//wQD/wQDA/8B/gED//4AAQADAwMDAwMFAAAAAAEEAwQEBAAEAQMB+wD//vv9/f37+/v8/fz9/f39/fz///4A//3+/f///f39/P7+/f4A/v7/AAAA///+/gD9AP/+/v7+/gAAAf8A/f8A/P/9AAAA/QL///4BAQAA/wIA/v8A/wH/AAABAf/+AQD/AQACAAD/AAAAAQIA/////v0AAQH+AQH/AP7+AAP/BAQFBAQFBAUEBQYFBAQFBgQEBQUDBQQFBQUDBQUFBQUFBgUEBQQFBQQEBAQEAwMFBgYFBAQEBAYDBQYHBgQEAwUFBgYFBQUFBQQEBAQEBgQFBAUDBQMEBQUFBQMFBQMDBQUEAwUDBAQFBQUEAwMFBAQEBQQEBAQEBAQDBAQDBAQFBAQDAQMDAP///v8CBgYDAAP+/wIE/gMEBQX//////wAFBQYGBAIFAwAAAwYAAAYFAAICAgIDBQQGAAAFBQT/Bwb///8CBgQCBQEG/wEFBf/+BQUEAP///wH/BQYFBgAF/wMAAQUGAQQGBQABAgUFAAIBAQIDBQUGBgYEAQMBAgIFBAUFBgMDAQAAA/8AAQMB/v0CAgIDAwEAAwEBAQEAAAEAAQP+//3+AAIAAQIBAP8AAAD//wAAAAAA//4AAQH+/wAB//3//gD//f3+/v7+///+//0A/f79/wAAAf///v39/v/+AP//AP7///7+/AD9AP3+/wD///79///+AAD+AfwBAP/+/////QAA///+AP//AQABAAABAQEA/wAAAAACAAEA/wAB//8BAgEBAAABAAAAAQIAAQEBAAD//wABAgIB//4EAQD+/wL/Af//AP8AAAAA/wAAAv//AAEB//8B/wH/AQEAAQEA/wEB/wACAAACAgAA/wABAAD+/wABAAEBAQEC/wEAAAADAQEBAv8CBAIAAQQCBAL////+Af8DA//+BAH+/v4EBAQFBQP/AP///wIBAgQDAgEFBAACBAMDAwICAQIABAQDAgEJ/QEEAwIC/wABAAL/AwMA/wQEAAABBAUFBQQF//8A/wQBBQIFAwABBAEAAgUDAwIBBAMEBAQDAgIAAAACBAAEAwMCBAICAQIDAAABBQIBBgUGAQIGBgYFBAYGBAQFBAMEAwMCAQICAgIBAwMDBQEEBAEBBAEBAwEBBAQFAwEC/wEDAgQDAgICAQEAAgEAAwEBAAD/AAD/AQD//wACAf//AgIBAf7/AP8A/wAB/wABAQEAAQAAAwEA//4AAAECAQIBAAQA//8BAAECAgD++/v7/Pv7/Pz7/Pv7/Pv8/Pz8+/37/Pz7/Pr5+/v7+vr7+/v7/Pr7+/v6+vz8+/v7+/v6+/r8+/z5/Pn7/vv7+fv7+/z7/Pr8+/r7+vv6+vr5+vr5+/n6+/r7+/n7+vr5+vv7+vr5+fr6+/r7+/v8/Pr7/Pz8/Pz6+/n7+/v6/P38+/v8BAUFAQACAgD7+vv9//wEAvz7A/78/f0EAwMDAwP6+vv6/AH8/wQD/vwEAv78BAQEAgL//fz+BAT6/QL7Av0AAQL++/v++f36AP77+wAC+/v+AwQDAwMC+vv7+gL6A/8CBPz8A/z8/AQCBP78BAQDAwH//fz+/v78BAgEBAP8/P39/QX9AQIBCAICCAkKBgUKCQoIBwoKBgcHBwYDBAIBAAQDBgMDBgYEBAMDBAMBBAMD/wEAAAMDBAMBAgIBAQIEAwICAwIDBQQEBQMGAQADBgAAAgEA/wABAP//AwMCA/8DAf///wID/wAAAQH+AP8C/wH//f///wMCAwEDAf0A/v4C/wEBAgL/+fj49vv79/Xy9ffy9PH39/Ly+fLy8vP5+fv9+/n29ff19fX09Pj39fX79/b1+fn59/X29ff2+ff39vn39Pf7/fv69/f49fr1/Pz59/z9+fn6/f39+/3+9vf39f33/fv8/ff1/fn5+Pv8+fr3+fn6+vz59/X19vb3+fr5+vr3+Pb29/j3BQIBDBAQEA0ICQkGCgYODQYIDgQEAgELDAwMDAgBAQABAQL+AQMF/v0FA/z9BQUFAwL//f38AwP++wD/+PsQEBAMCQoKCQwJDwwICA0NAwUDCwoMDAsLAQACAQgBDAIMC//9CQH//wUGBQL/BQUFAwT//v38/Pz9BQECAAH9/fv7+wIA//7/BAAAAQIEAQEEAgQBAwQEAgMEAwEC/wD/AAIAAQEAAgICAwECAwD+AAEBAP4AAgICAAAC/wACAgEAAQEA/gD/Af8AAf8B///+Af79/gD//gD/AP7+AAH/AP7//v7//v8A/gAA/v79AP//AP7///7//wEAAQIA//////7/AAACAf7/9vj49fb29/f19/b19ff39vb29ff29/b29/X19vX19fb39fb39vf29ff19fX39vb29vb19vb19vb49vX3+Pf29fb29vb39/b39vb29fb29vb39vX19vb09fb39/b39fX39vf39/b19/X29vf39vb29/b3+Pf39fX29vf39vf29vj29/j4/P3//gAAAP/7/Pz9/vwCAPz6Afv7/PsAAAABAAD6+vn6+/78/AD//Pv//vr7/////fz8+vr6/v/6/Pz6+vsAAAD//Pz9+/78//78+v8A+/v7AAIBAAAA+vn5+v76APwAAPv7//v7+//+//v6/////v77/Pv6+vr6/P/9/v37+/v8+/37AAEA///+AQD//v3/AP8B////AP/+/wD+AAD///8A//3//v8AAP7//wAAAP7+/wH///8A/wD+/////gAB//7//v7+/f/9/v7+/v7//v4A//3+/v3///7+AP3+//7////9//8A/v7//wD///3+/wH+//7+//7//v4AAP3//wAA//7+/gH//Pv8//z8/v4B/f0BAQD+/wAA//8A///9/P37/P7+//39//7+/vz+/v39/v/+/f39/f7+//3//P3+/f39/f38+/z8/f78/fv9+vv8//r6/Pz6+vz7/Pr7/v38/fv8/Pz6+vz9+fz9/P37/fv8/f37+/v7+/7+///9/P38/fz+/vz9/fv9/wD++vj4+/n49fb3+vn6+vn6/Pz6+vr9/f37/f35+vv6+v77/v7+/fz///79/v7+AAD+/v7+///8/f8AAP34+Pj39vf49/j19/j4+Pn5+fn7+/v7/fv7+fv7+v37/fz8/Pv8/fr7+//9/v39/v7+/v7+/f3+/v7+//7///79/f79/QD+Af8A/v7+//79/v7+/v7///39/////v4AAP8A///9/gD+/wD+/wIA//8BAAEBAQABAQEAAf8BAgEBAQD/BAH+//7+/v7//v/+//7+/QD+/wAAAAEA/wEA/QAA/gH+/wEBAP//Af//AAEBAQIBAQACAAEBAAEAAQH/AQMBAAD/AAIBAf8ACQoIBgcHBgYGCgoGBQYGBgYGBwcICAkIBwcJBwcKCgoLCQgJCAgGCQoICAgIBwgHCAgICAoJCQkHCggHBwkHCAcKCgkKCgsKCQoLCQoICwsMCQgJBwkKCgoLCwoLBwsJCQoKCgoLCwgJBwoLBwgKCgoLCwgJCAkKCQcKCQkJCQoKCQoJ/fz8AAAB/wACBQQC/wH//wAA/f8AAAD9/f3//f0CAAAA//v//Pz8/f/8/P39/f38+/z8/f39/fv+/P76/v0AAAECBAQCAwIFAgICBAAAAQEA/////f/+AgAAAP0A/f/+/f///gH/APz+/P/+/f39/Pz+/v39/f39/f39/f79/fv8/fz8"}]},{steps:16,speed:3.8,stride:2.432,heads:[[.0717,1.3337,.214,.0797,1.3664,.2504,.088,1.4009,.2876],[.0756,1.3032,.2294,.0854,1.3321,.2684,.0956,1.3628,.3084],[.0679,1.3027,.2331,.0765,1.3309,.2729,.0854,1.3609,.3137],[.0395,1.331,.224,.0445,1.3606,.2634,.0496,1.392,.3038],[.0078,1.3648,.2097,.0087,1.3972,.2471,.0097,1.4316,.2854],[-.0176,1.39,.2016,-.0206,1.4242,.2373,-.0237,1.4604,.2737],[-.0409,1.389,.2052,-.0466,1.4231,.2408,-.0526,1.459,.2771],[-.0628,1.3702,.2092,-.0705,1.4032,.2454,-.0784,1.438,.2824],[-.0652,1.3377,.2169,-.0745,1.3693,.2539,-.084,1.4027,.2918],[-.0698,1.3017,.2335,-.081,1.3297,.2728,-.0925,1.3595,.3131],[-.0642,1.3011,.2299,-.0749,1.3294,.2692,-.086,1.3594,.3095],[-.0398,1.3323,.2145,-.0466,1.3632,.2527,-.0536,1.3959,.2917],[-.0119,1.3641,.2054,-.0144,1.3981,.2414,-.017,1.434,.2782],[.0215,1.3886,.191,.0226,1.4241,.2256,.0238,1.4616,.2608],[.0421,1.3829,.1966,.0461,1.4186,.2308,.0504,1.4561,.2657],[.0599,1.3635,.2006,.066,1.3972,.2365,.0723,1.4328,.2731]],grips:[[-.3907,1.2366,.5157,.1699,1.6002,.5674],[-.3915,1.2377,.591,.1768,1.604,.557],[-.3883,1.2822,.6314,.1885,1.6414,.5432],[-.3969,1.3469,.6282,.1712,1.6962,.525],[-.4125,1.4001,.6005,.1385,1.747,.5001],[-.4286,1.4282,.5646,.1215,1.7844,.4861],[-.4474,1.4163,.5219,.1039,1.785,.4915],[-.4622,1.3778,.4603,.0831,1.7565,.5112],[-.4528,1.333,.4048,.0759,1.6997,.5339],[-.4397,1.2934,.3659,.0622,1.6313,.5761],[-.4257,1.2826,.3427,.0569,1.5973,.593],[-.4061,1.298,.3348,.0707,1.5947,.59],[-.3916,1.3093,.3426,.0913,1.6,.5909],[-.3781,1.3122,.357,.1199,1.6089,.5785],[-.3795,1.2867,.3942,.1389,1.6062,.5799],[-.3851,1.2577,.444,.1567,1.6028,.5719]],layers:[{first:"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2//vAIP/sv/vANH/xf/VAIj/4P/XAJP/0P/sAG3/0v/FAIb/4//KAH7/6//2AGP/x//LAHD/1P++AG//3f/BAG3/5//VAFz/1//+AGP/s//JAEH/3///AGH/qv80An0Akv8xAmUAwf9ZAlwAwf+IAlwAsP+DAm0Ab/85AoEAef80AmsAi/80ApoA1/9OAm0Az/9gAoQAef8+Ao4AjP8fApMAbf8TAnUAZf8fAngAgf85ApkAW/9JAqQAbP9CAsYAUf8oArIASf83ArQAUv9LAggBSv9OAvAAXf9XAvYASf9kAuIA6P/rAFj/2f+oADz/yf+cADz/rP+wAD3/zP+SACf/x/+iADL/xf+PACv/wP+jADH/v/+iAD3/rP+tADP/wf+WACj/uv+YACj/tf+bACv/K/93Ah8BRf9zAhQBO/9VAvkAz/9xAd//2v+MApEAzf9NAjwADwBOAoUAt/90ATwAsP9vAf7/0v8mAjAA1P8TAl0AyP+YAnkA3P+kAmMA+v8qAh8A0/9vAioA2f+JAjUA3P8pAiYAzv9hAisA5P8FAmoAyv9pAeX/6f9yAdv/+/9zAeT/2P+VAosA/f+aAkgA7f+lAkoA",bends:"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"},{first:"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",bends:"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"},{first:"7f/RAWwA4//pAXIAv//mAU0AAAC5AmsA4P+yAmYA0v+HAm8A3/95AooARwCoAl8AJABsAn0AbAB4AnYAZwCjAlkAEABwAoEAYwBuAn4Ax/+IAnoAwP9pAnwAcQBdAnsA+/9YAo0AOABJAosA+/8lAnsAUABFAoIAzP9LAmMAQwAuAmwAZgBPAnMAvP9lAjgAxv9nAkgAzv9YAkgAEQApAn0AbABZAjkAcABnAiEAaQBJAlIAbwBaAjcAwv9VAlAA1/8zAm4AYAA/Al0AwP9TAkMA0f9NAlUAdABSAjUAv/83Ak0Ax/8+Al0AbQBCAj4AXQBEAkwA6f/2AXMAJwD7AXgATQD0AV4Azf8SAmgAYwArAkYAu/8JAkUAzP/7AVoAxf8VAkUAXAD/AUEAXgAQAkAANwDjAWwAxP8FAkEAvv/9AT8ATADYAU0AVgD5AT4AWgD8ATgAWAD7ATsAvP/vATUAJgDgAXUAKwDKAWYAUwDqAVAAVgDhATQAFQDLAW0AUgDaATwAu/8JAkUAvv/9AT8AvP/vATUADACsAkoA+/+wAkAAAAC5AmsAUACgAjEAMgCmAkkARwCoAl8A4P+yAmYAZwCjAlkA3P+vAkwAJACJAiEAawCYAjUA7P+fAikA7/+HAhgAVAB8AhMA1P+IAiEAyf+PAkIAcABnAiEAZgBYAhYAyv9rAiAAwv9tAiwAQwBlAg4AvP9lAjgAzf9kAjUAwv9kAikAwP9TAkMAzv9YAkgAx/9XAisAbABZAjkAdABSAjUA0/9JAhwAcABVAiEAbQBCAj4AFgBEAhQAv/83Ak0Ay/82AiIA8v8pAhIAMgASAg4AUAAjAhwAYwArAkYA3/8oAhEADwAmAhYATQAGAiEAyv8pAioAxf8VAkUAXgAQAkAAxP8FAkEAzP8JAiwAzf8TAh4A3/8ZAhYA7/8XAgkADAAMAgIAVgD5AT4AWgD8ATgAWAD7ATsAwf8HAiUAwv8BAhgA4v8CAv//NQAOAggAVgDhATQAu//4ASMAzf8CAggAOgD4Af7/TADzAQcA7v/CAWkA5//aAXAAwP/aAUsA//+rAnUA4P+kAnAA1v91AncA4/9oApEARwCeAmUAJwBbAoAAbwBoAnkAZwCYAmAAEwBfAoYAZgBeAoAAy/92AoEAw/9YAoMAdABNAn0A/v9HApIAOwA4Ao0A/v8VAnwAUwA2AoMAzv88AmcARQAfAmsAaQBAAnQAvP9ZAj4Ax/9YAk4Az/9KAk4AFAAaAn4AbgBOAjkAcABeAiMAbAA7AlIAcABQAjcAxP9HAlYA2v8kAnAAYgAxAl0Awf9GAkkA0/8+AloAdQBHAjUAwf8qAlAAyP8wAmEAbwA2Aj0AXwA3AkwA7P/nAXEAKgDrAXQATwDmAVkA0P8DAmkAZQAfAkQAvf/8AUYAz//tAVkAx/8JAkYAXgDzAT0AYAAEAj0AOgDUAWYAxv/5AUIAwP/xAUAATQDMAUYAWADtATkAXADwATMAWgDvATYAvf/kATMAKQDSAW8ALQC9AV8AVQDdAUoAVgDVAS0AFwC8AWcAUwDOATQAvf/8AUYAwP/xAUAAvf/kATMADACgAlIA+v+jAkkA//+rAnUAUACVAjgAMwCbAlEARwCeAmUA4P+kAnAAZwCYAmAA3P+hAlYAJAB/AigAawCNAjsA6/+TAjIA7v98Ah8AVABzAhcA0/99AioAx/+CAksAcABeAiMAZwBPAhgAyv9gAicAwf9iAjMAQwBdAhEAvP9ZAj4Azf9YAjwAwv9YAjAAwf9GAkkAz/9KAk4Ax/9MAjAAbgBOAjkAdQBHAjUA0/8+AiEAcQBMAiIAbwA2Aj0AFwA6AhYAwf8qAlAAy/8rAiYA8v8fAhQAMgAJAgwAUAAaAhsAZQAfAkQA4P8eAhMAEAAdAhcATgD8AR4Ay/8eAi0Ax/8JAkYAYAAEAj0Axv/5AUIAzv/+AS0Azv8JAh8A3/8PAhcA8P8OAgoADQACAgEAWADtATkAXADwATMAWgDvATYAw//8ASUAwv/4ARgA4v/5Af//NQAFAgYAVgDVAS0AvP/uASIAzf/5AQgAOQDwAfn/TADqAQIA",bends:"APv//fz5+fz6+fz6+vr7+vr6+vr8/Pv+/f36/P/7/vv7/P37/vz9/P38/P37/P38/f39/f39//39/f79/v0A///9/f79/v39/Pz8/Pz+/P3//v7+//39//7+/f79/f78/v/9/P78/wAAAPz+/v/+/f39/f4A/v/9/f39AP8AAP7/AQAODwwODhEPDBAQDQ8QERAQEBEQDw4QEAwPDQ4ODBAMDQ4QDQ4ODA0PDw4QDw4ODQ4LDg4QDAwODg4ODA4ODw8QDg0MDAwNDg0MDA4NDQwODQwMCw0MDAwLCgwMDQ0NCw4ODAwPDAwLCwwLDgsKDAsLDgwMCwsKDA4ODgwJCgwPCwoKC//+/vb2+Pn+/v78+wD5+f/6/v3/+wEA+fn5/QEAAQH5/AD5+gH7+gIB/wID+wP7/vwCAgP7+wQDBAP+AwMEBAEF+/v++vj2/Pr+9vz2+v33+v739wD/+Pj++fj4+fn6AQH5AAL++/n8AQED/P0B+vwC+/z9/fz/AwQD/fz9AQT9/QMC+/z9+Pf29vn19/j19vT19/f3+vj4+ff6+Pn6+/r5+vr4+fr6+vv6+/j6+vz7+/z8/P38+/3+/f39/f37/v39/P38/v349/j4+Pn3+Pf5+fr5+vr6+vz8+/z6/Pr6+fv7+vv8+/z7/Pz9/Pv9/v38/Pz9/v79/v39/f3+/f/9/f7//v0NDAoKCg0PDRARDRERDQ0RDg8MEAwODwkKCw8MCw4NCwwNCQwMCwsMDQ0ODQwNCgoLDAwMCgoKDAsMCQ0LCwkLCwoKCQwLCg0MDQoNDAoMCAgLCQoLCwcJCwkJBwkLCQwMBwsMCQsJCQgLDQkKCwkLDAoICAkJCQwLDAkKCQgJCQgKCgMCAvb2+Pn7/AD9+//5+QH8//8B+gEB+fn5AAL/AQL5/AP4+gL7+wICAAMF/wIA//0FBAUAAAUFAwUCBAYEBQgFAAAC9/b2+/r79v31+/339/739v8B+Pj/+fj4+Pn5AgL7AQL9+/z+AQIC/QAF/f0EAP/9/gABBQMFAAIBAQUCAQIEAP///v/+/v0A/v7//v///f7///4A/v4AAAD//v7+/f8B/v///v/+/v8A//8A/wD//v7+///+/////wH//f8C/wEA/gH+//7+/v3//v///f4A/v/+/v7+/v4A/wD/AP/+/v/+/v7//////v///v7//v7//v7+///////+AP//AgD//wECAgIBAQQDAgQEAwIEBAMEAwQEBAEDBAABAQIDAgMDAQMEAQADAQIDBAMEBAIDAQMBAwQEAQEEAwQCAAQEBAMDAgEBAAEAAQEBAgEDAAECAgEBAQACAgIAAQAAAgEBAAMDAgIDAQEBAQIDAwABAgEBBAECAQAAAQMEAgAAAAIDAAEAAQQDAv/9AP/9AP79AP7///0AAAH/AAH+AAEAAf//AP8BAf4CAAABAQD+AwICAwABAwMCAQMCAgQCAwIBBAIEBQAFAQIB/v7//v79/f3//v3+//7////+AQH+AAEBAgAA/wAB/wABAQICAgEAAgEAAQMBAgICAQECAgMCAAACAgUBAQQEAgEBAwMDAwMCAwMEAwMDBAMCAgMCAwMBAgECAQICAwMBAwICAQEDAQECAgEBAQECAwEBAQEBAQABAQEBAQH9Af8BAQECAgMDAgMDAwMBAwMBAQIDAgEDAwABAQICAQIBAQIBAQIBAQEAAQEBAAEBAwEBAgEBAAEAAQECAAEB/QEBAQD+/fz+/fv6/Pv7/Pz7+/z6/Pz8+/79+//+/f39/fz9/vz8/v79/f39/Pz8/P39/vz9/fz9/f79/f3+/f39/v7+/f7+/f3+/v3+/P38/f39/f79/f39/f3+/v/+/f79/v39/f79/v39/f/9/f7+/v79/P39/v7//v39/v79/v/+/f7///8BAQQHAwMDAQEBAwEDAwECAAEBBP8BAwMEAQABAAADAwEDA/8DA/8CAf//AAACAAH/AP8BAgAAAP8B/gH//wH/AgIBBAUEAgIDBwEFBAIGBAEEBQEBBAMCAwQDAwQEAP8CAf8BAwIBAAAAAQIBAwEAAQECAgIAAAD/AgIAAP8BAQEB/gABAgIAAAEBAQAAAQEAAAEBAQAAAAABAQIAAAAA/wAB/wEBAQEAAAH///8A/////wAAAAABAAH///8AAf8C/wD/Af8CAwIAAgECAAIBAQEBAgEBAAAAAAIBAgABAgAAAQAAAAABAAEBAP8AAQAB/wAA/wEBAQAB//8AAQD/Av//AADz9Pf19vL09vHx9PLx8vLz8/Hz8vPy8/X09fL09vP09PPz9fT09vX09PTy9PTz9fX29PX09vX19PT1+PP08/bz9vX1+PX29fX19vb09vf09vf2+Pj29ff39vX39/X19/T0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/fz9/fv9/v78+/z9/fz7/Pv7/f3+/fz8+/v7+/37/fz7/Pz7/Pz8+/v7+/39/f39/Pr6/fr7/f/8+/38/Pz7+/39+/79/f38/fv8/f39/P37/f37/AABAf0A///8//37//3+//0A/QH9AP/9AQEA//7+//8AAP4AAP0AAf7+AAEAAP4CAgIA/gACAQEAAAACAAIBAQUAAgEC/f/9/f38APv+/vz///3+/v7+AP/+AQD/AAD//v0B/f7/AAEAAAD+AQABAAL+AgEBAgAAAAAAAgECAAECAgIBAf8A+fv8+vr7+/r5+vr7+vv7/fv9/Pv8/fz8/fz8/Pz9+/39/f78/Pz+/f79/f/+/v/9/v/+//79/////v7/AAH//v/6+vn8+/r7+vr8+/r7/fv6/Pz8/vz8/Pz9/P39/f/9/P/+/gD//v3//f7+/v3///7+AP7+/f//AAD9/wAAAP/z8fP08e7w9u7v9u/w7u/x7+/w8PHz8fPx8vH39/L38fHy8vD28fL19fHx8/D18/Pz9PXy8/P19fX09PHz8/Xz8/Pz9PT09Pb19vH28fb19Pb39fP3+PX2+PPz9PLy9Pf29fj19vH1+Pb29fX39vTz9fP19fb29vX19PX19/b19vf49/v+/QoIBgYMBggNBQgGBQgFBgEGAwMHAwQEAgYHBQYDAQYEBAcCAgYH/wABAAX+/gABA//+/v0BAQH8//z+/vr+/v78CgkKDAsMCA0JCgwJBwkIBwcHBQUHAwUGBAQFBgcCBwYFAgECAgMFAQMBAgAD/v//AAIBAQEB////Av79/////gD////+AP7///0B/gD//wD/AAAAAP8A//8A/wAA/wD///////8A//8B//8B/wAAAP7///8AAAABAP8A/wAA//4AAP/////9//7//f7+/v/+/f//AP///v8AAP///wD///7+//7/AP7////+AAD/AP///wD/AAAAAQD/AP8BAP////75+Pv3+fn3+vr6+fj6+fn4+fn5+vj4+vn4+fj5+fr5+Pj6+fr7+Pn7+fj5+fn5+fn5+fn5+fn4+fr5+/n5+fn4+vn5+/r59/r6+vn5+fn7+fj6+Pn5+vj3+fn5+fn5+fn7+fr7+fj5+Pr6+fr6+vn5+fn5+fn5+fn6+fn7+/r5+vn5+QD/AP//AAD/AP////8AAP//////////Af//AP8A//8AAP7///8A//7+AP/+AP8BAP///wABAP////8A/v4AAP7/AQAAAAD//////////v////8AAQAA/wEAAf////////8A//7/AAH/AP//Af//////AQABAQAA////AAD/AAD/////"}]},null];var k8=3.85,F8=4.2,O8=[-3.13,-.87],bf={every:6,rest:21,lean:.62,drop:.13};function N8(n,t){if(n%bf.every)return 0;let e=(t+n*1.37)%(bf.rest+n%9);return X(e,0,.28)*(1-X(e,.5,1.2))}function A1(n,t){n.flees=!0,n.gait=n.speed>k8?0:1,n.effort=n.speed/F8;let e=N8(n.id,t);n.slope=bf.lean*e,n.y-=bf.drop*e,n.tall=gf(n.id,n.presence),n.width=vf(n.id,n.tall);let{stride:i,steps:s}=d1[n.gait];return n.phase=xf(n,i/s,s)/s*2*Math.PI+O8[n.gait],n}function p1({position:n,normal:t,uv:e,index:i}){let s=new ie;return s.setAttribute("position",new Gt(n,3)),s.setAttribute("normal",new Gt(t,3)),s.setAttribute("uv",new Gt(e,2)),s.setIndex(new Gt(i,1)),s}async function H8(n){let t=URL.createObjectURL(new Blob([n],{type:"image/jpeg"}));try{let e=await new na().loadAsync(t);return e.colorSpace=je,e}finally{URL.revokeObjectURL(t)}}async function m1({maps:n}){let[t,e]=await Promise.all(n.map(H8));return t.wrapS=t.wrapT=Ki,t.anisotropy=4,{soil:t,rough:e}}var g1=Z("#6b452f"),G8=Z("#b0552f"),od=Z("#cf8a55"),V8=Z("#c08a45"),X8=Z("#3a2830"),v1=Z("#7d4b30"),W8=Z("#8d7868"),ps=(n,t,e,i,s,r)=>Lt(n,t,e,i,s,r,5),io=n=>(...t)=>{let e=new Re;return n(e,...t),jr(tf(e))};function Da(n,t,e,i,s=G8){let r=[[.09,0],[.21,.24],[.17,.42],[.075,.5],[.1,.58]];Yt(n,new Si(r.map(([o,a])=>new ht(o*i,a*i)),7),s,[t,0,e])}function ad(n,t,e,i){Yt(n,new oi(.27*i,.19*i,.3*i,8,1),V8,[t,.15*i,e])}function x1(n,t,e,i,s,r){let o=Math.cos(r)*i/2,a=Math.sin(r)*i/2;Lt(n,[t-o,.13,e-a],[t+o,.13,e+a],.14,Z(s),.14,6)}function w1(n,t,e,i,s){let r=Yt(n,new bn(.72,.05,1.8),Z(i),[t,.05,e]);r.rotation.y=s}var y1={cooking:io(n=>{for(let t of[0,2.1,4.2])ps(n,[.55*Math.sin(t),0,.55*Math.cos(t)],[0,1.25,0],.028,g1);Ut(n,[0,.72,0],[.17,.27,.13],v1,6),Da(n,.75,.2,1),Da(n,.95,-.25,.72,od),ad(n,-.65,.65,.9);for(let t=0;t<4;t++)ps(n,[-.9+t*.05,.07+.09*(t%2),-.55+t*.1],[-.15,.08+.1*(t%2),-.75+t*.12],.055,g1)}),bedding:io(n=>{w1(n,-.55,0,"#9f3f35",.12),w1(n,.5,.15,"#3f6f74",-.2),x1(n,-.5,-.8,.7,"#d9b076",.1),x1(n,1.25,.1,.8,"#7a4664",1.3),Ut(n,[1.2,.16,-.7],[.3,.18,.2],v1,6),Da(n,-1.15,.5,.7,od)}),stores:io(n=>{for(let[t,e,i]of[[0,0,.2],[.52,.1,.2],[.25,.05,.52],[-.48,.2,.2]])Ut(n,[t,i,e],[.33,.22,.24],Z(i>.3?"#d8b98a":"#c09a6c"),6);Da(n,.95,.3,1.25),Da(n,.8,-.35,1.05,od),ad(n,-.95,-.1,1.1),ad(n,-.6,-.55,.85)})},b1=io(n=>{for(let t=0;t<7;t++){let e=t*.9;Yt(n,new Pi(.19),W8,[.52*Math.sin(e),.05,.52*Math.cos(e)]).rotation.set(t,t*2,0)}for(let t=0;t<4;t++){let e=t*1.57+.3;ps(n,[.42*Math.sin(e),.06,.42*Math.cos(e)],[0,.26,0],.055,X8)}});function j8(n,t,{along:e,across:i,hip:s,width:r}){for(let o of[-1,1])for(let a of[-1,1])ps(n,[o*e,s,a*i],[o*e*1.05,0,a*i],r,t,r*.6)}function M1(n,t){let e=Z("#b98350");Ut(n,[0,t,0],[.86,.4,.36],e,7),Ut(n,[-.08,t+.36,0],[.4,.38,.27],e,6),ps(n,[.62,t-.02,0],[1.05,t+.12,0],.22,e,.14),ps(n,[1.02,t+.04,0],[1.16,t+.86,0],.14,e,.09),Ut(n,[1.3,t+.9,0],[.27,.13,.11],e,6);for(let i of[-1,1])Yt(n,new bn(.72,.4,.07),Z("#8d3038"),[-.08,t+.12,i*.36]);return Yt(n,new bn(.4,.07,.66),Z("#c58a45"),[-.08,t+.36,0]),e}var _1=io(n=>{let t=M1(n,1.4);j8(n,t,{along:.52,across:.18,hip:1.35,width:.1})}),E1=io(n=>{let t=M1(n,.42);for(let e of[-1,1])ps(n,[.55,.14,e*.3],[.95,.08,e*.32],.1,t,.07),ps(n,[-.6,.16,e*.32],[-.05,.08,e*.42],.13,t,.07)});var q8=i1.replace("uniform float time;","uniform float time;varying float phase;").replaceAll("time*","(time+phase)*").replace("void main(){","void flame(){");function C1({uniforms:n,corner:t,extra:e="",paint:i="flame();",...s}){return new Me({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 point;varying float phase;${e}
void main(){
 phase=float(gl_InstanceID)*.61;
 vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 float size=length(instanceMatrix[1].xyz);
 ${t}
 gl_Position=projectionMatrix*center;
}`,fragmentShader:`${e}${q8}
void main(){
 ${i}
}`,...s})}var B1=9,J8=.62;function P1(n,t,e,i){let s=new ze(t,e,i.length),r=new oe;return i.forEach(({x:o,y:a,z:c,size:l},f)=>s.setMatrixAt(f,r.makeScale(l,l,l).setPosition(o,a,c))),s.frustumCulled=!1,n.add(s),s}var K8={extra:"varying vec2 glowPoint;uniform float night;",corner:`size*=${J8};glowPoint=position.xy;
 center.xy+=(position.xy*6.5+vec2(0.,.55))*size;
 point=vec2(position.x*6.5*.72+.5,(position.y*6.5+.55)*.62);`,paint:`vec4 fire=vec4(0.);
 if(point.x>0.&&point.x<1.&&point.y>0.&&point.y<1.){flame();fire=gl_FragColor;}
 float halo=max(0.,1.-2.*length(glowPoint));
 vec3 glow=vec3(1.,.42,.11)*halo*halo*(.05+.62*night)*(.92+.08*sin(time*11.+phase*9.));
 gl_FragColor=vec4(fire.rgb*fire.a+glow*(1.-fire.a),fire.a);`,blending:Xc,blendSrc:Wc,blendDst:br},Z8=`
attribute float puff;varying vec2 point;varying float age,seed;uniform float time;
void main(){
 seed=float(gl_InstanceID)*.37+puff*.19;
 age=fract(time*.045+puff/${B1.toFixed(1)}+seed);
 vec4 origin=instanceMatrix*vec4(0.,0.,0.,1.);
 float size=length(instanceMatrix[1].xyz);
 origin.xyz+=size*vec3(-1.1*age-2.9*age*age+.25*sin(age*9.+seed*20.),.7+6.4*age,.6*age*age);
 vec4 center=modelViewMatrix*origin;
 center.xy+=position.xy*size*(.5+3.1*age);
 point=position.xy*2.;
 gl_Position=projectionMatrix*center;
}`,$8=`
varying vec2 point;varying float age,seed;uniform float night;
${no}
void main(){
 float curl=groundNoise(point*1.9+seed*37.)-.5;
 float body=1.-length(point)+curl*1.25;
 float alpha=smoothstep(.08,.75,body)*(1.-smoothstep(.62,.98,length(point)))*smoothstep(0.,.10,age)*(1.-smoothstep(.45,1.,age));
 float light=smoothstep(.35,.55,body+.35*point.y);
 vec3 day=mix(vec3(.70,.60,.60),vec3(.97,.91,.83),light);
 vec3 dark=mix(vec3(.22,.20,.36),vec3(.36,.31,.47),light)+vec3(.5,.18,.03)*(1.-smoothstep(0.,.35,age));
 gl_FragColor=vec4(mix(day,dark,night),alpha*mix(.55,.34,night));
}`,S1=(n,t,e)=>P1(n,new He,C1({uniforms:e,...K8}),t);function T1(n,t,e){let i=new He,s=new ie,r=[],o=[],a=[];for(let c=0;c<B1;c++)r.push(...i.attributes.position.array),o.push(c,c,c,c),a.push(...Array.from(i.index.array,l=>l+c*4));return s.setAttribute("position",new Zt(r,3)),s.setAttribute("puff",new Zt(o,1)),s.setIndex(a),P1(n,s,new Me({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:Z8,fragmentShader:$8}),t)}var Mf=Z("#4a3540"),t9=Z("#795243"),cd=Z("#704433"),D1=Z("#dca66c");function e9(n,t,e){let i=Math.abs(n),s=e?0:.22*Math.sin(Math.PI*i)+.2*Math.sin(Math.PI*t);return[2.5*n,2.26-i*.98-s,4*t-2]}function n9(n,t){for(let i of[-1,1]){let s=[t*2.5,1.28,i*2],r=[t*3.39,.13,i*2.74];Lt(n,[s[0],0,s[2]],s,.048,cd),Lt(n,s,r,.014,D1,.014,5),Lt(n,[r[0],0,r[2]],[r[0]+t*.08,.28,r[2]],.039,cd)}let e=[0,2.33,t*2];Lt(n,[0,0,t*2],e,.055,cd),Lt(n,[0,2.17,t*2],e,.064,D1)}function i9(n,t,e){let i=e?1:8,s=(r,o)=>e9(t*r,o,e);if(Ae(n,i,i,s,Mf),Ae(n,i,1,(r,o)=>[t*2.5,s(1,r)[1]*o,4*r-2],Mf),Ae(n,i,1,(r,o)=>[t*r*2.5,s(r,0)[1]*o,-2],Mf),Ae(n,i,i,(r,o)=>{let a=.35*(1-o*o),c=a+r*(1-a),l=e?0:.07*(1-o)*Math.sin(r*15);return[t*c*2.5,s(c,1)[1]*o,2+l]},Mf),!e){n9(n,t);for(let r of[.24,.49,.74,.98])Ae(n,1,i,(o,a)=>{let c=s(r+.016*o,a);return c[1]+=.024,c},t9)}}function I1(n,{far:t=!1,entries:e}={}){let i=Ht();for(let s of[-1,1])i9(i,s,t);e?Zn(n,pi(i),Ai(),e,!1):ee(n,i)}var r9=205,R1=[2.5,2],ld=["#ffffff","#ffe9d6","#d9c3cf","#ffd9bd","#c9b6b0"],Q1=Xt(0,1,0);function o9(n,t){let e=new Be().setFromUnitVectors(Q1,Xt(...n)).multiply(new Be().setFromAxisAngle(Q1,t)),{x:i,y:s,z:r}=new pn().setFromQuaternion(e);return[i,s,r]}var fd=({x:n,z:t})=>Math.hypot(n,t)<r9;function z1(n,{height:t,normal:e,tents:i,land:s},r,o){let a=new ke({vertexColors:!0,side:xe,roughness:1});function c(g,p,A){if(!p.length)return;let x=p.map(v=>({p:[v.x,t(v.x,v.z)-.03,v.z],r:o9(e(v.x,v.z),v.angle??0),...A(v)}));Zn(n,g,a,x,!1)}let l=({size:g})=>({s:[g,g,g],c:"#ffffff"});function f(g,p){if(!g.length)return;let A=g.map(({x,z:v,angle:w,size:C,shade:M,halfWidth:B,halfDepth:D})=>({p:[x,t(x,v)-.05,v],r:[0,w,0],s:[B/R1[0],C*(.84+.16*M),D/R1[1]],c:ld[Math.floor(M*ld.length)%ld.length]}));I1(Xe(n),{far:p,entries:A})}function h(){let g=i.filter(fd);for(let{x:p,z:A,halfDepth:x,size:v}of g)r.shadow(p,A,x*1.1,2.2*v,.9);f(g,!1),f(i.filter(p=>!fd(p)),!0)}function u(){for(let{x:g,z:p,size:A}of s.kits)r.shadow(g,p,.8*A,.5,.5);for(let[g,p]of Object.entries(y1))c(p(),s.kits.filter(A=>A.kind===g),l)}function d(){for(let{x:g,z:p}of s.animals)r.shadow(g,p,.75,1.1,.8);c(E1(),s.animals.filter(({resting:g})=>g),l),c(_1(),s.animals.filter(({resting:g})=>!g),l)}function m(){if(!s.fires.length)return;c(b1(),s.fires.filter(fd),l);let g=s.fires.map(({x:p,z:A,size:x})=>({x:p,y:t(p,A)+.05,z:A,size:x}));S1(n,g,o),T1(n,g,o)}return[h,u,d,m]}var L1=40,U1=6,a9=Hi.air+U1,c9=n=>L1*n+(a9-L1)*n**7,l9=12,f9=n=>19*n+164*n**3;function h9({fineness:n,outer:t},e){let i=[0];for(;i.at(-1)<l9;)i.push(f9(i.length/n));let s=i.at(-1),r=s-i.at(-2),o=2*(e-s-r*t)/(t*(t+1));for(let a=1;a<=t;a++)i.push(s+a*r+o*a*(a+1)/2);return i}function k1(n,{cells:t,fine:e,border:i}){if(e){let r=h9(e[n],Hi[i]+U1);return[...r.slice(1).reverse().map(o=>-o),...r]}let s=t[n];return Array.from({length:s+1},(r,o)=>c9(2*o/s-1))}var _f=`
float reliefHash(vec2 cell){return fract(sin(dot(mod(cell,512.),vec2(12.9898,78.233)))*43758.5453);}
float reliefNoise(vec2 cell){
 vec2 root=floor(cell),blend=fract(cell);
 blend=blend*blend*(3.-2.*blend);
 return mix(mix(reliefHash(root),reliefHash(root+vec2(1,0)),blend.x),mix(reliefHash(root+vec2(0,1)),reliefHash(root+1.),blend.x),blend.y);
}
// share is how much of the hills the haze takes.
vec3 reliefColor(vec3 location,vec3 face,float distanceMix,float share){
 vec2 soil=location.xz+location.y*vec2(.65,.39);
 float spread=max(length(dFdx(soil)),length(dFdy(soil)));
 float fleck=.5+(reliefNoise(soil*.023)-.5)*.49+(reliefNoise(soil*.105)-.5)*.3;
 fleck+=(1.-smoothstep(.4,4.,spread))*((reliefNoise(soil*.34)-.5)*.21+(reliefNoise(soil*.89)-.5)*.14);
 fleck+=(1.-smoothstep(.08,.51,spread))*(reliefNoise(soil*2.7)-.5)*.092;
 // From afar the flecks would only lie in stripes over the hills. Their slopes show instead.
 float clear=1.-smoothstep(3.,16.,spread);
 fleck=mix(.5,fleck,clear);
 float light=dot(face,normalize(vec3(.83,.46,.31)));
 float fold=(.09*light+.045*smoothstep(.41,.5,light))*smoothstep(.02,.07,distanceMix)+.055*smoothstep(.51,.56,fleck)+(1.-clear)*.2*(light-.35);
 vec3 gold=mix(vec3(.395,.214,.205),vec3(.69,.425,.24),fleck);
 vec3 grass=mix(vec3(.235,.285,.16),vec3(.63,.53,.27),fleck);
 vec3 moon=mix(vec3(.065,.067,.135),vec3(.16,.164,.272),fleck);
 vec3 base=mix(mix(gold,grass,farDay),moon,farNight);
 // By night the hills are as bright as the ground in front of them.
 base+=farNight*vec3(.085,.10,.075);
 vec3 paint=base+fold*(1.-farNight*.68)*vec3(1.,.84,.61);
 return mix(paint,farMist(),share);
}
// Folds and flecks change with the logarithm of the distance, from 50 m to 20 km.
vec3 reliefAt(vec3 location,vec3 face,float away){
 return reliefColor(location,face,clamp(log(length(location.xz)/50.)/5.9915,0.,1.),.05+.95*hazeAt(away));
}`;var F1=`
${no}
vec3 soilColor(vec3 place,vec3 trace,float upward,float mapped,float weave,float night){
 vec2 point=place.xz;
 float spread=max(length(dFdx(point)),length(dFdy(point)));
 float near=1.-smoothstep(.06,.5,spread);
 float middle=1.-smoothstep(.5,3.,spread);
 float close=1.-smoothstep(2.,7.,spread);
 float broad=groundNoise(point*.034+3.),field=close>0.?mix(.5,groundNoise(point*.13+11.),close):.5;
 float patchy=middle>0.?mix(.5,groundNoise(point*.52),middle):.5,fine=near>0.?mix(.5,groundNoise(point*2.3),near):.5;
 float grain=near>0.?mix(.5,groundNoise(point*vec2(7.,9.)),near):.5;
 float steep=1.-smoothstep(.80,.93,upward+.05*(patchy-.5));
 float ragged=(patchy-.5)*.5+(fine-.5)*.3+(grain-.5)*.12;
 float soft=.035+min(.2,spread*.12);
 float trodden=smoothstep(.42-soft,.42+soft,trace.r+ragged*.75);
 float worn=smoothstep(.12,.5,trace.r+ragged*.4);
 float wet=smoothstep(.40-soft,.40+soft,trace.g+ragged*.5);
 float mud=smoothstep(.93-soft,.93+soft,trace.g+ragged*.45);
 float cover=.40*broad+.32*field+.28*patchy+.16*(fine-.5)+.09*(grain-.5)-.30*worn;
 float grass=smoothstep(.41-soft,.41+soft,cover);
 float green=smoothstep(.55-soft,.55+soft,cover+.18*trace.g);
 vec3 earth=mix(vec3(.44,.275,.13),vec3(.555,.37,.18),smoothstep(.40,.60,field+.5*(fine-.5)));
 vec3 straw=mix(vec3(.44,.34,.12),vec3(.56,.435,.16),smoothstep(.42,.58,patchy+.6*(fine-.5)));
 vec3 herb=mix(vec3(.215,.265,.075),vec3(.33,.36,.105),smoothstep(.42,.58,fine+.4*(patchy-.5)));
 vec3 lush=mix(vec3(.085,.19,.055),vec3(.17,.30,.075),smoothstep(.42,.6,fine));
 vec3 path=mix(vec3(.66,.42,.235),vec3(.79,.54,.32),smoothstep(.35,.62,patchy+.5*(grain-.5)));
 vec3 stone=mix(vec3(.36,.255,.20),vec3(.60,.45,.33),steep>0.?smoothstep(.44,.56,groundNoise(vec2(place.y*.9+patchy*2.,point.x*.05+point.y*.04))):0.);
 vec3 color=mix(earth,straw,grass);
 color=mix(color,herb,green);
 float scrub=.16;
 if(close>0.)scrub=mix(.16,smoothstep(.60,.66,groundNoise(point*.27+31.)+.22*(groundNoise(point*.9)-.5)+.12*(field-.5)-.35*worn),close);
 color=mix(color,vec3(.21,.215,.075),.72*scrub*(1.-near*.7)*(1.-mapped*.6));
 color*=.84+.32*smoothstep(.3,.7,groundNoise(point*.012+5.));
 color=mix(color,stone,steep*(1.-.6*green));
 color=mix(color,lush,wet);
 color=mix(color,path,trodden*(1.-.75*wet));
 color=mix(color,vec3(.34,.235,.13),mud);
 color*=mix(1.,.55+1.55*weave,.55*middle);
 float shade=smoothstep(.16,.46,trace.b+ragged*.10);
 color*=mix(vec3(1.),vec3(.50,.40,.60),shade*(1.-.72*night));
 return color;
}`;var ud=112,so=On?512:1536,O1=so/(2*ud),hd={trodden:"255,0,0",wet:"0,255,0",shade:"0,0,255"},u9=[.585,.811];function N1(){let n=document.createElement("canvas");n.width=n.height=so;let t=n.getContext("2d",{willReadFrequently:!0});t.fillStyle="#000",t.fillRect(0,0,so,so),t.globalCompositeOperation="lighter",t.lineCap=t.lineJoin="round",t.setTransform(O1,0,0,O1,so/2,so/2);function e(o,a,c,l,f,h=1,u=0){let d=t.createRadialGradient(0,0,l*.15,0,0,l);d.addColorStop(0,`rgba(${hd[o]},${f})`),d.addColorStop(1,`rgba(${hd[o]},0)`),t.save(),t.translate(a,c),t.rotate(u),t.scale(h,1),t.fillStyle=d,t.beginPath(),t.arc(0,0,l,0,Math.PI*2),t.fill(),t.restore()}function i(o,a,c,l){t.strokeStyle=`rgba(${hd[o]},${l/4})`;for(let h=1;h<=4;h++)t.lineWidth=c*h/4,t.beginPath(),a.forEach(([u,d],m)=>m?t.lineTo(u,d):t.moveTo(u,d)),t.stroke()}function s(o,a,c,l,f=.75){let[h,u]=u9,d=.5*l;e("shade",o+h*d,a+u*d,c,f,1+d/c,Math.atan2(u,h))}function r(){let o=new mn(n);return o.flipY=!1,o.anisotropy=4,o}return{spot:e,line:i,shadow:s,finish:r}}var d9=5.2,A9=`attribute float warmth;varying float firelight;varying vec3 groundPoint;varying float upward;
`,p9=`
varying float firelight;varying vec3 groundPoint;varying float upward;
uniform sampler2D traces,soil;uniform float night,time,landTurn;uniform vec3 soilPlace;
#define TURNS_INTO_HILLS
vec3 landPlace(vec3 place){
 float c=cos(landTurn),s=sin(landTurn);
 return vec3(place.x*c+place.z*s,place.y,place.z*c-place.x*s);
}
${_f}
${F1}
float fireWarmth=0.;
vec3 groundColor(){
 vec2 point=groundPoint.xz;
 vec2 spot=point/${(2*ud).toFixed(1)}+.5;
 float inside=1.-smoothstep(.40,.495,max(abs(spot.x-.5),abs(spot.y-.5)));
 vec3 trace=texture2D(traces,spot).rgb*inside;
 // The soil picture twice, wide and fine, so that grit shows at the feet.
 float weave=dot(.5*(texture2D(soil,point*.21).rgb+texture2D(soil,point*.77+.31).rgb),vec3(.3,.5,.2));
 weave=max(0.,.29+1.9*(weave-.29));
 fireWarmth=firelight*night*(.9+.1*sin(time*9.+point.x)+.06*sin(time*17.+point.y));
 return soilColor(groundPoint+soilPlace,trace,upward,inside,weave,night);
}
`;function m9(n,{name:t,seed:e}){let i=new ke({roughness:1}),s=(o,a,c)=>{if(!o.includes(a))throw Error("Missing ground hook "+a);return o.replace(a,a+`
`+c)},r={landTurn:{value:Ms(t)},soilPlace:{value:new I(e%173,0,e%311)}};return i.userData.paintwork={key:"ground",apply(o){Object.assign(o.uniforms,n,r),o.vertexShader=A9+s(o.vertexShader,"#include <begin_vertex>","firelight=warmth;groundPoint=position;upward=normal.y;"),o.fragmentShader=s(s(o.fragmentShader,"#include <color_fragment>","if(length(groundPoint.xz)>handover)discard;diffuseColor.rgb=groundColor();"),"#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(7.,2.9,.7)*fireWarmth;").replace("void main() {",p9+"void main() {")}},i}function g9({array:n},t,e){let i=(r,o)=>r>0?r:o<0?o:0,s=t.length-1;return n.filter((r,o)=>{let a=Math.floor(o/6),c=a%s,l=Math.floor(a/s);return Math.hypot(i(t[c],t[c+1]),i(t[l],t[l+1]))<e})}async function H1(n,{site:t,height:e,fires:i},s){let r=k1(On?"small":"full",t),o=r.length-1,a=new He(1,1,o,o),c=a.attributes.position,l=new Float32Array(c.count);await as(r.keys(),h=>{let u=r[h];for(let d=0;d<=o;d++){let m=r[d],g=h*(o+1)+d;c.setXYZ(g,m,e(m,u),u);for(let p of i){let A=Math.hypot(p.x-m,p.z-u)/(d9*p.size);A<1&&(l[g]+=(1-A)**2)}}}),a.setAttribute("warmth",new Gt(l,1)),a.computeVertexNormals(),a.deleteAttribute("uv"),a.setIndex(new Gt(g9(a.index,r,Va(t.name)),1));let f=Yt(n,a,m9(s,t));f.name="ground",f.castShadow=!1,f.renderOrder=-1}var pd={};Ee(pd,{distantTree:()=>E9,oak:()=>y9,olive:()=>b9,palm:()=>C9,reed:()=>P9,shrub:()=>_9,tuft:()=>S9,willow:()=>M9});var Ia=4,Ef=3,Cf={broad:0,fine:1,frond:2},v9=null,G1=()=>v9??=x9();function x9(){let t=document.createElement("canvas");t.width=128*Ia,t.height=128;let e=t.getContext("2d"),i=Jt(369),s=(a,c,l,f)=>{let h=["#8f9d74","#b9c08d","#d8d8a4","#f2ecc0","#a4b07d"];for(let u=0;u<c;u++){let d=i()*Ot,m=i()**.6*54;e.fillStyle=h[Math.min(4,Math.floor(i()*5))],e.beginPath(),e.ellipse(a*128+64+m*Math.cos(d),64+m*Math.sin(d),l*(.6+i()*.8),f*(.6+i()*.8),d+(i()-.5)*2,0,Ot),e.fill()}};s(Cf.broad,210,8,3.6),s(Cf.fine,330,8,1.5);let r=Cf.frond*128;e.lineCap="round";for(let[a,c]of[["#a7b477",0],["#e5e0a8",2]]){e.strokeStyle=a,e.lineWidth=3.4;for(let l=0;l<19;l++){let f=r+5+l*6+c,h=48*Math.sin(.35+l/19*2.6);for(let u of[-1,1])e.beginPath(),e.moveTo(f,64),e.lineTo(Math.min(r+125,f+17),64+u*h),e.stroke()}}e.fillStyle="#fff",e.fillRect(Ef*128+2,0,126,128);let o=new mn(t);return o.colorSpace=je,o.anisotropy=4,o}function Js(){let n={position:[],normal:[],uv:[],color:[]};function t(c,l,f,h,u){n.position.push(...c.toArray()),n.normal.push(...l.toArray()),n.uv.push(f,h),n.color.push(...u)}function e(c,l,f,h){let d=[[0,0],[1,0],[1,1],[0,1]].map(([m,g])=>[(f+.012+m*.976)/Ia,g]);for(let m of[0,1,2,0,2,3,2,1,0,3,2,0])t(c[m],l[m],...d[m],h)}function i(c,l,f,h,u,d=5){let m=l.clone().sub(c).normalize(),g=Xt(m.y,-m.x,.1).normalize(),p=g.clone().cross(m),A=(v,w,C)=>{let M=C*Ot/d,B=g.clone().multiplyScalar(Math.cos(M)).addScaledVector(p,Math.sin(M));return[v.clone().addScaledVector(B,w),B]},x=(Ef+.5)/Ia;for(let v=0;v<d;v++){let w=[A(c,f,v),A(c,f,v+1)],C=[A(l,h,v),A(l,h,v+1)];for(let[M,B]of[w[0],C[0],w[1],w[1],C[0],C[1]])t(M,B,x,.5,u)}}function s(c,l,f,h,u,d,m){let g=Xt(0,1,0).cross(l);g.lengthSq()<.01&&g.set(1,0,0),g.normalize().applyAxisAngle(l,u);let p=l.clone().cross(g),A=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,v])=>c.clone().addScaledVector(g,x*h/2).addScaledVector(p,v*h/2));e(A,[f,f,f,f],d,m)}function r(c,l,f,h,u,d){let m=new Pi(1),{position:g}=m.attributes;for(let p=0;p<g.count;p++){let A=Xt().fromBufferAttribute(g,p),x=l.clone().addScaledVector(A.clone().multiply(Xt(1,.8,1)),f*.6);t(x,A,(Ef+.5)/Ia,.5,[.38,.42,.33])}for(let p=0;p<h;p++){let A=1-1.65*(p+.5)/h,x=p*2.4+c(),v=Math.sqrt(1-A*A),w=Xt(v*Math.sin(x),A,v*Math.cos(x)),C=l.clone().addScaledVector(w.clone().multiply(Xt(1,.82,1)),f*.8),M=C.clone().sub(u).normalize().lerp(w,.45).add(Xt(0,.18,0)).normalize(),B=w.clone().add(Xt(c()-.5,c()*.6,c()-.5)).normalize(),D=.74+.2*A+.14*c();s(C,B,M,f*(1.02+.4*c()),c()*Ot,d,[D,D,D*.92])}}function o(c,l,f,h,u){let d=(Ef+.5)/Ia,m=[u*.6,u*.6,u*.55],g=[u,u,u*.9];for(let[p,A]of[[c,m],[l,m],[f,g],[l,m],[c,m],[f,g]])t(p,h,d,.5,A)}function a(){let c=new ie;for(let[l,f]of Object.entries(n))c.setAttribute(l,new Zt(f,l==="uv"?2:3));return c}return{quad:e,stem:i,lump:r,blade:o,finish:a,leafCells:Cf}}var dd=[.42,.3,.24],V1=[.62,.52,.42],w9=[.95,.42,.75];function Ad({seed:n,trunk:t,width:e,lumps:i,cards:s,leaves:r,shade:o}){let a=Js(),c=Jt(n),l=i.reduce((h,[u,d,m])=>h.add(Xt(u,d,m)),Xt()).divideScalar(i.length),f=Xt(.08,t,0);a.stem(Xt(0,-.4,0),f,e,e*.7,o);for(let[h,u,d,m]of i){let g=Xt(h,u,d);a.stem(f,f.clone().lerp(g,.8),e*.5,e*.2,o,4),a.lump(c,g,m,s,l.clone().setY(l.y-.8),a.leafCells[r])}return a.finish()}var y9=()=>Ad({seed:31,trunk:1.7,width:.3,cards:9,leaves:"broad",shade:dd,lumps:[[.1,4.2,0,1.75],[1.7,3.3,.5,1.4],[-1.5,3.4,.8,1.45],[.2,3.1,-1.7,1.35]]}),b9=()=>Ad({seed:77,trunk:1,width:.24,cards:9,leaves:"fine",shade:V1,lumps:[[.3,2.7,.1,1.2],[-.9,2.2,.5,1],[.5,2,-.9,.95]]}),M9=()=>Ad({seed:58,trunk:1.5,width:.2,cards:9,leaves:"fine",shade:dd,lumps:[[.2,5.2,0,1.15],[-.4,3.9,.4,1.4],[.7,2.9,-.5,1.25]]});function _9(){let n=Js();return n.lump(Jt(12),Xt(0,.42,0),.72,8,Xt(0,.1,0),n.leafCells.broad),n.finish()}function E9(){let n=Js(),t=Jt(19);return n.stem(Xt(0,-.6,0),Xt(0,1.6,0),.25,.2,dd,4),n.lump(t,Xt(0,2.1,0),1.9,6,Xt(0,1.1,0),n.leafCells.broad),n.finish()}function C9(){let n=Js(),t=Jt(41),e=[Xt(0,-.3,0),Xt(.1,1.6,0),Xt(.32,3.3,.04),Xt(.62,4.9,.1)];for(let s=0;s<3;s++)n.stem(e[s],e[s+1],.19-s*.02,.17-s*.02,V1);let i=e[3];for(let s=0;s<19;s++){let r=s*2.4,o=.8-.075*s,a=1.05+.25*t(),c=Xt(Math.sin(r),0,Math.cos(r)),l=Xt(c.z,0,-c.x).multiplyScalar(.27),f=i.clone().addScaledVector(c,a).setY(i.y+o*.8),h=f.clone().addScaledVector(c,a*.8).setY(f.y-.9+o*.35),u=c.clone().multiplyScalar(.35).setY(.9),d=.7+.3*t(),m=(g,p)=>g.clone().addScaledVector(l,p);for(let[g,p]of[[i,f],[f,h]])n.quad([m(g,-1),m(p,-1),m(p,1),m(g,1)],[u,u,u,u],n.leafCells.frond,[d,d,d*.85])}return n.finish()}function B9(n,t,e,i,s){let r=Js(),o=Jt(n*7);for(let a=0;a<n;a++){let c=o()*Ot,l=Xt(Math.sin(c),0,Math.cos(c)).multiplyScalar(t*o()),f=l.clone().multiplyScalar(1.9).setY(e*(.6+.4*o())),h=.75+.3*o();r.stem(l,f,i,i*.12,[h,h,h*.9],3),a%s===0&&r.stem(l.clone().lerp(f,.84),f,i,i*.9,w9,4)}return r.finish()}var P9=()=>B9(6,.34,1.7,.035,3);function S9(){let n=Js(),t=Jt(23),e=Xt(0,1,0);for(let i=0;i<4;i++){let s=i*1.7+t(),r=Xt(Math.sin(s),0,Math.cos(s)),o=Xt(r.z,0,-r.x).multiplyScalar(.05),a=r.clone().multiplyScalar(.07),c=r.clone().multiplyScalar(.2+.12*t()).setY(.3+.24*t());n.blade(a.clone().sub(o),a.clone().add(o),c,e,.8+.25*t())}return n.finish()}var Ks={deep:"vec3(.067,.37,.407)",bright:"vec3(.223,.741,.734)",shore:"vec3(.047,.23,.26)",sunlit:"vec3(1.,.693,.42)",glint:"vec3(.44,.45,.37)",night:"vec3(.24,.33,.54)"},X1={stalks:["#928331","#526331"],head:"#8d4530"};var T9={willow:["#8fa04a","#7d9346","#a3ab58"],palm:["#93a34c","#a5a850"],oak:["#6f7d38","#7f8a3e","#5f7035"],olive:["#98a072","#8b9a68","#a6a672"],shrub:["#7d8439","#96913f","#66743a","#aa9a4a"],reed:X1.stalks,tuft:["#b9a648","#8f9440","#cbb45a","#7f8d3c"],distantTree:["#66713a","#74783c","#5a6838"]};function D9(n){let t=new ke({map:G1(),vertexColors:!0,alphaTest:.42,roughness:1});return t.userData.paintwork={key:"wind",apply(e){Object.assign(e.uniforms,n),e.vertexShader=`uniform float time;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 rooted=instanceMatrix[3].xyz;
 float gust=sin(time*1.15+rooted.x*.21+rooted.z*.17)+.4*sin(time*2.9+rooted.x*1.3+position.x);
 transformed.xz+=vec2(.021,.012)*gust*min(position.y*position.y,position.y*2.4);`)}},t}function W1(n,{site:t,height:e,land:i},s,r){let o=Jt(t.seed+73),a=D9(r);return Object.entries(T9).filter(([c])=>i[c].length).map(([c,l])=>()=>{let{crown:f,height:h}=pf[c],u=i[c].map(({x:d,z:m,size:g})=>(f&&s.shadow(d,m,f*g,h*g),{p:[d,e(d,m)-.03,m],s:[g*(.9+.2*o()),g,g*(.9+.2*o())],r:[0,o()*Ot,0],c:l[Math.floor(o()*l.length)]}));Zn(n,pd[c](),a,u,!1)})}var I9={limestone:["#d6bd9f","#c4a98f","#e3cfb2","#b39c88"],basalt:["#6f625f","#847670","#5b5156","#a08d7e"]},R9=["#cba27a","#e3c79c","#a98468"];function md(n){let t=new Pi(1,n),{position:e,uv:i}=t.attributes;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),c=.76+.5*$u(r*1.7+4.2,a*1.7+o*2.3+8.1);e.setXYZ(s,r*c,Math.min(o*c,.62),a*c),i.setXY(s,r*.4+.5,a*.4+o*.3+.5)}return t.computeVertexNormals(),t}function j1(n,{site:t,height:e,land:i},s,r){let o=Jt(t.seed+19),a=new ke({map:r.rough,roughness:1,side:xe});a.color.setScalar(1.7);let c=u=>u[Math.floor(o()*u.length)];function l(){let u=[],d=[];for(let m of i.rocks){let{x:g,z:p,size:A,angle:x}=m;s.shadow(g,p,A,A*.9,.6),(Rg(m)?d:u).push({p:[g,e(g,p)-A*.12,p],s:[A*1.45,A*(.7+.5*o()),A],r:[(o()-.5)*.3,x+(o()-.5)*.7,(o()-.5)*.3],c:c(I9[t.stone])})}Zn(n,md(1),a,u,!1),Zn(n,md(0),a,d,!1)}function f(){let u=i.pebbles.map(({x:d,z:m,size:g})=>({p:[d,e(d,m),m],s:[g*1.3,g*.8,g],r:[0,o()*Ot,0],c:c(R9)}));Zn(n,md(0),a,u,!1)}function h(){if(!i.bluff.length)return;let u=i.bluff.map(({x:m,z:g,angle:p,size:A})=>(s.shadow(m,g,A*1.4,A*1.6),{p:[m,e(m,g)-A*.5,g],s:[A,A,A],r:[0,p,0]})),d=new ke({map:r.bluff,side:xe,color:"#ffe2b8"});Zn(n,p1(r.cliff),d,u,!1)}return[l,f,h]}var Q9=`
varying vec2 place;varying float edge,depth;
uniform float time,night;uniform vec3 fogColor;uniform float fogDensity;
${Yl}
void main(){
 if(length(place)>handover)discard;
 float waves=sin(place.y*6.1+time*1.7+sin(place.x*2.3+time*.8)*1.4)+sin(place.y*3.7+sin(place.x*1.9-time*.6)*2.-time);
 float spread=length(fwidth(place));
 float close=1.-smoothstep(.012,.05,spread);
 float fine=sin(place.y*26.+time*2.+sin(place.x*8.+time))+sin(place.y*16.+sin(place.x*5.-time)*2.-time);
 waves=mix(waves,fine,close)*(1.-smoothstep(.08,.3,spread));
 vec3 water=mix(${Ks.deep},${Ks.bright},clamp(.62+.17*waves,0.,1.));
 water=mix(water,${Ks.sunlit},.42*smoothstep(1.15,1.5,waves)*(1.-night));
 water=mix(water,${Ks.shore},.64*smoothstep(.70,.97,edge+.03*waves));
 water+=${Ks.glint}*smoothstep(1.62,1.86,waves)*(1.-smoothstep(.6,.9,edge));
 water*=mix(vec3(1.),${Ks.night},night);
 float haze=1.-exp(-fogDensity*fogDensity*depth*depth);
 vec3 far=farHaze(water,depth);
 gl_FragColor=vec4(mix(mix(water,fogColor,haze),far,meltAt(length(place))),1.);
}`,z9=`
attribute float shore;varying vec2 place;varying float edge,depth;
void main(){
 place=position.xz;edge=shore;
 vec4 view=modelViewMatrix*vec4(position,1.);
 depth=-view.z;gl_Position=projectionMatrix*view;
}`,Y1=1.35;function L9({samples:n},t){let e=[],i=[],s=[];n.forEach(([o,a],c)=>{let[l,f]=n[Math.max(0,c-1)],[h,u]=n[Math.min(n.length-1,c+1)],d=Math.hypot(h-l,u-f),m=gn.halfWidth*Y1+.35;for(let p of[-1,0,1])e.push(o-p*m*(u-f)/d,gn.level,a+p*m*(h-l)/d),i.push(Y1*Math.abs(p));if(!c||Math.hypot(o,a)>t)return;let g=3*c;for(let p of[0,1])s.push(g-3+p,g+p,g-2+p,g-2+p,g+p,g+1+p)});let r=new ie;return r.setAttribute("position",new Zt(e,3)),r.setAttribute("shore",new Zt(i,1)),r.setIndex(s)}function q1(n,{site:t,course:e},i){let s=new Me({uniforms:{...Fl.clone(Ct.fog),...Aa,...i},fog:!0,side:xe,vertexShader:z9,fragmentShader:Q9}),r=Yt(n,L9(e,Va(t.name)+gn.halfWidth),s);r.name="river",r.castShadow=!1}var gd={};Ee(gd,{build:()=>U9});function U9(n){let t=Ht(),e=Jt(313);for(let[i,s,r]of[[-.1,-.18,.22],[.1,.14,-.35]]){let o=(a,c,l)=>[i+a*Math.cos(r)-l*Math.sin(r),c,s+l*Math.cos(r)+a*Math.sin(r)];for(let a=0;a<42;a++){let c=Ot*e(),l=.103+.088*Math.sin(c),f=.123*Math.cos(c),h=o(.31+e()*.075,l,f),u=o(0,.102+(l-.103)*.57,f*.49);Lt(t,o(-.4,l,f),u,.011,Z("#d49736"),.009,4),Lt(t,u,h,.009,Z("#dfa83b"),.009,4),Lt(t,h,o(.49,l,f),.024,Z("#f4bd52"),.009,5)}Lt(t,o(-.043,.102,0),o(.024,.102,0),.082,Z("#9c5922"),.079)}ee(n,t)}var vd={};Ee(vd,{build:()=>k9});function k9(n){let t=Ht(),e=(i,s,r)=>{let o=.014+.088*i**2-r;return[i*.54-.27,.018+.085*i+o*Math.cos(s*Ot),.23*i**2+o*Math.sin(s*Ot)]};Ae(t,24,16,(i,s)=>e(i,s,0),Z("#d3ae71")),Ae(t,24,16,(i,s)=>e(i,s,.009),Z("#633b29")),Ae(t,1,16,(i,s)=>e(1,s,.009*i),Z("#ffdda1"));for(let i of[.09,.19,.81,.91])Ae(t,2,16,(s,r)=>e(i+.04*s,r,-.003),Z("#74422c"));ee(n,t)}var xd={};Ee(xd,{build:()=>O9});function F9(n,t,e,i){let s=.63+.31*t(),r=.19*t()-.065,o=[e+r,s,i+.17*t()-.09],c=Z(ti(t,["#d89326","#e5b446","#b88026"]));Lt(n,[e,-.01,i],o,.009,c,.005,3),Lt(n,[e+r*.4,s*.4,i],[e-.13,s*.8,i],.017,c,0,3);let l=Z(ti(t,["#ffc94e","#e9a332","#ffe17c"])),f=[o[0]+r*.48,s+.12,o[2]];Lt(n,o,f,.024,l,.015,5),Lt(n,f,[f[0]+r*.28,s+.21,o[2]],.012,l,0,3)}function O9(n,{ground:t=()=>0}={}){let e=Jt(41),i=[];for(let r=0;r<5;r++){let o=Ht();for(let l=0;l<7;l++)F9(o,e,.29*(e()-.5),.29*(e()-.5));let a=new ze(pi(o),Ai(),65),c=[];for(;c.length<65;){let l=e()*7.5-4.55,f=e()*4.05-1.93;Math.min(2.88-l+.21*Math.sin(4*f),f+1.81+.23*Math.cos(l*3))<e()*.51||Math.hypot(l*.19,f*.31)>1.05||c.push([l,t(l,f),f])}a.frustumCulled=!1,n.add(a),i.push({stems:a,bases:c})}let s=new oe;return(r,{clock:o=0})=>{i.forEach(({stems:a,bases:c},l)=>{let f=.085*Math.sin(2.4*o+l*.46);c.forEach(([h,u,d],m)=>{s.makeShear(0,0,f+.05*Math.sin(m+o*3),0,0,0),a.setMatrixAt(m,s.setPosition(h,u,d))}),a.instanceMatrix.needsUpdate=!0})}}var wd={};Ee(wd,{build:()=>N9});function Zs(n,t,e,i=[[0,0]]){let s=new Ho(1,16),r=new Float32Array(s.attributes.position.count*4).fill(1);for(let l=7;l<r.length;l+=4)r[l]=0;s.setAttribute("color",new Zt(r,4)),s.rotateX(-Math.PI/2).scale(t/2,1,e/2);let o=new sn({color:"#291520",transparent:!0,vertexColors:!0,opacity:.6,depthWrite:!1}),a=new ze(s,o,i.length),c=new oe;i.forEach(([l,f],h)=>a.setMatrixAt(h,c.makeTranslation(l,.009,f))),a.userData.shadow=!0,n.add(a)}function Ra(n,t,[e,i,s],r){let o=["#939136","#77772c","#9d9a41","#65752c","#bdac55"];for(let a=0;a<12;a++){let c=t()*Ot,l=r*(.18+.6*t()),f=r*(.56+.58*t()),h=Math.cos(c),u=Math.sin(c);Ae(n,1,6,(d,m)=>{let g=l*(.08+m*m),p=(d-.5)*.074*r*(1-m**2);return[e+g*h-p*u,i+f*(1.42*m-.52*m**3),s+g*u+p*h]},Z(ti(t,o)))}}function N9(n){let t=Z("#a75426");Ut(n,[0,.039,0],[.132,.043,.113],t,14),Ut(n,[0,.071,0],[.096,.016,.085],Z("#45232a"),14);let e=Ae(n,10,7,(s,r)=>{let o=.036*Math.sin(Math.PI*r**.63);return[o*Math.cos(s*Ot)+.022*r**3,.146*r,o*Math.sin(s*Ot)]},new sn({color:"#ff8b16",toneMapped:!1,side:xe}));e.position.y=.079;let i=Ut(n,[0,.112,.019],[.019,.042,.019],new sn({color:"#ffda56"}),8);return Zs(n,.44,.36),(s,{clock:r=0})=>{let o=r*9+n.position.x*5;e.scale.y=.86+.17*Math.sin(o)+.09*Math.cos(o*2.7),i.scale.y=e.scale.y*.043,e.rotation.z=.2*Math.sin(o*1.4)}}var yd={};Ee(yd,{build:()=>H9});function H9(n){let t=Ht(),e=Z("#ffe2af"),i=Z("#c37c55"),s=Z("#492834");Ut(t,[0,0,0],[.238,.091,.1],e,24);for(let[o,a]of[[-.079,.32],[.013,-.48],[.072,.45]])Ut(t,[o,0,0],[.057,.102,.103],e,18).rotation.z=a;Ut(t,[.176,.019,0],[.089,.087,.087],e,20),Ut(t,[.174,.048,.03],[.071,.073,.071],i,24);for(let o of[-1,1])Ut(t,[.174+o*.024,.104,.07],[.011,.0025,.003],s,10),Ut(t,[.174+o*.066,.044,.041],[.01,.015,.012],i,10);Ut(t,[.174,.096,.085],[.009,.007,.008],i,10),Ut(t,[.174,.082,.093],[.009,.003,.003],Z("#8e423a"),10);let r=ee(n,t,"figure");return r.position.y=.22,r.rotation.z=.49,(o,a,c,l)=>{if(!l)return;let[f,h,,u,d]=l.grips;r.position.set((f+u)/2-.052,(h+d)/2+.018,.243)}}var bd={};Ee(bd,{build:()=>G9});function vn(n,t,e,i,s){let r=new Vo(1),o=r.attributes.position,a=l=>Math.sign(l)*Math.pow(Math.abs(l),.53);for(let l=0;l<o.count;l++){let f=new I().fromBufferAttribute(o,l),h=.51+.046*Math.sin(f.x*17+f.z*13+f.y*5+s);o.setXYZ(l,a(f.x)*h,a(f.y)*.514,a(f.z)*h)}r.computeVertexNormals();let c=Yt(n,r,Z(i),t);return c.scale.set(...e),c}function G9(n){let t=Ht(),e=Jt(3864),i=["#805a45","#987457","#b29977","#99765d"];for(let a=0;a<3;a++)for(let c=0;c<10;c++){let l=Ot*(c+.5*a)/10,f=[.591*Math.sin(l),.143+a*.26,.496*Math.cos(l)],h=vn(t,f,[.44,.29,.455],ti(e,i),e()*18);h.rotation.y=l+e()*.16}vn(t,[0,.784,0],[1.37,.21,1.23],"#92735d",573),ee(n,t).receiveShadow=!1,Zs(n,2.85,2.58);let s=[],r=[];for(let a=0;a<5;a++){let c=Ht();for(let f=0;f<17;f++){let h=Ot*e(),u=.71+e()**2*1.06,d=u*Math.cos(h),m=u*Math.sin(h);s.push([d,m]),Ra(c,e,[d,-.05,m],.17+.39*e())}let l=ee(n,c);l.matrixAutoUpdate=!1,r.push(l)}Zs(n,.39,.28,s);let o=Ht();for(let[a,c,l]of[[-.58,.23,.31],[.61,.44,.36],[-.29,.49,.54]])Ra(o,e,[a,c,l],.17);return ee(n,o),(a,{clock:c=0})=>{r.forEach((l,f)=>{let h=.14*Math.sin(c*2.5+.37*f)+.06*Math.sin(c*4.1+f);l.matrix.makeShear(0,0,h,0,h*.35,0),l.matrixWorldNeedsUpdate=!0})}}var Md={};Ee(Md,{build:()=>j9});var J1=Z("#75402b"),K1=Z("#ce8a42"),V9=Z("#af7848");function X9(n){let t=Z("#a68a69");Ut(n,[-.048,-.431,.008],[.077,.058,.078],t,12),Ut(n,[.078,-.445,.024],[.052,.041,.054],Z("#736456"),10),Ut(n,[.057,-.451,-.067],[.042,.037,.038],t,10)}function W9(n){let t=Z("#ffdb64");for(let e=0;e<94;e++){let i=e*2.399963,s=.012*Math.sqrt(e+.5),r=-.405-3.9*s**2+.005*Math.sin(e);Yt(n,new nn(.0145,.0025,5,14),t,[Math.cos(i)*s,r,Math.sin(i)*s]).rotation.set(1.57+.51*Math.sin(3*i),.36*Math.cos(i),i)}Ut(n,[0,-.465,0],[.114,.047,.114],Z("#bf8532"),12)}function Z1(n,t){let e=Ht(),i=[[0,-.504],[.094,-.504],[.151,-.481],[.181,-.445],[.174,-.443],[.147,-.474],[.091,-.493],[0,-.493]];Yt(e,new Si(i.map(([s,r])=>new ht(s,r)),28),Z("#875b40")),Yt(e,new nn(.178,.007,6,28),Z("#e1b178"),[0,-.444,0]).rotation.x=Math.PI/2,t(e);for(let s of[0,2.0944,4.1888])Lt(e,[0,0,0],[.173*Math.sin(s),-.45,.173*Math.cos(s)],.0045,V9,.0045,5);return ee(n,e)}function j9(n){let t=Ht();ge(t,[0,.036,0],[.39,.072,.28],"#794b36"),Lt(t,[0,0,-.06],[0,1.015,-.06],.047,J1,.034),Lt(t,[0,.91,-.09],[0,.91,.087],.028,K1),ee(n,t);let e=Xe(n,[0,.91,.035]),i=Ht();Lt(i,[-.51,0,0],[.51,0,0],.023,J1),Lt(i,[0,0,0],[0,.186,0],.018,K1,.003),ee(e,i);let s=Z1(e,W9),r=Z1(e,X9);function o({time:a=0}){let c=.265*Math.cos(a*5.2)*Math.exp(-1.22*a);e.rotation.z=c,s.position.x=-.5,r.position.x=.5,s.rotation.z=r.rotation.z=-c}return o({}),o}var Ed={};Ee(Ed,{build:()=>q9});var _d={};Ee(_d,{build:()=>Y9,loaf:()=>$s});function $s(n,t,e,i){let s=Jt(i),[r,o,a]=t,c=Ut(n,t,[.14,.029,.133],Z("#e9a14a"),14);c.rotation.z=e;for(let l=0;l<13;l++){let f=Math.sqrt(s())*.113,h=6.28*s(),u=f*Math.cos(h),d=.027*Math.sqrt(1-(f/.134)**2),m=[r+u*Math.cos(e)-d*Math.sin(e),o+d*Math.cos(e)+u*Math.sin(e),a+f*Math.sin(h)],g=Ut(n,m,[.009+.012*s(),.005,.012],Z(l%3?"#ba632c":"#f8c772"),5);g.rotation.z=e}}function Y9(n){let t=Ht();$s(t,[0,.029,0],0,312),ee(n,t)}function q9(n){let t=Ht(),e=Z("#c68440"),i=Z("#e5b465");Lt(t,[0,0,0],[0,.24,0],.19,Z("#91522e"),.269,20);for(let s=0;s<=10;s++){let r=new nn(.19+.008*s,s===10?.018:.011,5,24);Yt(t,r,s%3?e:i,[0,.012+s*.023,0]).rotation.x=Math.PI/2}for(let s=0;s<24;s++){let r=Ot*s/24,o=(a,c)=>[a*Math.sin(r),c,a*Math.cos(r)];Lt(t,o(.194,.015),o(.274,.233),.007,i,.008,4)}for(let s of[-1,1])fs(t,[[s*.24,.21,-.1],[s*.307,.32,0],[s*.24,.21,.1]],.015,i,9);$s(t,[-.111,.262,.04],-.13,506),$s(t,[.11,.295,-.042],-.37,837),$s(t,[-.057,.326,-.075],.21,293),$s(t,[.026,.356,.077],-.15,479),ee(n,t)}var Pd={};Ee(Pd,{build:()=>i_});var $1=44,J9=`
varying vec2 point;varying float seed;uniform float time,left;
void main(){
 seed=float(gl_InstanceID)*.61;
 vec4 origin=instanceMatrix*vec4(0.,0.,0.,1.);
 float size=length(instanceMatrix[1].xyz);
 origin.x+=.5*sin(time*.21+seed*3.)+.9*(1.-left);
 origin.y*=.35+.65*left;
 origin.y+=.12*sin(time*.33+seed*5.);
 vec4 center=modelViewMatrix*origin;
 center.xy+=position.xy*size*vec2(1.5,.55+.45*left)*(1.35-.35*left);
 point=position.xy*2.;
 gl_Position=projectionMatrix*center;
}`,K9=`
varying vec2 point;varying float seed;uniform float time,left;
${no}
void main(){
 float curl=groundNoise(point*1.4+vec2(seed*37.-time*.05,seed*11.))-.5;
 float body=1.-length(point)+curl*.9;
 float alpha=smoothstep(.1,.95,body)*(1.-smoothstep(.55,.98,length(point)));
 vec3 paint=mix(vec3(.80,.62,.47),vec3(.98,.87,.70),smoothstep(.3,.8,body+.4*point.y));
 gl_FragColor=vec4(paint,alpha*.36*left);
}`;function tv(n,{middle:t,reach:e,height:i,depth:s}){let r=Jt(732),o=new oe,a={time:{value:0},left:{value:1}},c=new Me({uniforms:a,vertexShader:J9,fragmentShader:K9,transparent:!0,depthWrite:!1}),l=new ze(new He,c,$1);for(let f=0;f<$1;f++){let h=2.2+2.4*r(),u=.5*h+i*r()**2;o.makeScale(h,h,h).setPosition(t[0]+e*(2*r()-1),u,t[1]+s*(2*r()-1)),l.setMatrixAt(f,o)}return l.frustumCulled=!1,n.add(l),(f,h)=>{l.visible=f>0,a.left.value=f,a.time.value=h}}var Bd={};Ee(Bd,{build:()=>n_,structure:()=>Bf});var iv=new I(0,1,0),ro="#c18b60",ev="#35232c",nv={whole:8.96,broken:5.96},Cd=["#9b7156","#ae8467","#82604f","#cb9673"];function Z9(n,t,e,i){let s=e?8:9,r=6.66/s;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;if(t===0&&Math.abs(a)<.94)continue;let c=[a,e*.47+.235,3.13],l=vn(n,c,[r*1.05,.47,.65],ti(i,Cd),i()*9);l.rotation.y=t+.11*(i()-.5),l.position.applyAxisAngle(iv,t)}}function $9(n,t,e,i,s){let r=new ai(t.map(([a,c])=>new ht(a,c))),o=new Bi(r,{depth:i,bevelEnabled:!1});Yt(n,o,Z(s),[0,0,e])}function t_(n,t){let e=t?nv.broken:nv.whole;$9(n,[[-3.34,0],...t?[[-3.34,5.96],[-2.64,5.96],[-2.69,5.2],[-2.17,5.21],[-2.24,4.7],[-1.89,4.8],[-1.68,3.09],[-1.23,3.2],[-1.31,2.82],[.41,2.28],[.65,2.54],[1.32,1.56],[1.62,1.68],[1.99,1.21],[2.41,2.64],[2.81,2.51],[2.95,3.9],[3.34,4.2]]:[[-3.34,e],[3.34,e]],[3.34,0],[.7,0],[.7,2],[-.7,2],[-.7,0]],2.65,.69,ro),ge(n,[0,1.02,2.63],[1.45,2.04,.07],ev),ge(n,[0,2.12,3.35],[1.98,.24,.21],"#684331"),ge(n,[0,.16,3.12],[1.4,.34,1.05],Cd[2]),ge(n,[0,e/2,-2.98],[6.68,e,.72],ro),ge(n,[-2.99,e/2,0],[.7,e,5.3],ro),ge(n,[2.99,e/2,-1.35],[.7,e,2.72],ro);let s=t?4.2:e;if(ge(n,[2.99,s/2,1.33],[.7,s,2.66],ro),ge(n,[0,e-.06,t?-1.7:0],[7,.2,t?3.6:7],"#d4a579"),t){ge(n,[0,2.86,-2.61],[5.4,5.72,.045],"#734a3e");return}for(let[r,o]of[[-1.65,4.48],[1.65,4.48],[0,7.05]])ge(n,[r,o,3.347],[.43,.69,.035],ev),ge(n,[r,o+.39,3.35],[.71,.11,.105],"#7a4434");for(let r=0;r<8;r++)Lt(n,[-2.8+r*.8,8.5,3.2],[-2.8+r*.8,8.5,3.62],.09,Z("#6d4231"),.09,6);e_(n,e)}function e_(n,t){let e=[[0,.29,7,.5,ro],...[-3.14,-1.05,1.05,3.14].map(i=>[i,.76,.72,.46,"#cf9b70"])];for(let i of[0,1,2,3])for(let[s,r,o,a,c]of e){let l=ge(n,[s,t+r,3.3],[o,a,.4],c);l.rotation.y=i*Math.PI/2,l.position.applyAxisAngle(iv,l.rotation.y)}}function Bf(n,t){t_(n,t);let e=Jt(761);for(let i of[0,Math.PI/2,Math.PI,-Math.PI/2])for(let s of[0,1])Z9(n,i,s,e);if(t)for(let i=0;i<37;i++){let s=e()*8-3.2,r=3.45+e()**2*3.17,o=.23+e()*.62,a=vn(n,[s,o*.3,r],[o,o*.61,o*.75],ti(e,Cd),i);a.rotation.y=e()*6}}function n_(n){let t=Ht();Bf(t,!1),ee(n,t)}function i_(n){let t=Ht();Bf(t,!0),ee(n,t);let e=tv(n,{middle:[.4,3.6],reach:4.6,height:3,depth:2.6});function i({fallen:s=0},r){e(1-tn(s),r?.clock??0)}return i({}),i}var Sd={};Ee(Sd,{build:()=>s_});function s_(n){let t=Ht();for(let e of[0,1]){let i=Z(e?"#f1b85b":"#cb863b");for(let r=0;r<41;r++){let o=(r-20)*.071,a=[.217*Math.sin(o),.011,.22*Math.cos(o)+e*.154-.235],c=Yt(t,new nn(.009,.0023,5,10),i,a);c.rotation.set(r%2?.26:1.6,o,0,"YXZ"),c.scale.x=1.19,r%10===0&&r!==20&&Ut(t,[a[0],.011,a[2]+.021],[.012,.01,.019],i,7)}let s=af(t,[0,.009,.019+e*.154],.034);s.rotation.x=-Math.PI/2,s.rotation.z+=Math.PI}ee(n,t)}var Td={};Ee(Td,{build:()=>r_});var Pf=({weight:n,time:t=0})=>tn(n??X(t,.6,4.7));function ki(n,t,e){let i=Math.max(Math.abs(n)/.79,Math.abs(t)/.51),s=.017*Math.cos(n*28+t*2)+.009*Math.sin(t*30+n*4),r=X(i,.24,.92);return .005+(1-r)*.084*(1-e)+r*(.03+s)}function r_(n){let t=Ht(),e=[-1,-.95,-.921,-.872,-.852,.852,.872,.921,.95,1],i=["#763735","#dda668","#8f4439","#f4be77","#9f4935"];for(let f=0;f<e.length-1;f++){let h=e[f],u=e[f+1];Ae(t,f===4?40:2,26,(d,m)=>{let g=1.02*(m-.5),p=(h+(u-h)*d)*.79+.013*Math.sin(g*15),A=g+.018*Math.sin(p*17);return[p,ki(p,A,0),A]},Z(i[Math.min(f,8-f)]))}let r=cf(n,t).geometry,o=r.attributes.position,a=new Float32Array(o.count),c=new Float32Array(o.count);for(let f=0;f<o.count;f++)c[f]=o.getY(f),a[f]=c[f]-ki(o.getX(f),o.getZ(f),1);let l=0;return f=>{let h=Pf(f);if(h!==l){l=h;for(let u=0;u<o.count;u++)o.setY(u,c[u]-a[u]*h);o.needsUpdate=!0,r.computeVertexNormals(),r.computeBoundingSphere()}}}var Id={};Ee(Id,{build:()=>l_});var tr=Z("#f4b946"),o_=Z("#e9cc90"),Dd=Z("#295268"),sv=Z("#943039");function a_(n,t){function e(i,s,r=0){let o=Math.exp(-(((s-.63)*7)**2)),a=Math.sin(i*14)*(.017+.009*(1-s));return[i*(.306-.066*o-.038*s),.437+.833*s+.012*Math.cos(i*8)-.035*(1-i**2)*s,t*(.107+a+r-.021*o+(1-s)*.041)]}Ae(n,36,16,(i,s)=>e(2*i-1,s),o_);for(let i of[-.955,-.859,.84,.936])Ae(n,1,16,(s,r)=>e(i+s*.024,r,.004),tr);for(let[i,s,r]of[[.033,.058,Dd],[.103,.019,tr],[.13,.01,tr],[.91,.021,tr],[.958,.042,Dd]])Ae(n,36,1,(o,a)=>e(o*2-1,i+s*a,.006),r);for(let[i,s,r]of[[.576,.102,sv],[.588,.012,tr],[.652,.012,tr]])Ae(n,36,3,(o,a)=>e(o*2-1,i+a*s,r===sv?.011:.014),r)}function c_(n,t){let e=(i,s,r)=>[t*(.106+i*.116+.022*Math.cos(Math.PI*s)),1.21+(.327+r)*Math.sin(s*Math.PI),(.125+r)*Math.cos(s*Math.PI)];Ae(n,4,16,(i,s)=>e(i,s,0),Dd);for(let i of[.09,.77])Ae(n,1,16,(s,r)=>e(i+s*.13,r,.003),tr)}function l_(n){let t=Ht(),e=Z("#7c4229");ge(t,[0,.046,0],[.54,.092,.33],"#70412b"),Lt(t,[0,.072,0],[0,1.496,0],.045,e),Lt(t,[-.309,1.49,0],[.309,1.49,0],.046,e);for(let i of[-1,1])a_(t,i),c_(t,i),ge(t,[i*.224,.955,0],[.019,.085,.246],"#943039");ee(n,t)}var zd={};Ee(zd,{build:()=>d_,openings:()=>Sf});var f_=["#d29965","#bd7952","#dca870","#c78d60"],Rd="#663727",Qd="#311f2b";function Sf({size:n=1,seed:t=0}={}){let e=Math.abs(Math.trunc(t))%4,i=(5.4+e%2*.5)*n,s=(4.6+Math.floor(e/2)*.6)*n,r=[-.17,.21,.13,-.24][e]*i;return{width:i,depth:s,door:r,window:-Math.sign(r)*i*.26,clay:f_[e]}}function h_(n,{width:t,depth:e,door:i,window:s,clay:r}){let o=e/2;ge(n,[0,1.4,-.23],[t,2.8,e-.46],r);let a=(c,l,f,h)=>ge(n,[(c+l)/2,f+h/2,o-.23],[l-c,h,.46],r);a(-t/2,i-.48,0,1.6),a(i+.48,t/2,0,1.6),a(-t/2,t/2,1.6,.32),a(-t/2,s-.25,1.92,.42),a(s+.25,t/2,1.92,.42),a(-t/2,t/2,2.34,.46),ge(n,[i,.8,o-.44],[1,1.6,.05],Qd),ge(n,[s,2.13,o-.28],[.52,.43,.04],Qd),ge(n,[i,1.68,o],[1.38,.16,.14],Rd).rotation.z=.012,ge(n,[s,2.39,o],[.76,.1,.09],Rd),ge(n,[i,.045,o+.04],[1.16,.09,.52],"#b48a68")}function u_(n,{width:t,depth:e,door:i,window:s},r){for(let o=0;o<38;o++){let a=Math.floor(r()*14),c=o%3===0,l=(r()-.5)*((c?e:t)-.6);if(!c&&(Math.abs(l-i)<.77||Math.abs(l-s)<.58))continue;let f=c?[t/2,a*.18+.15,l]:[l,a*.18+.15,e/2],h=ge(n,f,[.22+.31*r(),.14,.026],r()>.4?"#b77851":"#db9e68");h.rotation.y=c?Math.PI/2:0,h.rotation.z=r()*.09-.045}}function d_(n,t={}){let e=Ht(),i=Sf(t),{width:s,depth:r,door:o,window:a,clay:c}=i,l=Jt(t.seed??0);if(ge(e,[0,2.9,0],[s+.22,.2,r+.22],"#dfae78"),t.far){ge(e,[0,1.4,0],[s,2.8,r],c);for(let[f,h,u,d]of[[o,0,.96,1.6],[a,1.92,.5,.42]])Ae(e,1,1,(m,g)=>[f+(m-.5)*u,h+g*d,r/2+.02],Z(Qd))}else{h_(e,i),u_(e,i,l);for(let f=0;f<8;f++){let h=s*(f-3.5)/8;Lt(e,[h,2.75,-r/2-.19],[h,2.75,r/2+.2+.13*l()],.096,Z(Rd),.087,6)}ge(e,[0,2.65,r/2],[s,.07,.06],"#955634")}ee(n,e)}var Ld={};Ee(Ld,{build:()=>A_});function A_(n){let t=Ht();Lt(t,[0,0,0],[0,.019,0],7e-4,Z("#302134"),.0038,6),Lt(t,[0,.019,0],[0,.183,0],.0038,Z("#c88a45"),.0046,7);let e=ee(n,t),i=Xt(),s=Xt(0,.048,0);return(r,o,a,c)=>{c&&(e.rotation.set(-.49,0,-.38),e.position.fromArray(c.grips).sub(i.copy(s).applyQuaternion(e.quaternion)))}}var Ud={};Ee(Ud,{build:()=>p_});function p_(n){let t=Ht();for(let e=0;e<4;e++){let i=Z(["#54234b","#722b60","#8d396d","#80295e"][e]),s=e%2*.017,r=(o,a)=>{let c=o*.53-.265+s,l=a*.385-.19+.008*Math.cos(21*c+e)-s;return[c,.036*(e+1)+.006*Math.sin(52*c+a),l]};Ae(t,28,6,r,i);for(let o of[0,1])Ae(t,28,4,(a,c)=>{let l=r(a,o);return l[1]-=.036*c,l[2]+=(o-.5)*.024*Math.sin(c*Math.PI)*Math.sin(a*Math.PI),l},i),Ae(t,4,6,(a,c)=>{let l=r(o,c);return l[1]-=.036*a,l[0]+=(o-.5)*.024*Math.sin(a*Math.PI)*Math.sin(c*Math.PI),l},i)}ee(n,t)}var kd={};Ee(kd,{build:()=>g_});function m_(n,t,e,[i,s]){let r=new Pe(t,e);r.castShadow=r.receiveShadow=!0,n.add(r);let o=new I(i,ki(i,s,1)+.003,s);return({elapsed:a=0},c,l,f)=>{r.position.fromArray(f.grips),r.position.y-=.051,r.position.z+=.016,n.worldToLocal(f.body.localToWorld(r.position));let h=tn(a/.46),u=r.position.y;r.position.lerp(o,h),r.position.y=u+(o.y-u)*h**2,r.rotation.set(h*Math.PI*2.5,.3*(1-h),h*3)}}var rv=.045;function g_(n,{landing:t}={}){let e=new nn(.0145,.0025,6,16),i=Z("#ffcd56");if(t)return m_(n,e,i,t);let s=new ze(e,i,56);s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,n.add(s);let r=new Ce,o=Array.from({length:s.count},(c,l)=>{let f=l*2.399963+.34*Math.sin(l*4.12),h=.028*Math.sqrt(l%19)*(1-.18*Math.floor(l/19)),u=Math.cos(f)*h,d=Math.sin(f)*h,m=ki(u,d,1),g=.005*Math.floor(l/19);return{across:u,depth:d,base:m+g,fromX:(l%2?1:-1)*(1.12+.28*Math.cos(l*4.7)),fromZ:-.32+.52*Math.sin(l*7.15),height:.95+.16*Math.cos(l*1.22),drop:ki(u,d,0)-m}});function a(c){let l=c.time??0,f=Pf(c);s.count=l<0?0:Math.min(o.length,Math.floor(l/rv)+1);for(let h=0;h<s.count;h++){let{across:u,depth:d,base:m,drop:g,fromX:p,fromZ:A,height:x}=o[h],v=tn((l-h*rv)/Math.sqrt(2*x/9.81)),w=1-v**2;r.position.set(u*v+p*(1-v),m+(1-f)*g+.003+w*x,d*v+A*(1-v)),r.rotation.set(Math.PI/2+w*4.9+.27*Math.sin(h)*(1-w),0,h+v*5),r.updateMatrix(),s.setMatrixAt(h,r.matrix)}s.instanceMatrix.needsUpdate=!0}return a({}),a}var Fd={};Ee(Fd,{build:()=>x_});var ms={radius:.21,height:.115,rings:360},Tf=n=>ms.height*(1-n**2)**1.4;function v_(n){let t=Array.from({length:9},(i,s)=>{let r=1-s/8;return new ht(r*ms.radius*.94,Tf(r)*.9)}),e=new Pe(new Si(t,24),Z("#a8702c"));e.receiveShadow=!0,n.add(e)}function x_(n){let t=new Re;t.position.y=ki(0,0,1),n.add(t),v_(t);let e=new ze(new nn(.0145,.0025,4,12),Z("#ffcd56"),ms.rings);e.castShadow=e.receiveShadow=!0;let i=Jt(1700),s=new Ce;s.rotation.order="YXZ";for(let r=0;r<ms.rings;r++){let o=Math.sqrt((r+.5)/ms.rings)*1.08,a=r*2.399963+i()*.5,c=Math.min(1,o),l=.003+i()*.007;s.position.set(Math.sin(a)*o*ms.radius,Tf(c)+l,Math.cos(a)*o*ms.radius);let f=Math.atan((Tf(Math.max(0,c-.05))-Tf(c))/(.05*ms.radius)),h=o<1?(i()-.5)*1.1:0;s.rotation.set(Math.PI/2+f+h,a,i()*Ot,"YXZ"),s.updateMatrix(),e.setMatrixAt(r,s.matrix)}t.add(e)}var Od={};Ee(Od,{build:()=>w_});function w_(n){let t=Ht(),e=Ht(),i=Z("#ead1a2"),s=Z("#714536"),r=Z("#452939");Ut(t,[0,.565,-.04],[.252,.272,.462],i,14);for(let u of[-1,1]){for(let m of[-1,1]){let g=m*.261-.022,p=u*.129;Ut(t,[p,.445,g],[.104,.173,.131],i),Lt(t,[p,.042,g],[p,.421,g],.027,s,.046),Ut(t,[p,.039,g+.018],[.044,.039,.065],r,7)}let d=Ut(e,[u*.143,.758,.433],[.107,.033,.052],s,9);d.rotation.z=-u*.43,Ut(e,[u*.094,.731,.513],[.016,.013,.017],r,7)}Lt(e,[0,.53,.26],[0,.732,.406],.171,i,.122),Ut(e,[0,.694,.49],[.101,.16,.11],s).rotation.x=-.51,Ut(e,[0,.592,.58],[.067,.045,.073],r,9),Ut(e,[0,.794,.431],[.125,.077,.124],i),Ut(t,[0,.476,-.47],[.057,.128,.067],i,8);let o=pi(t),a=pi(e).translate(0,-.53,-.26),c=u=>ls([o,a.clone().rotateX(u).translate(0,.53,.26)]),l=c(1.34),f=c(.57);for(let u of["position","normal"])l.morphAttributes[u]=[f.attributes[u]];let h=Yt(n,l,Ai("figure"));return(u,{clock:d=0})=>{h.morphTargetInfluences[0]=.5+.5*Math.sin(d*1.21+n.position.x)}}var Nd={};Ee(Nd,{build:()=>b_});function y_(n,t,e,i){let s=[[-.052,.02],[-.039,-.037],[.036,-.031],[.052,-.008],[.042,.035],[-.013,.038]],r=new ai(s.map(([l,f])=>new ht(l+i()*.008,f+i()*.005))),o=new Bi(r,{depth:.007,bevelEnabled:!1}),a=i()*.6-.3;Yt(n,o,Z(i()>.5?"#ce8559":"#dfa97a"),[t,0,e]).rotation.set(-Ot/4,a,0,"YXZ");for(let l=0;l<40;l++){let f=(l%10-4.5)*.0065+(l%10<5?-.003:.003),h=(Math.floor(l/10)-1.5)*.012+i()*.002;Yt(n,new He(.0016,.003+i()*.005),Z("#422330"),[t+f*Math.cos(a)+h*Math.sin(a),.0072,e+h*Math.cos(a)-f*Math.sin(a)]).rotation.set(-Ot/4,a+(i()-.5)*1.48,0,"YXZ")}}function b_(n){let t=Ht(),e=Jt(404);for(let[i,s]of[[0,0],[-.14,.014],[.153,.039],[.07,-.112],[-.077,-.136],[-.206,-.094],[-.098,.128],[.034,.116],[.213,-.081],[.228,.14]])y_(t,i,s,e);ee(n,t)}var Hd={};Ee(Hd,{build:()=>M_});function M_(n){let t=Ht(),e=vn(t,[0,.87,0],[.714,1.8,.466],"#a4896c",82);e.rotation.y=.115,e.geometry.attributes.position.array.forEach((i,s,r)=>{s%3===1&&i<-.3&&(r[s]=Math.max(i,-.49))}),e.geometry.computeVertexNormals();for(let i=0;i<11;i++){let s=i*Ot/11,r=.14+.07*Math.cos(i*4);vn(t,[.39*Math.sin(s),r*.45,.27*Math.cos(s)],[.26,r,.19],i%2?"#835d46":"#bf986e",i).rotation.y=s}ee(n,t),Zs(n,1.9,1.3)}var Gd={};Ee(Gd,{build:()=>__});function __(n,{holder:t}={}){let e=Ht(),i=Z("#66312a"),s=Z("#ba7839");Lt(e,[0,.052,0],[0,.683,0],.027,i,.047,8).scale.x=.54,Lt(e,[0,.002,0],[0,.064,0],.012,s,.03,8).scale.x=.57,Lt(e,[0,.66,0],[0,.693,0],.048,s).scale.x=.58,Lt(e,[0,.696,0],[0,.847,0],.023,Z("#472535")),Lt(e,[0,.842,0],[0,.877,0],.03,s,.036),ge(e,[0,.697,0],[.052,.026,.144],"#985329"),ge(e,[.018,.602,0],[.044,.069,.104],"#7e4129");let r=ee(n,e);function o(){r.rotation.x=.587,r.position.set(-.2,.36,-.306)}if(t)o();else return(a,c,l,f)=>{f&&o()}}var Vd={};Ee(Vd,{build:()=>C_});var E_=[[-.078,.03],[-.06,-.052],[.05,-.058],[.081,-.012],[.062,.05],[-.02,.06]];function C_(n){let t=Ht(),e=Jt(407),i=new ai(E_.map(([o,a])=>new ht(o,a))),s=new Bi(i,{depth:.01,bevelEnabled:!1});Yt(t,s,Z("#d0895b")).rotation.x=-Ot/4;for(let o=0;o<33;o++){let a=(o%11-5)*.0098,c=(Math.floor(o/11)-1.2)*.021,l=new He(.0022,.006+e()*.006);Yt(t,l,Z("#422330"),[a,.0106,c]).rotation.set(-Ot/4,(e()-.5)*1.5,0,"YXZ")}let r=ee(n,t);return(o,a,c,l)=>{if(!l)return;let[,,,f,h,u]=l.grips;r.position.set(f,h+.022,u)}}var Xd={};Ee(Xd,{build:()=>I_});var ov=["#66402d","#7a4c30","#8a5a36"],B_="#e2b170",P_=["#859138","#6b7c33"],S_={growing:{stems:19,joints:7,piece:.135,thick:.014,lift:2.1,droop:.12,root:.07},cut:{stems:15,joints:7,piece:.12,thick:.013,lift:.3,droop:.05,root:.36}};function T_(n,t,e,i){for(let o of[-1,1]){let a=Xt(-e.z,.35*i(),e.x).normalize(),c=t.clone().addScaledVector(a,o*(.065+.045*i()));c.addScaledVector(e,.02),c.y=Math.max(.006,c.y+.018),Lt(n,t.toArray(),c.toArray(),.0055,Z(B_),0,4)}if(i()>.55)return;let s=Xt(i()-.5,.4,i()-.5).normalize().multiplyScalar(.05),r=Z(P_[i()>.5?0:1]);Lt(n,t.toArray(),t.clone().add(s).toArray(),.011,r,.002,4)}function D_(n,{joints:t,piece:e,thick:i,lift:s,droop:r,root:o},a,c){let l=Xt(Math.sin(a),s*(.55+.75*c()),Math.cos(a)).normalize(),f=u=>i*(1-u/(t+.6)),h=Xt(o*(2*c()-1),.012,o*(2*c()-1));for(let u=0;u<t;u++){let d=h.clone().addScaledVector(l,e*(.8+.4*c()));d.y=Math.max(.016,d.y);let m=Z(ov[u%ov.length]);Lt(n,h.toArray(),d.toArray(),f(u),m,f(u+1),5),T_(n,d,l,c),h=d,l.x+=.34*(c()-.5),l.z+=.34*(c()-.5),l.y-=r,l.normalize()}}function I_(n,{shape:t="growing",seed:e=1}={}){let i=Ht(),s=Jt(5011*e),r=S_[t];for(let a=0;a<r.stems;a++)D_(i,r,(a+.7*s())*2.399,s);let o=ee(n,i);if(t!=="cut")return(a,{clock:c=0})=>{o.rotation.x=.022*Math.sin(c*1.7+e),o.rotation.z=.03*Math.sin(c*1.25+2*e)}}var Wd={};Ee(Wd,{build:()=>Q_});function R_(n,t,e,i){let s=Z("#80502d");Lt(n,t,e,.007,s,.003,6);let[r,o,a]=e;Lt(n,e,[r+.051*i,o+.067,a+.018],.005,Z("#d19756"),0,6);for(let c of[-1,1])Ut(n,[r+c*.018,o+.008,a+c*.013],[.029,.004,.012],Z(c>0?"#859138":"#596c2f"),7).rotation.set(.55,-.49,c*.42)}function Q_(n){let t=Ht(),e=[-.39,.014,.025];for(let i=0;i<10;i++){let s=i%2?1:-1,r=[i*.071-.255,.022+.011*Math.cos(i),.027*Math.sin(i)];Lt(t,e,r,.013-i*9e-4,Z("#66402d"),.012-i*9e-4,7),R_(t,r,[r[0]+.038,r[1]+.025+i%3*.021,r[2]+s*.072],s),e=r}ee(n,t)}var jd={};Ee(jd,{build:()=>L_});function z_(n){let t=Jt(793),e=Array.from({length:36},()=>.86+.22*t());Ae(n,36,10,(i,s)=>{let r=(.5-i)*Ot,o=e[Math.round(36*i)%36]*Math.sqrt(1-s);return[4.1*o*Math.sin(r),(2.42+.19*Math.sin(r*3)*(1-s))*s,2.81*o*Math.cos(r)-.58]},Z("#aa8059"))}function L_(n){let t=Ht();z_(t);let e=Jt(294);for(let i=0;i<52;i++){let s=Ot*e(),r=.39+2.07*e(),o=Math.sqrt(1-r/2.9),a=3.64*Math.cos(s)*o,c=2.43*Math.sin(s)*o-.68;if(Math.abs(a)<1.06&&c>.57)continue;let l=vn(t,[a,r,c],[1.32,.73,1.07],["#b9885b","#a97d57","#bd966e","#977451"][i%4],i);l.rotation.y=s,i%4===1&&Ra(t,e,[a,r+.26,c],.43)}for(let i of[-1,1])vn(t,[.79*i,.54,2.095],[.62,1.09,1.16],"#a18060",36*i),vn(t,[1.32*i,.34,1.86],[.65,.69,1.03],"#b48e67",26*i);vn(t,[0,1.19,1.97],[2.12,.51,1.47],"#b69a76",5),ge(t,[0,.56,2.31],[1.23,.96,.076],"#291d29"),vn(t,[1.43,.544,2.96],[.993,1.11,.425],"#dec8a1",74).rotation.y=-.41,ee(n,t)}var Yd={};Ee(Yd,{build:()=>U_});function U_(n,t={}){let{window:e,depth:i}=Sf(t),s=new ke({color:"#301b16",emissive:"#ffb75a",emissiveIntensity:.78}),r=Yt(n,new bn(.495,.413,.01),s,[e,2.13,i/2-.18]);return r.castShadow=r.receiveShadow=!1,(o,{clock:a=0})=>{s.emissiveIntensity=.66+.11*Math.sin(a*6.7)+.08*Math.sin(a*11)}}var Qa={altar:bd,balance:Md,basket:Ed,bread:_d,"broken-tower":Pd,chains:Sd,cloak:Td,ephod:Id,house:zd,horn:vd,wheat:xd,sheaves:gd,lamp:wd,newborn:yd,pen:Ld,purple:Ud,"ring-fall":kd,"ring-heap":Fd,"saddle-camel":Xu,sheep:Od,sherds:Nd,stone:Hd,sword:Gd,tablet:Vd,thornbush:Xd,thorns:Wd,tomb:jd,tower:Bd,window:Yd};function cv({x:n,z:t,angle:e,halfWidth:i,halfDepth:s},r){let o=Math.cos(e),a=Math.sin(e),c=[-1,1].flatMap(l=>[-1,1].map(f=>{let h=l*i*.9,u=f*s*.9;return r(n+h*o+u*a,t-h*a+u*o)}));return Math.min(...c)}function k_(n,t,e,i){let s=new Re,r=new Ce;t(s),s.updateMatrixWorld(!0),s.traverse(({isMesh:o,geometry:a,material:c,matrixWorld:l})=>{if(!o)return;let f=new ze(a,c,e.length);e.forEach((h,u)=>{r.position.set(h.x,cv(h,i),h.z),r.rotation.y=h.angle,r.scale.setScalar(h.size),r.updateMatrix(),f.setMatrixAt(u,r.matrix.multiply(l))}),f.receiveShadow=!0,n.add(f)})}var av=4;function lv(n,{height:t,houses:e,village:i},s){let r=e.map((a,c)=>()=>{let l=Xe(n,[a.x,cv(a,t),a.z]);l.rotation.y=a.angle,s.shadow(a.x,a.z,a.halfDepth*1.25,3*a.size,.9),Qa[a.kind].build(l,{kind:a.kind,size:a.size,seed:c})}),o=Array.from({length:av},(a,c)=>()=>{let l=i.filter((f,h)=>h%av===c);l.length&&k_(n,f=>Qa.house.build(f,{far:!0,seed:c}),l,t)});return[...r,...o]}function F_(n,{site:t,course:e,paths:i,fires:s,walls:r,land:o}){for(let[a,c]of e?.samples??[])n.spot("wet",a,c,gn.halfWidth+5.5,.2),n.spot("wet",a,c,gn.halfWidth+1.6,.42);for(let a of t.shores)n.spot("wet",...a);for(let{points:a,width:c}of i)n.line("trodden",a,c*2.6,.34),n.line("trodden",a,c,.5);for(let{x:a,z:c,size:l}of s)n.spot("trodden",a,c,4.2*l,.62);for(let{x:a,z:c,size:l}of r)n.spot("trodden",a,c,3.6*l,.42);for(let{x:a,z:c}of o.animals)n.spot("trodden",a,c,2,.4);for(let[a,c,l,f]of t.worn)n.spot("trodden",a,c,l,f)}async function fv(n,t,e){let i=N1(),s={time:{value:0},night:{value:0},soil:{value:e.soil},traces:{value:null}},r=[()=>F_(i,t),...z1(n,t,i,s),...lv(n,t,i),...j1(n,t,i,e),...W1(n,t,i,s),...t.course?[()=>q1(n,t,s)]:[]];return await as(r,o=>o()),s.traces.value=i.finish(),n.userData.discard=()=>s.traces.value.dispose(),await H1(n,t,s),function(a,c){s.time.value=a,s.night.value=c}}var qd=[...new Set(Xn.map(Ie))];function O_(n){let t=Xn.find(i=>Ie(i)===n),e=new Ue(42,1,.04,12e3);return yf(e,wf(_s(vi[t-1],we(t).poster),e.aspect)),e}function hv(n,t,e,i){let s=new Map,r=c=>({chunks:[Ni(c)],parent:n,scene:t,overview:()=>O_(c),async make(l,f){s.set(c,await fv(l,kg(c,f),e)),i.build(l,c)},forget(){s.delete(c),i.forget(c),Fg(c)}}),o=Object.fromEntries(qd.map(c=>[Ni(c),r(c)]));function a(c,l,f){for(let h of n.children)h.visible=h.name===Ni(c);s.get(c)?.(l,f)}return{plans:o,pose:a,has:c=>s.has(c),built:()=>n.children.map(({name:c})=>c)}}function uv({fov:n,aspect:t},e){let i=Math.tan(n*Math.PI/360),s=Math.cos(e)-i*Math.abs(Math.sin(e));return s>.05?Math.atan(i*t/s):Math.PI}var Df=12,N_=[.55,.9];function dv(n,t,e){let{index:i}=n,s=n.attributes.location.array,r=new I,o=new Uint8Array(s.length/3);i.setUsage(Je);let a=null;function c(f,h){let u=Math.sin(f),d=-Math.cos(f),m=h===Math.PI?-2:Math.cos(h+Math.PI/Df);for(let g=0;g<o.length;g++){let p=s[3*g],A=s[3*g+2];o[g]=p*u+A*d>=Math.sqrt(p*p+A*A)*m}}function l(){let f=i.array,h=0;for(let u=0;u<e;u++)for(let d=0;d<t;d++){let m=u*(t+1)+d,g=m+t+1;(o[m]||o[m+1]||o[g]||o[g+1])&&(f[h++]=m,f[h++]=g,f[h++]=m+1,f[h++]=g,f[h++]=g+1,f[h++]=m+1)}n.setDrawRange(0,h),i.clearUpdateRanges(),i.addUpdateRange(0,h),i.needsUpdate=!0}return(f,h)=>{f.getWorldDirection(r);let u=uv(f,Math.asin(r.y)),d=N_.find(A=>A>=u)??Math.PI,m=(Math.atan2(r.x,-r.z)-h)/Ot+1,g=Math.round(m*Df)%Df,p=[g,d].join();p!==a&&(a=p,c(g*Ot/Df,d),l())}}var H_=`
varying vec3 ground;
${jl}
${_f}
void main(){
 gl_FragColor=vec4(reliefAt(ground,normalize(cross(dFdx(ground),dFdy(ground))),length(ground)),1.);
}`,G_=`attribute vec3 location;varying vec3 ground;
 void main(){ground=location;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function V_(n,{slopes:t,steps:e,ranges:i},s){let r=i.length,o=[],a=Ae(n,e,r,(c,l)=>{let f=r-1-Math.round(l*r),h=Ot*c,u=f<0?-.95:t[f*e+Math.round(c*e)%e]/1e6,d=f<0?24:i[f],m=220+120*(1-l),g=[Math.sin(h),u,-Math.cos(h)];return o.push(...g.map(p=>p*d)),g.map(p=>p*m)},s);return a.geometry.setAttribute("location",new Zt(o,3)),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.castShadow=!1,a.frustumCulled=!1,a.renderOrder=-4,{ridge:a,sight:dv(a.geometry,e,r)}}function Av(n,t){let e=new Me({fog:!1,depthWrite:!1,side:xe,uniforms:js,fragmentShader:H_,vertexShader:G_});e.userData.shared=!0;let i=Xe(n),s=new Map;function r(c){let l=null;return{chunks:[bs(c)],parent:i,scene:n,make(f,h){l=V_(f,h,e)},overview(){return l.ridge.visible=!0,new Ue(42,1,1,1e3)},join:()=>s.set(c,l),forget(){s.delete(c),l=null}}}let o=Object.fromEntries(t.map(c=>[bs(c),r(c)]));function a(c,l){for(let[f,{ridge:h}]of s)h.visible=f===l,h.position.copy(c.position),h.rotation.y=-Ms(f);s.get(l)?.sight(c,Ms(l))}return{plans:o,show:a}}var pv=.1,Jd={middle:260,low:600},mv={count:26,reach:45},X_=60,za={near:[],middle:[],low:[]};function gv(n,t){for(let a of Object.values(za))a.length=0;for(let a of n)a.gap=Math.hypot(a.x-t.x,a.z-t.z),a.fades??={};n.sort((a,c)=>a.gap-c.gap);let e=Math.min(mv.reach,n[mv.count]?.gap??1/0),i=e*(1-pv),s=n.findIndex(({gap:a})=>a>=i),r=Math.min(X_,n[s+Jd.middle]?.gap??1/0),o=r*(1-pv);for(let a of n){let{gap:c,fades:l}=a;c<e&&za.near.push(a),c<r&&c>=i&&(l.middle=X(c,i,e),za.middle.push(a)),!(c<o)&&(l.low=X(c,o,r)*a.presence,za.low.push(a))}return za}var W_={still:0,thigh:1,shin:2,arm:3,forearm:4,skirt:5},xv=.9,Kd=.48,Zd=1.38,La=1.13,oo="#a86a48",wv="#4a2f2a";function un(n,{joint:t="still",side:e=0,color:i="#ffffff",move:s=[0,0,0],squeeze:r=1}){let o=(n.index?n.toNonIndexed():n).scale(1,1,r).translate(...s),a=o.attributes.position.count,c=new Vt(i),l=i==="#ffffff",f=new Float32Array(a*3),h=new Float32Array(a*3);for(let u=0;u<a;u++)c.toArray(f,u*3),h.set([W_[t],e,Number(l)],u*3);return o.setAttribute("color",new Gt(f,3)),o.setAttribute("limb",new Gt(h,3)),o.deleteAttribute("uv"),o}var Gn=(n,t,e,i,s,r=1)=>new oi(n,t,i-e,s,r,!0).translate(0,(e+i)/2,0);function yv(n,{hasFeet:t}){return[-1,1].flatMap(e=>[un(Gn(.08,.058,Kd,xv,n),{joint:"thigh",side:e,color:oo,move:[e*.095,0,0]}),un(Gn(.056,.036,.04,Kd,n),{joint:"shin",side:e,color:oo,move:[e*.095,0,0]}),...t?[un(new Go(.05,.2,4).rotateX(Math.PI/2),{joint:"shin",side:e,color:wv,move:[e*.095,.035,.07]})]:[]])}function j_(){let n=[-1,1].flatMap(t=>[un(Gn(.066,.056,La,Zd+.03,6),{joint:"arm",side:t,move:[t*.215,0,0]}),un(Gn(.046,.034,La-.26,La,6),{joint:"forearm",side:t,color:oo,move:[t*.215,0,0]})]);return ls([un(Gn(.19,.155,.96,1.38,8),{squeeze:.68}),un(Gn(.06,.19,1.38,1.46,8),{squeeze:.68}),un(Gn(.162,.162,.93,.99,8),{squeeze:.7,color:"#4d3029"}),un(Gn(.155,.235,.61,.95,10,2),{joint:"skirt",squeeze:.8}),un(Gn(.05,.055,1.42,1.52,5),{color:oo}),un(new ci(.108,8,5).translate(0,1.61,.012),{color:oo}),un(new ci(.119,8,3,0,Math.PI*2,0,1.35).translate(0,1.62,-.012),{color:wv}),...yv(5,{hasFeet:!0}),...n])}function Y_(){let n=[-1,1].map(t=>un(Gn(.055,.036,La-.2,Zd+.04,3),{joint:"arm",side:t,color:oo,move:[t*.2,0,0]}));return ls([un(Gn(.18,.21,.66,1.4,4),{squeeze:.72}),un(Gn(.05,.18,1.4,1.47,4),{squeeze:.72}),un(new ta(.125).translate(0,1.61,0),{color:"#6d4434"}),...yv(3,{hasFeet:!1}),...n])}var q_=`
attribute vec3 limb;attribute vec3 stride;varying float share;
vec3 swung(vec3 point,float angle,float height){
 point.y-=height;float c=cos(angle),s=sin(angle);
 return vec3(point.x,point.y*c+point.z*s+height,point.z*c-point.y*s);
}
// stride holds the phase, the effort from a jog to a sprint and the share that is drawn.
vec3 running(vec3 point,bool isPlace){
 float phase=stride.x+(limb.y>0.?3.14159:0.),effort=stride.y;
 float up=isPlace?1.:0.;
 float thigh=.30+(.42+.38*effort)*sin(phase);
 float bent=.38+(.75+.55*effort)*max(0.,cos(phase+.25));
 float arm=-.1-(.45+.35*effort)*sin(phase);
 int joint=int(limb.x+.5);
 if(joint==2)point=swung(point,-bent,${Kd}*up);
 if(joint==1||joint==2)point=swung(point,thigh,${xv}*up);
 if(joint==4)point=swung(point,1.45,${La}*up);
 if(joint==3||joint==4)point=swung(point,arm,${Zd}*up);
 if(joint==5&&isPlace){
  float low=(.95-point.y)/.45;
  float lead=.30+(.42+.38*effort)*sin(stride.x+(point.x>0.?3.14159:0.));
  point.z+=low*(.20*lead+.05);point.y+=low*.05*abs(lead);
 }
 point=swung(point,-.14-.12*effort,.5*up);
 if(isPlace)point.y+=.045*cos(2.*stride.x+.6)-.015;
 return point;
}
`,J_=`varying float share;
`,K_=`
 if(share<.999&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))>=share)discard;`;function Z_(){let n=new ke({vertexColors:!0,roughness:.96,side:xe});return n.userData.profile="figure",n.userData.paintwork={key:"runner",apply(t){t.vertexShader=q_+t.vertexShader.replace("#include <color_vertex>","vColor=color*mix(vec3(1.),instanceColor,limb.z);share=stride.z;").replace("#include <beginnormal_vertex>","vec3 objectNormal=running(normal,false);").replace("#include <begin_vertex>","vec3 transformed=running(position,true);"),t.fragmentShader=t.fragmentShader.replace("void main() {",J_+"void main() {"+K_)}},n}function vv(n,t,e,i,s){let r=Jd[i],o=new ze(t,e,r),a=new ri(new Float32Array(r*3),3).setUsage(Je);t.setAttribute("stride",a);let c=s.map(h=>new Vt(h)),l=new Ce,f=new Vt;return o.setColorAt(0,f),o.frustumCulled=!1,o.count=0,n.add(o),{draw(h){if(h.forEach((u,d)=>{l.position.set(u.x,u.y,u.z),l.rotation.set(u.slope,u.angle,0,"YXZ"),l.scale.set(u.width,u.tall,u.tall),l.updateMatrix(),o.setMatrixAt(d,l.matrix),o.setColorAt(d,f.fromArray(u.tint).multiply(c[u.style])),a.setXYZ(d,u.phase,u.effort,u.fades[i])}),o.count=h.length,o.visible=h.length>0,!!o.visible)for(let u of[o.instanceMatrix,o.instanceColor,a])u.clearUpdateRanges(),u.addUpdateRange(0,h.length*u.itemSize),u.needsUpdate=!0}}}function bv(n,t){let e=Z_(),i={middle:vv(n,j_(),e,"middle",t),low:vv(n,Y_(),e,"low",t)};return{draw(s){for(let[r,o]of Object.entries(i))o.draw(s?.[r]??[])}}}var Mv={side:.3,range:1.15,rise:.05},$_=.8;function t5(n,{at:[t,e,i],angle:s,...r}){let o=Ln(n,t,i),a=Xt(o.x,Li(Ie(n),o.x,o.z)+e,o.z);return{...r,target:a,angle:s+En(n).turn}}function e5(n,t){let e=n.get(t.role);return e?.root.visible?{...Mv,name:Pn[t.role].name,...t,...e.gaze(t.side??Mv.side)}:null}function n5(n,t,e){let i=e(t.crowd);return i&&{...t,target:Xt(i.x,i.y+$_,i.z),angle:t.angle+En(n).turn}}function _v({shot:{number:n}},t,e){let i=s=>s.role?e5(t,s):s.crowd?n5(n,s,e):t5(n,s);return we(n).sights.map(i).filter(Boolean).map(s=>({key:s.role??s.name,...s}))}var i5=`
float hash(vec2 p){return fract(sin(dot(mod(p,512.),vec2(12.9898,78.233)))*43758.5453);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);
}`,Ev=new I(0,1,0),s5=new I(.42,.4,-.82).normalize();function Cv(n,t){let e={value:0},i={value:0},s={value:new I},r=new I,o=new Me({side:Ye,depthWrite:!1,uniforms:{night:e,day:i,sunRay:s},vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;uniform float night,day;uniform vec3 sunRay;
 ${i5}
 void main(){
  vec3 d=normalize(ray);float h=max(0.,d.y);
  vec2 p=d.xz/(h+.08)*vec2(.73,1.9);
  float veil=noise(p)*.5+noise(p*2.15)*.29+noise(p*5.)*.14+noise(p*11.)*.07;
  float cloud=smoothstep(.49,.74,veil)*smoothstep(.05,.24,h);
  vec2 band=d.xz*4.8+vec2(h*3.,h*17.);
  float vapor=.50*noise(band)+.27*noise(band*2.7)+.15*noise(band*5.7)+.08*noise(band*13.);
  float vaporCut=smoothstep(.10,.19,h)*(1.-smoothstep(.36,.67,h));
  float billows=(.48*smoothstep(.54,.56,vapor)+.52*smoothstep(.55,.75,vapor))*vaporCut;
  float sheen=smoothstep(.524,.536,vapor)*(1.-smoothstep(.54,.558,vapor))*vaporCut;
  vec3 sky;
  {
   sky=mix(vec3(.59,.38,.62),vec3(.039,.061,.215),smoothstep(.028,.39,h));
   sky+=cloud*vec3(.068,.045,.089);
   float trail=exp(-abs(h-.322-.32*d.x)*15.);
   sky+=vec3(.18,.19,.32)*trail*(.17+.83*noise(band*3.1));
   sky=mix(sky,vec3(.285,.31,.544),billows*.38)+.031*sheen;
   vec2 space=vec2(atan(d.x,-d.z),asin(d.y))*93.;
   float seed=hash(floor(space));
   sky+=step(.897,seed)*(1.-smoothstep(.015,.046+.115*pow(seed,44.),length(fract(space)-.5)))*smoothstep(.05,.21,h)*.79;
   vec2 stars=vec2(atan(d.x,-d.z),asin(d.y))*29.;
   vec2 axes=abs(fract(stars)-.5+.43*(vec2(hash(floor(stars)+3.),hash(floor(stars)+7.))-.5));
   float flash=step(.961,hash(floor(stars)))*(1.-smoothstep(.0,.06,min(axes.x,axes.y)))*(1.-smoothstep(.0,.28,max(axes.x,axes.y)));
   sky+=flash*vec3(.6,.81,1.)*smoothstep(.105,.18,h);
   vec3 m=normalize(vec3(.246,.219,-1.));
   float r=distance(d,m);
   sky+=vec3(.38,.57,.79)*exp(-r*13.)*.85;
   sky=mix(sky,vec3(1.,.945,.768),(1.-smoothstep(.043,.044,r))*smoothstep(.037,.039,distance(d,normalize(m+vec3(.018,.014,0.)))));
  }
 vec3 starscape=sky;
 {
   sky=mix(vec3(1.,.79,.511),vec3(.92,.398,.32),smoothstep(.04,.31,h));
   sky=mix(sky,vec3(.28,.467,.685),smoothstep(.21,.64,h));
   sky=mix(sky,vec3(1.,.779,.61),cloud*.48);
   sky=mix(sky,vec3(.83,.37,.45),billows*.77);
   sky+=vec3(.072,.11,.08)*sheen;
   float r=distance(d,sunRay);
   sky+=vec3(.31,.36,.19)*exp(-r*6.8)+vec3(.1,.11,.08)*exp(-abs(r-.071)*85.);
   sky=mix(sky,vec3(1.,1.,.84),1.-smoothstep(.047,.049,r));
  }
  vec3 dawn=sky;
 {
    sky=mix(vec3(1.,.875,.69),vec3(.195,.52,.76),smoothstep(.01,.56,h));
    sky=mix(sky,vec3(1.,.97,.865),cloud*.6+billows*.39);
  }
  sky+=vec3(.76,.72,.44)*(1.-smoothstep(.02,.042,distance(d,sunRay)));
 gl_FragColor=vec4(mix(mix(dawn,sky,day),starscape,night),1.);
 }`}),a=Yt(t,new ci(390,40,28),o);a.castShadow=!1,a.frustumCulled=!1,a.renderOrder=-5;let c=new ia,l=new kr,f=new kr;return n.add(c,l,f),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:46}),l.shadow.mapSize.setScalar(On?1024:2048),l.shadow.bias=-22e-5,l.shadow.normalBias=.008,l.shadow.radius=2,n.fog=new Fo,n.add(l.target),(h,u,d,m)=>{a.position.copy(u.position),a.rotation.y=-m,l.target.position.copy(d);let g=Math.cos((h-12)*Math.PI/12),p=1-X(g,-.44,-.03),A=X(g,.025,.69);i.value=A,e.value=p;let x=(h-6)*Math.PI/12;return s.value.set(Math.cos(x),.105+g*.85,Math.sin(x)*.54).normalize(),n.fog.color.set("#ffaf84").lerp(Nn("#ffdab6"),A).lerp(Nn("#5c58a1"),p),c.color.set("#ffefed").lerp(Nn("#aabaff"),p),c.groundColor.set("#e0ad86").lerp(Nn("#805376"),p),c.intensity=1.55-.61*p,l.position.set(14*s.value.x*(1-p)+7*p,8+A*7,12*s.value.z*(1-p)-11*p).applyAxisAngle(Ev,-m).add(d),l.color.set("#ffce87").lerp(Nn("#fff0d3"),A).lerp(Nn("#92beff"),p),l.intensity=3.3-1.3*p,f.color.set("#fff1dc").lerp(Nn("#ffbe94"),p),f.intensity=1.05-.49*p,Zp(p,f),{dark:p,noon:A,sun:r.copy(s.value).lerp(s5,p).normalize().applyAxisAngle(Ev,-m)}}}var $d="#291928";function r5(n,t,e){let i=document.createElement("canvas");i.width=On?256:512,i.height=i.width/2;let s=i.getContext("2d");s.scale(i.width/512,i.height/256);function r(f,h,u,d,m,g=0){s.beginPath(),s.ellipse(f,h,u,d,g,0,Ot),s.fillStyle=m,s.fill()}let o=["#271827","#45292a","#251c26","#573029","#31232d","#72605a","#38212b"][n%7],a=n%5,c=(n*3+Math.floor(n/5))%5;if(s.fillStyle=o,s.fillRect(0,0,512,256),r(256,126,108,124,t),c>0){r(256,211,96,52+c*6,o),r(256,117,95,74-c*3,t),r(256,195,36,19,t);for(let f of[-1,1])r(256+f*21,181,28,8,o,f*.25)}for(let f of[-1,1]){let h=256+f*(31+n%7);r(h,126,19,7,"#ffefcc",-.08*f),r(h,125,8,8,$d),r(h-2,123,2.4,2.4,"#ffebc1"),r(h,119,21,3,$d,-.09*f),r(h,103,23,4+n%3,o,-(.08+.052*(n%4))*f),r(256+f*7,159,5,2,"#73342a"),r(256+f*96,142,8,18,t)}r(256,193,21,2.6,$d),r(255,151,7,3,"#e59b65");for(let f=0;f<32;f++){let h=f*16;r(h,42+6*Math.cos(f*12.23+n),23,32,o)}if(a>=2&&(s.fillStyle=e,s.fillRect(0,a===2?32:0,512,a===2?34:73),s.fillStyle=a===4?"#b8996b":"rgba(72,40,36,.24)",s.fillRect(0,a===2?53:58,512,6),a===4))for(let f=0;f<512;f+=14)r(f,45,3,6,"#ebc689",.65);let l=new mn(i);return l.colorSpace=je,l.flipY=!1,l}var Bv=(n,t)=>t.map(e=>n[e]);function Fi(n,t,e=!1){let i=[],s=[],r=[];for(let[a,[c,l,f,h,u]]of n.entries())for(let d=0;d<=t;d++){let m=(d/t-.5)*Ot,g=e&&d===t/2&&a===3?.031:0;s.push(l*Math.sin(m),c,f*Math.cos(m)+h+g),i.push(d/t,u);let p=a*(t+1)+d;d<t&&a&&r.push(p-t-1,p-t,p,p-t,p+1,p)}let o=new ie;return o.setAttribute("position",new Zt(s,3)),o.setAttribute("uv",new Zt(i,2)),o.setIndex(r),o.computeVertexNormals(),o}function Pv(n,t,e){let i=.079+.005*(n%5),s=n%5<2?.009*(n%3-1):.003,r=[[-.119,.002,.003,.055,1],[-.103,i*.78,.079,.049,.94],[-.069,i,.103,.029,.78],[-.026,.111,.117,.012,.61],[.027,.116,.122,.003,.45],[.074,.127,.13,0,.26],[.117,.126+s,.132+s,-.008,.09],[.149+s,.092+s,.099,-.005,.02],[.164+s,.002,.002,0,0]],o=Fi(r,14,!0);if(n%5<2){let f=o.attributes.position;for(let h=0;h<f.count;h++){let u=Math.floor(h/15);if(u<5||u>7)continue;let d=.008*Math.sin(h%15%14*7.52+n+u*2.7);f.setY(h,f.getY(h)+d),f.setX(h,f.getX(h)*(1+d*7))}o.computeVertexNormals()}let a=[[-.182,.096,.086,-.013,1],[-.084,.07,.07,-.009,.5],[-.029,.073,.079,0,0]],c=[[-.233,.202,.144,-.016,1],[-.174,.229,.133,-.012,.73],[-.116,.122,.104,-.011,.2],[-.1,.059,.055,-.008,0]],l=new ke({map:r5(n,t,e),roughness:1});return l.userData.profile="figure",{face:l,head:[o,Fi(r,10),Fi(Bv(r,[0,2,4,6,7,8]),8)],neck:[Fi(a,10),Fi(a,7),Fi(Bv(a,[0,2]),6)],mantle:[Fi(c,12),Fi(c,10),Fi(c,7)]}}var t0=12,ao=16,Sv=({figures:n,runGrain:t})=>n.map(e=>({...e,layers:e.layers.map(({coords:i,levels:s,standing:r,running:o})=>({coords:i,levels:s,frames:[r,o.map(a=>a*t)].flatMap(a=>Zr(a,i.length*1.5))}))})),er=["#287276","#d8bc8e","#724360","#9d4933","#697a49","#bc833d","#365477","#a86956","#ede0bb","#705039","#8e3744","#718c89","#722e45","#864466","#66405e","#a0494c","#628346","#994668"],Tv=["#b66f4c","#d79062","#985035","#bf7957","#aa6341","#b37955","#d49566"],o5=64,a5=360,c5=.25,l5=1,f5=.5;function Dv(n){let t=[];function e(i,s,{name:r="",dyed:o=!1,capacity:a=o5,order:c=0}={}){let l=[i].flat();l.forEach((h,u)=>h.userData.error=rd[u]);let f=new ze(l[0],s,a);return f.frustumCulled=!1,f.name=r,f.renderOrder=c,f.userData.isDyed=o,f.instanceColor=new ri(new Float32Array(3*a).fill(1),3),f.count=0,n.add(f),t.push(f),{material:s,show:h=>f.geometry=l[Math.min(h,l.length-1)],add(h,u){if(f.count>=f.instanceMatrix.count)throw Error("Crowd batch overflow");u&&f.setColorAt(f.count,u),f.setMatrixAt(f.count++,h)}}}return{make:e,count:()=>t.filter(({visible:i,count:s})=>i&&s).reduce((i,{geometry:s,count:r})=>({calls:i.calls+1,triangles:i.triangles+r*(s.index??s.attributes.position).count/3}),{calls:0,triangles:0}),clear(){for(let i of t)i.count=0},finish(){for(let i of t)i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0,i.userData.isDyed&&(i.instanceColor.needsUpdate=!0))}}}function h5(n,t,e,{rest:i}){let{mode:s,share:r=1}=e,[o,a]=n.poses[s],c=s==="run",l=c||s==="walk",f=c?n.stride/a:n.step,h=l?xf(e,f,a):(a-1)*r,u=Math.floor(h),d=o+u,m=o+(l?(u+1)%a:Math.min(a-1,u+1)),g={left:d,right:m,mix:h-u,idle:n.poses.stand[0],calm:c?1-r:s==="walk"&&!e.flees?X(i,0,1):0};for(let v of t)ku(v.position,xa(v.frames,g),g),v.shapes[0].computeVertexNormals();let A=(v=>v[d].map((w,C)=>Fu(xa(v,g),C,g)))(n.heads),x=v=>Math.atan2(v[8]-v[2],v[7]-v[1]);return{head:A,lean:c||s==="sit"||s==="bow"||s==="kneel"?x(A)-x(n.heads[g.idle]):0}}function u5(n,t){let e=(t+n*1.37)%(2.6+.31*(n%5));return(n%2?1.15:-1.15)*X(e,0,.22)*(1-X(e,.75,1.05))}var Iv=[["#c19a60","#51352e"],["#773c2a","#5d3830"],["#f0d7a4","#663c32"],["#6b4c37","#46303a"],["#cca661","#6c402d"],["#b58855","#393044"]];function d5(n,t,e,i){let s=er[t],[r,o]=Iv[t%Iv.length],a=Zl(s,e,c5,{gold:r,belt:o,thread:t%2?o:r}),c=n(i,Z(s,"figure"),{dyed:!0});return l=>({shoulder:c,body:l.map((f,h)=>n(f.shapes,a[h],{dyed:!0}))})}function A5({coords:n,levels:t,frames:e}){let{layer:i,position:s}=Uu({coords:n,indices:t[0]});i.computeVertexNormals();let r=t.slice(1).map(o=>{let a=new ie;for(let[c,l]of Object.entries(i.attributes))a.setAttribute(c,l);return a.setIndex(new Gt(o,1))});return{shapes:[i,...r],position:s,frames:e}}function Rv(n,t,e){let i=Tv[e%Tv.length],s=e>=ao,r=(s?[0]:[e,e+ao]).map(u=>Pv(u,i,["#d2b988","#6c4032","#e1bf90","#695042","#684635","#9b774f","#4e4850"][u%7])),o=r.map(({head:u,face:d})=>n(u,d,{name:e<t0?"soldier-head":"enemy-head"})),a=s&&n($l(),Z(er[e],"figure")),c=n(r[0].neck,Z(i,"figure")),l=d5(n,e,i,r[0].mantle),f=u=>{let d=u.layers.map(A5);return{layers:d,...l(d)}},h=Array.from({length:e<t0||s?1:2},()=>new Map((s?t.slice(2):e%2||e>=t0?t.slice(0,2):t.slice(0,1)).map(u=>[u,f(u)])));return function(d,m,g){let p=m.clock,A=d[0];if(d.some(B=>B.mode!==A.mode||B.travel!==A.travel||B.share!==A.share))throw Error("Conflicting poses for crowd style "+e);let x=t[A.figure??(A.mode==="run"?A.gait??0:A.mode==="walk"?e%2:0)],{layers:v,shoulder:w,body:C}=h[A.pose??0].get(x),M=h5(x,v,A,m);for(let B of[...C,...o,w,c])B.show(g);return Qv.makeTranslation(M.head[6],M.head[7],M.head[8]),(B,D)=>{let b=B.tint?p5.fromArray(B.tint):m5;for(let Q of C)Q.add(D,b);e0.multiplyMatrices(D,Qv),If.multiplyMatrices(e0,zv.makeRotationX(M.lean)),w.add(If,b),c.add(If);let y=.17*Math.sin(B.id*9.94+p*1.35)+.14*Math.sin(B.id*2.39)+(B.flees?u5(B.id,p):0),E=B.mode==="bow"||B.mode==="kneel"?If:e0;E.multiply(g5.makeRotationY(y)),B.pitch&&E.multiply(zv.makeRotationX(B.pitch)),o[B.id%o.length].add(E),a&&a.add(E)}}}var p5=new Vt,m5=new Vt(1,1,1),Qv=new oe,e0=new oe,If=new oe,zv=new oe,g5=new oe,v5=new I(0,1,0),x5=new I,Lv=new pn(0,0,0,"YXZ");function w5(n,{normal:t,slope:e=0,angle:i}){return t?n.setFromUnitVectors(v5,x5.fromArray(t)):n.setFromEuler(Lv.set(e,i,0))}var Uv=(n,t)=>n.setFromEuler(Lv.set(-Math.PI/2,t,0)),y5=Uv(new Be,-2.515);function b5(n){let t=document.createElement("canvas");t.width=96,t.height=192;let e=t.getContext("2d");e.filter="blur(3px)",e.fillStyle="#271125",e.beginPath(),e.ellipse(48,26,14,16,0,0,Math.PI*2),e.fill(),e.fillRect(25,39,46,87);for(let i of[30,54])e.fillRect(i,119,12,65);return n(new He(.96,1.66),new sn({map:new mn(t),transparent:!0,opacity:.43,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,side:xe}))}function M5(){let n=Array.from({length:2*er.length},()=>[]),t=[];return e=>{for(let i of t)i.length=0;t.length=0;for(let i of e){let s=n[i.style+(i.pose?er.length:0)];s.length||t.push(s),s.push(i)}return t}}async function kv(n,t){let e=Dv(n),i=new Ce,s=[],r=Sv(t),o;for(let v=0;v<ao;v++)s.push(Rv(e.make,r,v)),await ui();let a=(v,w,C)=>e.make(v,w,{capacity:a5,order:C}),c=a(new He(1.34,.88),new sn({map:ef,transparent:!0,opacity:.91,depthWrite:!1,color:"#28162c"})),l=b5(a),f=new Ce,h=new Be,u=new Be,d=M5();function m(v,{detail:w},{position:C,fov:M}){let B=new Map;for(let{style:b,x:y,y:E,z:Q}of v){let F=Math.hypot(y-C.x,E+l5-C.y,Q-C.z)-f5;B.set(b,Math.min(B.get(b)??1/0,F))}let D=new Map;for(let[b,y]of B)D.set(b,w?e1(rd,t1(M,w.height),y,w.levels.get(b)):0);return w&&(w.levels=D),D}function g(v,w,C,M=!1){let B=w.clock;e.clear(),o?.clear(),l.material.opacity=.43*M;let D=m(v,w,C);for(let b of d(v)){let y=s[b[0].style](b,w,D.get(b[0].style));for(let E of b){let{id:Q,x:F,y:R,z:L,angle:z,mode:k,share:O=1,presence:q=1,size:$=1}=E,ct=gf(Q,q*$);i.position.set(F,R,L),i.rotation.set(E.slope||0,z+.071*Math.sin(Q*11.1+B*1.6),.016*Math.cos(Q*17.64+B*1.1),"YXZ");let wt=k==="walk"||k==="run"?0:.0035*Math.sin(2.4*B+Q*7);i.scale.set(vf(Q,ct),ct+wt,ct),i.updateMatrix(),y(E,i.matrix),w5(h,E);let Dt=k==="sit"?O:0;if(f.scale.setScalar(q*$*(1+.15*Dt)),f.quaternion.copy(h).multiply(Uv(u,E.normal?z:0)),f.position.set(F,R+.019,L),f.updateMatrix(),c.add(f.matrix),M){let st=1-.5*Dt;f.scale.set(q,q*st,q),f.quaternion.copy(h).multiply(y5),f.position.set(.447*st,.012,.62*st).applyQuaternion(h),f.position.x+=F,f.position.y+=R,f.position.z+=L,f.updateMatrix(),l.add(f.matrix)}}}e.finish(),o?.finish()}function p(v,w){let C=Dv(v),M=[...r,...Sv(w)],B=er.slice(ao).map((b,y)=>Rv(C.make,M,ao+y));o=C,s.push(...B);let D=new Set;v.traverse(({material:b})=>b?.map&&D.add(b.map)),v.userData.discard=()=>D.forEach(b=>b.dispose())}function A(){s.length=ao,o=null}function x(){let v=e.count();if(!o)return v;let w=o.count();return{calls:v.calls+w.calls,triangles:v.triangles+w.triangles}}return{draw:g,count:x,makeVeils:p,forgetVeils:A}}var _5=n=>Xn.filter(t=>Ie(t)===n&&we(t).things);function Fv(n,t){let e=new Map;function i(c,l,{x:f,z:h,heading:u=0}){let d=Ln(l,f,h);c.position.set(d.x,Li(Ie(l),d.x,d.z),d.z),c.rotation.y=u+En(l).turn}function s(c,l,f){let{build:h}=Qa[f.name]??{};if(!h)throw Error("No thing "+f.name+" for verse "+l);let u=Xe(c);u.name=f.name,f.holder?u.matrixAutoUpdate=!1:i(u,l,f);let d=(m,g)=>{let p=Math.cos(u.rotation.y),A=Math.sin(u.rotation.y),x=u.position.x+m*p+g*A,v=u.position.z-m*A+g*p;return Li(Ie(l),x,v)-u.position.y};return{root:u,number:l,thing:f,move:h(u,{...f.options,heading:f.heading,ground:d})}}function r(c,l){let f=_5(l).flatMap(h=>we(h).things.map(u=>s(c,h,u)));e.set(l,f)}function o(c,l){c.matrix.multiplyMatrices(t.matrix,l.bodyMatrix()),c.matrixWorldNeedsUpdate=!0}function a(c,l){let{number:f}=c.shot;for(let{root:h,number:u,thing:d,move:m}of e.get(Ie(f))??[]){let g=d.holder??d.giver,p=g&&n.get(g);h.visible=u===f&&(!g||!!p?.root.visible),h.visible&&(d.holder&&o(h,p),m?.(d.state?.(Wn(c))??{},c,l,p))}}return{build:r,pose:a,forget:c=>e.delete(c)}}var Ov=.42,n0={hills:{near:.04,far:490,fog:.0042,sight:1},wide:{near:.08,far:2600,fog:8e-4,sight:1.4}},Nv={near:20,far:1e3},E5=[{id:0,style:0,mode:"stand",x:0,y:0,z:-4,angle:0,tint:[1,1,1],normal:[0,1,0]}];async function C5(n,t,e){let i=Cv(n,t),s=Av(t,qd),r=s1(n),o=Xe(n),a=Xe(n),c=await kv(Xe(n),e.get(mo.crowd)),l=ig(o,n,vi,e);await ui();let f=await m1(e.get(mo.valley)),h=Fv(l.registry,o),u=hv(a,n,f,h),d=bv(Xe(n),er);return{light:i,hills:s,lamp:r,players:o,troops:c,company:l,verseThings:h,lands:u,runners:d}}async function Hv(n){let t=new ts,e=new ts,i=new Ue(42,1,n0.hills.near,n0.hills.far),s=new Ue(42,1,Nv.near,Nv.far),{light:r,hills:o,lamp:a,players:c,troops:l,company:f,verseThings:h,lands:u,runners:d}=await C5(t,e,n),{registry:m}=f;Kl(t);let g,p=[];function A(R){let{number:L}=R.shot,z=Wn(R);if(!u.has(Ie(L)))return l.draw(E5,R,i);let k=Zg(L,z),O=k.filter(({isFar:$})=>$),q=O.length?gv(O.map($=>A1($,z.run)),i.position):null;d.draw(q),l.draw([...k.filter(({isFar:$})=>!$),...q?.near??[]],R,i)}function x(R,L){let{number:z}=R.shot,k=u.has(Ie(z));p=_v(R,m,$=>k&&$g(z,$));let O=R.sight&&p.find(({key:$})=>$===R.sight);R.sight&&!O&&Object.assign(R,{sight:null,glide:{from:R.frame,start:R.answer}});let q=k&&f.isReady(z);q&&R.isWhole===!1&&(R.isCut=!0),R.isWhole=q,R.frame=u1(R,O?h1(R,L,O):wf(R,L)),yf(i,R.frame),v(R)}function v({sight:R,frame:{target:L}}){if(!m.get(R))return;let z={x:i.position.x-L.x,z:i.position.z-L.z},k=Math.hypot(z.x,z.z),O=Xt();for(let[q,{root:$}]of m.present()){if(q===R||!$.visible)continue;$.getWorldPosition(O).sub(L);let ct=(O.x*z.x+O.z*z.z)/k,wt=Math.abs(O.x*z.z-O.z*z.x)/k;ct>0&&ct<k+Ov&&wt<Ov&&($.visible=!1)}}function w(){return p.map(({key:R,name:L,target:z})=>{let{x:k,y:O,z:q}=z.clone().project(i);return{key:R,name:L,x:k,y:O,inFront:q<1}})}function C(R){let{number:L}=R.shot,{x:z,z:k,turn:O}=En(L);c.position.set(z,Ys(L),k),c.rotation.y=O,c.updateMatrixWorld();for(let[q,$]of m.present())$.react(qf(R,q));g=f.move(R)}function M(){Object.assign(s,{fov:i.fov,aspect:i.aspect}),s.updateProjectionMatrix(),s.position.copy(i.position),s.quaternion.copy(i.quaternion),s.updateMatrixWorld()}function B(R,L,z,{height:k}={}){n1(R,k);let O=Ie(R.shot.number),{border:q}=yn[O],$=n0[q];Object.assign(i,{aspect:L,near:$.near,far:$.far}),C(R),x(R,L),M();let ct=r(z,s,c.position,Ms(O));Vp(ct),o.show(s,O),Xp(Hi[q]),Kp($.sight),t.fog.density=$.fog*(1+.45*ct.dark),u.pose(O,R.clock,ct.dark),f.light(ct.dark),a(R),h.pose(R,i),A(R)}function D(){let R=[];return t.traverseVisible(L=>{if(!L.isMesh||L.material.transparent||L.material.side===Ye)return;(!L.frustumCulled||L.isInstancedMesh||L.geometry.attributes.position.usage===Je)&&L.geometry.computeBoundingSphere(),L.isInstancedMesh&&L.computeBoundingSphere(),R.push(L)}),R}function b(R){for(let L=R;L;L=L.parent){let z=m.present().find(([,k])=>k.body===L);if(z)return z[0]}}function y(R,L,z){if(we(R).silent)return{};t.updateMatrixWorld();let k=new ra;k.setFromCamera({x:L,y:z},i);let[O]=k.intersectObjects(D(),!1);return{role:O&&b(O.object)}}let E=()=>({voice:g,lands:u.built(),people:l.count()}),Q={chunks:["crowd-veils"],parent:t,scene:t,overview:()=>i.clone(),make:l.makeVeils,forget:l.forgetVeils},F={...u.plans,...o.plans,...f.plans,"crowd-veils":Q};return{scene:t,camera:i,farScene:e,farCamera:s,plans:F,learn:f.learn,pose:B,pick:y,sightPoints:w,info:E}}var B5=1e3;function P5(n){let t=new Gl({canvas:n,antialias:!0,powerPreference:"high-performance"});return t.localClippingEnabled=!0,t.shadowMap.enabled=!0,t.shadowMap.type=Vc,t.autoClear=!1,t}async function Gv(n,t,e){let i=document.createElement("canvas"),s=P5(i),r=await Hv(e),{scene:o,camera:a,farScene:c,farCamera:l}=r,f=()=>s.getContext().isContextLost();function h(st,Bt){(st>i.width||Bt>i.height)&&s.setSize(Math.max(st,i.width),Math.max(Bt,i.height),!1),s.setScissorTest(!0),s.setViewport(0,0,st,Bt),s.setScissor(0,0,st,Bt)}let u=()=>h(1,1),d=0,m,g=new Promise(st=>m=st),{plans:p}=r,A=st=>p[st].chunks??[],v=rm({renderer:s,isLost:f,useCorner:u,onDrop:st=>[...A(st),...p[st].later??[]].forEach(t.release)},p);i.addEventListener("webglcontextlost",()=>{for(let st of[o,c,...v.unfinished()])om(s,st)});let w={calls:0,triangles:0,points:0};function C(){s.clear(),s.render(c,l),Object.assign(w,s.info.render),s.clearDepth(),s.render(o,a);for(let st of["calls","triangles","points"])w[st]+=s.info.render[st]}function M(st,Bt,W,N,lt=Bt/W){return h(Bt,W),r.pose(st,lt,N,{height:W}),C(),W>1&&m(),{x:0,y:i.height-W,width:Bt,height:W}}async function B(st,Bt,W){let N=[...st.flatMap(A),...Bt.map(({chunk:vt})=>vt)],lt=new Map(N.map(vt=>[vt,t.load(vt,W)]));for(let vt of lt.values())vt.catch(()=>{});for(let vt of st){let Mt=await Promise.all(A(vt).map(yt=>lt.get(yt)));if(!Mt.every(Boolean)||!await v.reach(vt,W,Mt))return!1}for(let vt of Bt){let Mt=await lt.get(vt.chunk);if(!Mt||!r.learn(vt,Mt))return!1}return!0}let D=(st,Bt)=>B(_u(st),Wl(st),Bt);async function b(st,Bt={}){return Bt.isUrgent===!1&&await Promise.race([g,new Promise(W=>setTimeout(W,B5))]),D(st,Bt)}function y(st){let Bt=new Set(st.flatMap(_u));for(let W of Object.keys(p))Bt.has(W)||v.release(W)}async function E(){await R();let st=Object.keys(cs).flatMap(Wl);if(!await B(Object.keys(p),st,{}))throw Error("A part could not be built")}let Q=null,F=null,R=()=>F??=pa(s,o,a,o,f).catch(st=>{throw F=null,st}),L=({shot:st})=>st.number===n.shot.number;async function z(st,...Bt){return L(st)?Q=O(st,...Bt):(await Q?.catch(()=>{}),await R(),O(st,...Bt))}async function k(st,Bt){return L(st)?(await R(),D(st.shot.number,{isWanted:Bt})):!1}async function O(st,Bt,W,N){await ui();let{number:lt}=st.shot;return!await(L(st)?B(po(lt),[],{isWanted:N}):D(lt,{isWanted:N}))||d||f()?!1:(M(st,1,1,W,Bt),!0)}function q(st,Bt,W,N,lt){return r.pose(st,N,lt),r.pick(st.shot.number,Bt,W)}function $(st,Bt,W){return r.pose(st,Bt,W),r.sightPoints()}async function ct(){F=null,r.pose(n,1,n.shot.hour),await im(s,o,a,f),u(),await pa(s,c,l,c,f),await ma(s,c,()=>s.render(c,l),f),await ma(s,o,()=>s.render(o,a),f)}async function wt(){d++;try{await ct(),await v.rewarm()}finally{d--}return!d&&!f()}let{number:Dt}=n.shot;return location.hash||B(po(Dt),[],{}).catch(()=>{}),await ct(),{canvas:i,paint:M,prepare:z,complete:k,reachLand:b,reachLands:E,releaseLands:y,warm:wt,pick:q,sightPoints:$,isLost:f,layers:()=>({renderer:s,scene:o,farScene:c}),info:()=>({calls:w.calls,triangles:w.triangles,points:w.points,programs:s.info.programs.length,geometries:s.info.memory.geometries,...r.info()})}}window.startComic=async(n,t,e)=>{let{engine:i,...s}=mo,r=new Map;for(let c of Object.values(s))r.set(c,await e.load(c));let o=vi[Xn[0]-1],a=await Gv(_s(o,o.poster),e,r);for(let c of[s.valley,s.crowd])e.release(c);window.comic={stage:a,settings:n,framePoint:Xa,viewing:Kf,...H0(a,n,t)}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
