import * as Three from 'three'

export function sky(scene) {
  const uniforms = {
    time: { value: 0 },
    zenith: { value: new Three.Color() },
    horizon: { value: scene.fog.color },
    overcast: { value: 0 },
  }
  const material = new Three.ShaderMaterial({
    uniforms,
    side: Three.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: `
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform float time,overcast;
      uniform vec3 zenith,horizon;
      float hash(vec2 samplePoint){
        vec3 mixedPoint=fract(samplePoint.xyx*vec3(.1031,.1030,.0973));
        mixedPoint+=dot(mixedPoint,mixedPoint.yzx+33.33);
        return fract((mixedPoint.x+mixedPoint.y)*mixedPoint.z);
      }
      float noise(vec2 samplePoint){
        vec2 gridCell=floor(samplePoint),weight=fract(samplePoint); weight=weight*weight*(3.-2.*weight);
        return mix(mix(hash(gridCell),hash(gridCell+vec2(1,0)),weight.x),mix(hash(gridCell+vec2(0,1)),hash(gridCell+1.),weight.x),weight.y);
      }
      void main(){
        vec3 viewDirection=normalize(direction);
        float elevation=max(viewDirection.y,0.);
        vec3 color=mix(horizon,zenith,smoothstep(.05,.37,elevation));
        float distanceToSun=length(viewDirection-normalize(vec3(-.595,.316,-1.)));
        vec3 sun=vec3(1.,.79,.36)*(1.-overcast);
        color+=sun*(.35*exp(-5.*distanceToSun)+1.4*(1.-smoothstep(.064,.066,distanceToSun)));
        vec2 cloudPosition=viewDirection.xz*1.9/(elevation+.16)+vec2(time*.061,.01*time);
        float density=noise(cloudPosition)*.61+noise(cloudPosition*2.7)*.29+noise(cloudPosition*6.)*.1+overcast*.15;
        vec3 cloud=mix(horizon,vec3(1.,.97,.83),.73*(1.-overcast));
        cloud*=.8+.24*smoothstep(.6,.615,density);
        color=mix(color,cloud,smoothstep(.54,.55,density)*smoothstep(.08,.27,elevation)*.81);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
  const dome = new Three.Mesh(new Three.SphereGeometry(110, 48, 24), material)
  dome.renderOrder = -2
  scene.add(dome)
  return (seconds, preset, position) => {
    dome.position.copy(position)
    uniforms.time.value = seconds
    uniforms.zenith.value.set(preset.sky)
    uniforms.overcast.value = preset.clouds
  }
}
