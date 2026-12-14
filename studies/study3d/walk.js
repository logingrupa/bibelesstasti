export const bounds = { x: 5, minZ: -10, maxZ: 6 }
export const stride = 1.48

export function walker() {
  let velocityX, velocityZ
  const actor = { reset, update }
  function reset() {
    actor.x = actor.z = actor.yaw = actor.phase = actor.blend = velocityX = velocityZ = 0
  }
  function update(deltaSeconds, inputX, inputY, angle) {
    if (!deltaSeconds) return
    const speed = 1.88 / Math.max(1, Math.hypot(inputX, inputY))
    const sine = Math.sin(angle),
      cosine = Math.cos(angle)
    const ease = 1 - Math.exp(-deltaSeconds * 17)
    velocityX += (speed * (inputX * cosine + inputY * sine) - velocityX) * ease
    velocityZ += (speed * (inputY * cosine - inputX * sine) - velocityZ) * ease
    if (Math.hypot(velocityX, velocityZ) < 0.008) velocityX = velocityZ = 0
    const nextX = Math.max(-bounds.x, Math.min(bounds.x, actor.x + velocityX * deltaSeconds))
    const nextZ = Math.max(bounds.minZ, Math.min(bounds.maxZ, actor.z + velocityZ * deltaSeconds))
    const offsetX = nextX - actor.x,
      offsetZ = nextZ - actor.z
    const distance = Math.hypot(offsetX, offsetZ)
    actor.x = nextX
    actor.z = nextZ
    if (distance) {
      const turn = Math.atan2(offsetX, offsetZ) - actor.yaw
      actor.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-deltaSeconds * 13))
      actor.phase = (actor.phase + distance / stride) % 1
    }
    actor.blend += (Math.min(1, distance / (deltaSeconds * 0.65)) - actor.blend) * ease
    if (actor.blend < 0.001) actor.blend = 0
  }
  reset()
  return actor
}
