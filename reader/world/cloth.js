export function boundedSwing(angle) {
  return Number.isFinite(angle) ? Math.min(0.14, Math.max(0, angle)) : 0
}

export function capeSwing(progress, duration, travel, height) {
  if (!Number.isFinite(progress) || progress <= 0 || !Number.isFinite(duration) || duration <= 0) return 0
  const steps = Math.ceil(duration * 60)
  const seconds = duration / steps
  const sample = Math.min(1, progress) * steps
  let previousTravel = travel(0),
    previousHeight = height?.(0) ?? 0
  let speed = 0,
    velocity = 0,
    angle = 0,
    previousAngle = 0
  for (let index = 1; index <= Math.ceil(sample); index++) {
    const phase = index / steps
    const forward = travel(phase),
      level = height?.(phase) ?? 0
    const nextSpeed = (forward - previousTravel) / seconds
    const drop = Math.max(0, (previousHeight - level) / seconds)
    const inertia = Math.max(-2, Math.min(2, (nextSpeed - speed) / seconds))
    const drag = 1.65 * nextSpeed + 0.45 * drop
    previousAngle = angle
    velocity += (drag + 0.65 * inertia - (9.81 * Math.sin(angle)) / 0.59 - 4.3 * velocity) * seconds
    const next = angle + velocity * seconds
    angle = boundedSwing(next)
    if (angle !== next) velocity = 0
    previousTravel = forward
    previousHeight = level
    speed = nextSpeed
  }
  return angle + (previousAngle - angle) * (Math.ceil(sample) - sample)
}
