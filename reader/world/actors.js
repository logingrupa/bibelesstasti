import { dress, sleeve, garment } from './garments.js'
import { wardrobe } from './atlas.js'
import { actionDuration, easeBetween } from './timing.js'
import { boundedSwing, capeSwing } from './cloth.js'
import { crossingTravel, walkingHips, crossingPose, crossingTracks, plantedLeg } from './crossing.js'
import { vec3 } from 'wgpu-matrix'
import { ground, joint, shadow } from './geometry.js'

function face(mesh, head, { draw, role }, action, progress, sadness = 0) {
  const closed = action === 'weep' || action === 'rest'
  for (const sign of [-1, 1]) {
    draw(mesh, head, closed ? 'closed' : 'head', sign, sadness)
    draw(mesh, head, 'hair', sign)
    if (action === 'weep') {
      const depth = role === 'woman' ? 0.123 + 0.005 * Math.sin(Math.PI * progress) : 0.131
      mesh.oval(head, [sign * 0.046, -0.014 - progress * 0.061, depth], [0.0035, 0.007, 0.0035], 0xade8ff, 5)
    }
  }
  if (role === 'angel') mesh.light = [...vec3.transformMat4([0, 0.025, 0], head), 0.91]
}
function arm(mesh, body, sign, angle, elbow, outfit, wiping) {
  const upper = joint(body, [sign * 0.214, 0.535, 0], angle, 0, sign * 0.14)
  sleeve(mesh, upper, outfit, wiping)
  const roll = outfit.role === 'woman' ? 0.25 : 0.19
  const lower = joint(upper, [0, -0.294, 0], elbow, wiping ? -sign * 0.39 : 0, wiping ? -sign * roll : 0)
  outfit.draw(mesh, lower, 'arm', sign)
}
const soleCenter = [0, -0.055, 0.058]
const soleSize = [0.12, 0.022, 0.258]
function kneelingLeg(bend, hipsHeight) {
  const thigh = -0.38 * bend
  const pitch = 0.75 * bend
  const toe = soleCenter[2] + soleSize[2] / 2
  const heel = soleSize[1] / 2 - soleCenter[1]
  const ankleHeight = heel * Math.cos(pitch) + toe * Math.sin(pitch) + 0.006 * bend
  const drop = hipsHeight - 0.39 * Math.cos(thigh) - ankleHeight
  const shin = Math.acos(Math.max(-1, Math.min(1, drop / 0.315)))
  return { thigh, knee: shin - thigh, ankle: pitch - shin }
}
function legs(mesh, hips, sign, stride, { surface, draw }, plant) {
  const thigh = joint(hips, [sign * 0.098, 0, 0], plant?.thigh ?? stride)
  garment(
    mesh,
    thigh,
    [
      [-0.42, 0.084, 0.092],
      [-0.16, 0.101, 0.118],
      [0, 0.096, 0.105],
    ],
    surface.robe,
    10,
  )
  const knee = joint(thigh, [0, -0.39, 0], plant?.knee ?? Math.max(0, -stride) * 0.65)
  draw(mesh, knee, 'shin', sign)
  const foot = joint(knee, [0, -0.315, 0], plant?.ankle ?? -stride)
  draw(mesh, foot, 'foot', sign)
  mesh.shape(foot, soleCenter, soleSize, 0x4e2c32)
  mesh.shape(foot, [0, -0.019, 0.084], [0.104, 0.057, 0.024], 0x7d4931)
}
const walkingActions = new Set(['walk', 'guide', 'flee'])
function poseTravel(action, progress) {
  if (action === 'approach') return (easeBetween(progress, 0, 1 / 1.9) - 1) * 0.69
  return walkingActions.has(action) ? easeBetween(progress, 0, 1) * 1.6 : 0
}
function swingFor(action, progress, height, scripted) {
  if (scripted) return boundedSwing(scripted.swing)
  if (height) return capeSwing(progress, actionDuration('crossing'), crossingTravel)
  if (action !== 'approach' && !walkingActions.has(action)) return 0
  return capeSwing(progress, actionDuration(), (phase) => poseTravel(action, phase))
}
function pose(action, progress) {
  const ease = easeBetween(progress, 0, 1)
  const approach = action === 'approach'
  const walking = walkingActions.has(action)
  const travel = poseTravel(action, progress)
  const step = approach ? travel / 0.69 + 1 : ease
  const stride = walking || approach ? Math.sin(step * Math.PI * (approach ? 2 : 6)) * 0.29 : 0
  const bend = action === 'kneel' ? ease : 0
  const lean = action === 'bow' ? ease * 0.95 : action === 'weep' ? 0.23 + ease * 0.16 : bend * 0.32
  const reach = approach ? Math.max(0, 2 * ease - 1) : action === 'call' || action === 'guide' ? ease : 0
  return {
    stride,
    bend,
    lean,
    reach,
    travel,
    turn: action === 'turn' ? ease * 1.65 : approach ? ease * 0.67 : 0,
  }
}
export function actor(
  mesh,
  { role, east, depth, yaw, action },
  progress,
  { index = 0, glance, height, scripted } = {},
) {
  const outfit = wardrobe(mesh.people, role)
  const scale = role === 'child' ? 0.64 : 1
  const { stride, bend, lean, reach, travel, turn, phase } =
    scripted ?? (height ? crossingPose(progress, scale) : pose(action, progress))
  const lateral = east + Math.sin(yaw) * travel
  const forward = depth + Math.cos(yaw) * travel
  const base = joint(ground, [lateral, height?.(lateral, forward) ?? 0, forward], 0, yaw + turn)
  for (let column = 0; column < 12; column++) base[column] *= scale
  if (height) crossingTracks(mesh, height, base, phase, scale)
  else if (!scripted) shadow(mesh, base, 1.02)
  const resting = action === 'rest'
  const hipsHeight =
    scripted?.hips ?? (height ? walkingHips(stride) : 0.771 - 0.326 * bend - 0.36 * stride ** 2)
  const hips = resting ? joint(base, [0, 0.205, 0.79], -Math.PI / 2) : joint(base, [0, hipsHeight, 0])
  const body = joint(hips, [0, 0, 0], lean, stride * 0.25)
  dress(mesh, hips, body, outfit, {
    stride,
    bend,
    hipsHeight,
    resting,
    seated: scripted?.seated,
    floor: Number.isFinite(scripted?.floor) ? (scripted.floor - base[13]) / scale : 0,
    swing: swingFor(action, progress, height, scripted),
  })
  const kneeling = action === 'kneel' ? kneelingLeg(bend, hipsHeight) : undefined
  for (const sign of [-1, 1]) {
    const plant = height ? plantedLeg(height, hips, scale, phase, sign) : (scripted?.leg(sign) ?? kneeling)
    legs(mesh, hips, sign, sign * stride, outfit, plant)
    const raised = action === 'weep' || (sign === 1 && reach > 0)
    const lift = action === 'weep' ? 0.88 + Math.sin(progress * Math.PI) * 0.44 : reach * 1.33
    arm(
      mesh,
      body,
      sign,
      scripted?.arm(sign) ?? (raised ? -lift : -sign * stride - 0.09),
      scripted?.elbow ?? (action === 'weep' ? -2.035 : raised ? -0.49 : -0.27),
      outfit,
      action === 'weep',
    )
  }
  const head = joint(
    body,
    [0, 0.807, 0.023],
    scripted?.pitch ?? lean * 0.43,
    (action === 'watch' ? 0.52 * Math.sin(progress * 3) : -0.16 * reach) +
      (glance?.index === index ? glance.angle : 0),
  )
  face(mesh, head, outfit, action, progress, scripted?.sadness)
  if (resting || scripted) return
  const chest = vec3.transformMat4([0, 0.36, 0], body)
  mesh.blockers.push([...chest, 0.29 * scale])
  mesh.targets.push(
    { index, center: chest, radius: 0.33 * scale },
    { index, center: vec3.transformMat4([0, 0.025, 0], head), radius: 0.21 * scale },
  )
}
