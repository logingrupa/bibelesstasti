import * as T from 'three'

export function sky(scene) {
  const uniforms={
    time:{value:0}, zenith:{value:new T.Color()}, horizon:{value:scene.fog.color},
    overcast:{value:0}
  }
  const material=new T.ShaderMaterial({
    uniforms,side:T.BackSide,depthWrite:false,fog:false,
    vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 direction;
      uniform float time,overcast;
      uniform vec3 zenith,horizon;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(direction);
        float h=max(d.y,0.);
        vec3 color=mix(horizon,zenith,smoothstep(.05,.37,h));
        float distanceToSun=length(d-normalize(vec3(-.595,.316,-1.)));
        vec3 sun=vec3(1.,.79,.36)*(1.-overcast);
        color+=sun*(.35*exp(-5.*distanceToSun)+1.4*(1.-smoothstep(.064,.066,distanceToSun)));
        vec2 coord=d.xz*1.9/(h+.16)+vec2(time*.061,.01*time);
        float density=noise(coord)*.61+noise(coord*2.7)*.29+noise(coord*6.)*.1+overcast*.15;
        vec3 cloud=mix(horizon,vec3(1.,.97,.83),.73*(1.-overcast));
        cloud*=.8+.24*smoothstep(.6,.615,density);
        color=mix(color,cloud,smoothstep(.54,.55,density)*smoothstep(.08,.27,h)*.81);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  })
  const dome=new T.Mesh(new T.SphereGeometry(110,48,24),material)
  dome.renderOrder=-2
  scene.add(dome)
  return (t,preset,position)=>{
    dome.position.copy(position)
    uniforms.time.value=t
    uniforms.zenith.value.set(preset.sky)
    uniforms.overcast.value=preset.clouds
  }
}
