import { walkingHips, crossingPose, crossingTracks, plantedLeg } from './crossing.js'
import { vec3 } from 'wgpu-matrix'
import { ground, joint, shadow } from './geometry.js'

const costumes = {
  angel: [0xffefd0, 0xfffcde, 0x502e34, 0xffb52e],
  joshua: [0xffe6b9, 0xc43828, 0xfff5dc, 0x305376],
  judge: [0x763e36, 0x187660, 0x422535, 0xe89c2b],
  woman: [0xc84431, 0x1397a3, 0x532837, 0xf5bd62],
  traveler: [0xcb8041, 0x8e3839, 0x43262e, 0xffbe66],
  elder: [0xe7be86, 0x555394, 0xdac6af, 0xeaa850],
  child: [0xf6ad32, 0xad4f32, 0x49253b, 0x55c5ab],
}
const skin = 0xd99165
const ink = 0x311f2b
function hairStyle({ oval, contour }, head, [, cloth, hair, trim], covered) {
  oval(head, [0, 0.047, -0.055], [0.149, 0.161, 0.132], hair)
  oval(head, [0, 0.122, -0.006], [0.147, 0.087, 0.155], covered ? cloth : hair)
  if (covered) {
    contour(
      head,
      [
        [0.068, 0.15, 0.152],
        [0.103, 0.155, 0.16],
        [0.159, 0.146, 0.146],
        [0.204, 0.105, 0.108],
        [0.23, 0, 0],
      ],
      cloth,
      18,
    )
    contour(
      head,
      [
        [0.081, 0.156, 0.159],
        [0.092, 0.157, 0.161],
      ],
      trim,
      18,
    )
  } else {
    for (let index = 0; index < 9; index++) {
      const angle = index * 0.39 - 1.56
      oval(
        head,
        [Math.sin(angle) * 0.113, 0.119 + 0.014 * Math.cos(angle * 5), Math.cos(angle) * 0.109],
        [0.048, 0.05, 0.05],
        hair,
        7,
      )
    }
  }
}
function chin(contour, head, hair, beard) {
  contour(
    head,
    [
      [-0.167, 0.022, 0.03, 0.067],
      [-0.145, 0.073, 0.085, 0.044],
      [-0.094, 0.109, 0.114, 0.021],
      [-0.027, 0.129, 0.135, 0.009],
      [0.025, 0.128, 0.131, 0.006],
      [0.085, 0.124, 0.128],
      [0.129, 0.105, 0.1],
      [0.16, 0, 0],
    ],
    skin,
    18,
  )
  if (beard)
    contour(
      head,
      [
        [-0.24, 0, 0, 0.108],
        [-0.202, 0.073, 0.066, 0.094],
        [-0.13, 0.113, 0.11, 0.041],
        [-0.087, 0.122, 0.113, 0.023],
      ],
      hair,
      16,
      0.059,
    )
}
function mouth({ oval }, head, sadness) {
  if (!sadness) return oval(head, [0, -0.093, 0.138], [0.037, 0.008, 0.01], 0x843d39, 10)
  for (let index = -3; index <= 3; index++) {
    const bend = index / 3
    const point = [0.034 * bend, -0.087 - 0.016 * sadness * bend ** 2, 0.142 - 0.006 * bend ** 2]
    const lip = joint(head, point, 0, 0.28 * bend, -0.78 * bend * sadness)
    oval(lip, [0, 0, 0], [0.014, 0.006, 0.007], ink, 8)
  }
}
function face(mesh, head, role, action, colors, progress, sadness = 0) {
  const [, cloth, hair] = colors
  const { oval, contour } = mesh
  const covered = role === 'woman' || role === 'traveler'
  chin(contour, head, hair, ['elder', 'joshua', 'judge'].includes(role))
  hairStyle(mesh, head, colors, covered)
  for (const sign of [-1, 1]) {
    oval(head, [sign * 0.127, -0.02, 0], [0.025, 0.046, 0.023], skin, 7)
    const cheek = joint(head, [sign * 0.053, 0.006, 0.13], 0, sign * 0.36)
    const brow = joint(cheek, [0, 0.029, 0], 0, 0, sign * (action === 'weep' ? -0.35 : 0.1 - 0.57 * sadness))
    oval(brow, [0, 0, 0], [0.039, 0.007, 0.01], hair, 7)
    oval(cheek, [0, 0.002, 0], [0.032, 0.014, 0.009], ink, 8)
    if (action !== 'rest') {
      oval(cheek, [0, -0.002, 0.003], [0.029, 0.011, 0.009], 0xffedce, 8)
      oval(cheek, [-sign * 0.006 * sadness, -0.001 * sadness, 0.01], [0.011, 0.013, 0.006], ink, 7)
    }
    if (action === 'weep')
      oval(cheek, [sign * 0.008, -0.023 - progress * 0.075, 0.005], [0.006, 0.013, 0.006], 0xade8ff, 6)
    const veil = joint(head, [sign * 0.134, 0.026, -0.036], 0.12, 0, sign * 0.16)
    if (covered)
      contour(
        veil,
        [
          [-0.42, 0.061, 0.142],
          [-0.24, 0.05, 0.121],
          [0, 0.034, 0.115],
          [0.105, 0.026, 0.072],
        ],
        cloth,
        12,
        0.11,
      )
    else oval(veil, [0, -0.016, -0.038], [0.036, role === 'angel' ? 0.194 : 0.086, 0.078], hair, 8)
  }
  contour(
    head,
    [
      [-0.062, 0, 0, 0.149],
      [-0.05, 0.024, 0.021, 0.153],
      [-0.029, 0.016, 0.024, 0.144],
      [0.03, 0.01, 0.01, 0.131],
    ],
    0xce8056,
    8,
  )
  mouth(mesh, head, sadness)
  if (role === 'angel') mesh.light = [...vec3.transformMat4([0, 0.025, 0], head), 0.91]
}
function arm(mesh, body, sign, angle, elbow, cloth, trim, wiping) {
  const upper = joint(body, [sign * 0.214, 0.535, 0], angle, 0, sign * 0.14)
  mesh.contour(
    upper,
    [
      [-0.31, 0.103, 0.112],
      [-0.19, 0.084, 0.093],
      [-0.045, 0.088, 0.096],
      [0.045, 0.063, 0.078],
      [0.084, 0, 0],
    ],
    cloth,
    14,
    0.075,
  )
  mesh.contour(
    upper,
    [
      [-0.306, 0.106, 0.114],
      [-0.287, 0.103, 0.112],
    ],
    trim,
    14,
    0.075,
  )
  const lower = joint(upper, [0, -0.294, 0], elbow, wiping ? -sign * 0.43 : 0, wiping ? -sign * 0.23 : 0)
  mesh.contour(
    lower,
    [
      [-0.302, 0.033, 0.036],
      [-0.21, 0.041, 0.045],
      [-0.071, 0.058, 0.06],
      [0.031, 0.055, 0.051],
    ],
    skin,
    10,
  )
  mesh.oval(lower, [0, -0.331, 0], [0.034, 0.073, 0.048], skin, 8)
  mesh.oval(lower, [-sign * 0.025, -0.325, 0.034], [0.019, 0.043, 0.019], skin, 7)
  for (let index = 0; index < 4; index++) {
    mesh.oval(
      lower,
      [0, -0.389, 0.028 - 0.019 * index],
      [0.015, 0.04 - Math.abs(1 - index) * 0.005, 0.011],
      skin,
      6,
    )
  }
}
function legs(mesh, hips, sign, stride, bend, robe, plant) {
  const thigh = joint(hips, [sign * 0.098, 0, 0], plant?.thigh ?? stride - bend * 0.38)
  mesh.contour(
    thigh,
    [
      [-0.42, 0.084, 0.092],
      [-0.16, 0.101, 0.118],
      [0, 0.096, 0.105],
    ],
    robe,
    10,
  )
  const knee = joint(thigh, [0, -0.39, 0], plant?.knee ?? Math.max(0, -stride) * 0.65 + bend * 1.89)
  mesh.contour(
    knee,
    [
      [-0.34, 0.04, 0.05],
      [-0.15, 0.064, 0.067],
      [-0.04, 0.061, 0.062],
      [0.03, 0.059, 0.067],
    ],
    skin,
    10,
  )
  const foot = joint(knee, [0, -0.315, 0], plant?.ankle ?? -stride)
  mesh.oval(foot, [0, 0.002, 0.048], [0.064, 0.051, 0.121], skin)
  mesh.oval(foot, [0, -0.042, 0.05], [0.073, 0.022, 0.136], 0x4e2c32)
  mesh.oval(foot, [0, 0.018, 0.062], [0.068, 0.043, 0.034], 0x7d4931)
}

function pose(action, progress) {
  const ease = progress * progress * (3 - 2 * progress)
  const approach = action === 'approach'
  const walking = ['walk', 'guide', 'flee'].includes(action)
  const phase = approach ? Math.min(progress * 1.9, 1) : progress
  const step = phase * phase * (3 - 2 * phase)
  const stride = walking || approach ? Math.sin(step * Math.PI * (approach ? 2 : 6)) * 0.29 : 0
  const bend = action === 'kneel' ? ease : 0
  const lean = action === 'bow' ? ease * 0.95 : action === 'weep' ? 0.23 + ease * 0.16 : bend * 0.32
  const reach = approach ? Math.max(0, 2 * ease - 1) : action === 'call' || action === 'guide' ? ease : 0
  return {
    stride,
    bend,
    lean,
    reach,
    travel: approach ? (step - 1) * 0.69 : walking ? step * 1.6 : 0,
    turn: action === 'turn' ? ease * 1.65 : approach ? ease * 0.67 : 0,
  }
}
function dress(mesh, hips, body, colors, role, flutter, bend, stride) {
  const [robe, cloth, , trim] = colors
  const { contour } = mesh
  const hem = role === 'angel' || role === 'woman' ? -0.64 : -0.46
  const length = hem + 0.24 * bend
  const width = 0.214 + Math.abs(stride) * 0.35 + bend * 0.09
  contour(
    hips,
    [
      [length, 0.266, width],
      [length + 0.055, 0.262, width],
      [-0.2, 0.219, 0.172],
      [0.065, 0.169, 0.138],
    ],
    robe,
    22,
    0.074,
  )
  contour(
    hips,
    [
      [length + 0.022, 0.27, width + 0.004],
      [length + 0.038, 0.269, width + 0.004],
    ],
    trim,
    22,
    0.074,
  )
  contour(
    body,
    [
      [-0.054, 0.182, 0.148],
      [0.108, 0.163, 0.133],
      [0.32, 0.196, 0.146],
      [0.496, 0.234, 0.15],
      [0.565, 0.256, 0.124],
      [0.616, 0.159, 0.108],
      [0.64, 0.077, 0.081],
    ],
    robe,
    18,
    0.043,
  )
  contour(
    body,
    [
      [0.04, 0.182, 0.15],
      [0.096, 0.18, 0.148],
    ],
    0x693533,
    16,
  )
  contour(
    body,
    [
      [0.08, 0.182, 0.15],
      [0.091, 0.182, 0.15],
    ],
    trim,
    16,
  )
  accessories(mesh, body, role, cloth, trim, flutter)
}
function accessories({ contour, oval }, body, role, cloth, trim, flutter) {
  const cape = joint(body, [0, 0.53, -0.115], 0.148 + flutter)
  contour(
    cape,
    [
      [-1.056, 0.314, 0.085],
      [-0.6, 0.274, 0.086],
      [0, 0.254, 0.096],
      [0.066, 0.136, 0.04],
    ],
    cloth,
    18,
    0.15,
  )
  contour(
    cape,
    [
      [-1.045, 0.319, 0.09],
      [-1.026, 0.317, 0.09],
    ],
    trim,
    18,
    0.15,
  )
  const sash = joint(body, [0, 0.343, 0.142], 0, 0, -0.568)
  oval(sash, [0, 0, 0], [0.067, 0.33, 0.041], role === 'angel' ? trim : cloth)
  oval(body, [0.116, 0.533, 0.16], [0.05, 0.052, 0.019], trim)
  oval(body, [0.116, 0.533, 0.18], [0.027, 0.028, 0.011], 0x166875)
}

export function actor(
  mesh,
  { role, east, depth, yaw, action },
  progress,
  { index = 0, glance, height, scripted } = {},
) {
  const colors = costumes[role]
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
  const hips = resting
    ? joint(base, [0, 0.205, 0.79], -Math.PI / 2)
    : joint(base, [
        0,
        scripted?.hips ?? (height ? walkingHips(stride) : 0.77 - 0.325 * bend - 0.36 * stride ** 2),
        0,
      ])
  const body = joint(hips, [0, 0, 0], lean, stride * 0.25)
  dress(mesh, hips, body, colors, role, 0.06 * Math.sin(progress * 13), bend, stride)
  for (const sign of [-1, 1]) {
    const plant = height ? plantedLeg(height, hips, scale, phase, sign) : scripted?.leg(sign)
    legs(mesh, hips, sign, sign * stride, bend, colors[0], plant)
    const raised = action === 'weep' || (sign === 1 && reach > 0)
    const lift = action === 'weep' ? 0.88 + Math.sin(progress * Math.PI) * 0.44 : reach * 1.33
    arm(
      mesh,
      body,
      sign,
      scripted?.arm(sign) ?? (raised ? -lift : -sign * stride - 0.09),
      scripted?.elbow ?? (action === 'weep' ? -2.04 : raised ? -0.49 : -0.27),
      colors[0],
      colors[3],
      action === 'weep',
    )
  }
  mesh.oval(body, [0, 0.667, 0], [0.08, 0.163, 0.079], skin)
  const head = joint(
    body,
    [0, 0.807, 0.023],
    scripted?.pitch ?? lean * 0.43,
    (action === 'watch' ? 0.52 * Math.sin(progress * 3) : -0.16 * reach) +
      (glance?.index === index ? glance.angle : 0),
  )
  face(mesh, head, role, action, colors, progress, scripted?.sadness)
  if (resting || scripted) return
  const chest = vec3.transformMat4([0, 0.36, 0], body)
  mesh.blockers.push([...chest, 0.29 * scale])
  mesh.targets.push(
    { index, center: chest, radius: 0.33 * scale },
    { index, center: vec3.transformMat4([0, 0.025, 0], head), radius: 0.21 * scale },
  )
}
