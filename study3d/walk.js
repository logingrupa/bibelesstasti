export const bounds={x:5,minZ:-10,maxZ:6}
export const stride=1.48

export function walker(){
  let vx,vz
  const actor={reset,update}
  function reset(){
    actor.x=actor.z=actor.yaw=actor.phase=actor.blend=vx=vz=0
  }
  function update(dt,x,y,angle){
    if(!dt)return
    const speed=1.88/Math.max(1,Math.hypot(x,y))
    const sin=Math.sin(angle),cos=Math.cos(angle)
    const ease=1-Math.exp(-dt*17)
    vx+=(speed*(x*cos+y*sin)-vx)*ease
    vz+=(speed*(y*cos-x*sin)-vz)*ease
    if(Math.hypot(vx,vz)<.008)vx=vz=0
    const nextX=Math.max(-bounds.x,Math.min(bounds.x,actor.x+vx*dt))
    const nextZ=Math.max(bounds.minZ,Math.min(bounds.maxZ,actor.z+vz*dt))
    const dx=nextX-actor.x,dz=nextZ-actor.z
    const distance=Math.hypot(dx,dz)
    actor.x=nextX
    actor.z=nextZ
    if(distance){
      const turn=Math.atan2(dx,dz)-actor.yaw
      actor.yaw+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*13))
      actor.phase=(actor.phase+distance/stride)%1
    }
    actor.blend+=(Math.min(1,distance/(dt*.65))-actor.blend)*ease
    if(actor.blend<.001)actor.blend=0
  }
  reset()
  return actor
}
