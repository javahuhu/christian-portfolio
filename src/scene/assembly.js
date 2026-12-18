import { Euler, MathUtils, Quaternion, Vector3 } from 'three'

export const smooth = MathUtils.smoothstep
const { lerp, clamp } = MathUtils
const { sin, cos, PI } = Math

// Socket offsets are relative to the parent's bind pivot. Exploded poses use viewport fractions.
export const rig = {
  Core: { start: 0, end: 0.15, hero: [0.62, 0.44, 0], turn: [0.05, 0.22, -0.08] },
  Head: {
    parent: 'Core',
    start: 0.14,
    end: 0.3,
    hero: [0.67, 0.275, 9],
    drift: [0.48, 0.268],
    turn: [-0.22, 0.34, -0.1],
  },
  Arm_R: {
    parent: 'Core',
    start: 0.3,
    end: 0.48,
    hero: [0.491, 0.392, 5],
    drift: [0.353, 0.534],
    turn: [0.18, -0.59, -0.91],
  },
  Arm_L: {
    parent: 'Core',
    start: 0.48,
    end: 0.64,
    hero: [0.76, 0.385, -4],
    drift: [0.573, 0.442],
    turn: [0.12, 0.42, 0.81],
  },
  Pelvis: {
    parent: 'Core',
    start: 0.64,
    end: 0.71,
    hero: [0.622, 0.622, -7],
    drift: [0.45, 0.54],
    turn: [0.12, -0.16, 0.06],
  },
  Leg_R: {
    parent: 'Pelvis',
    start: 0.682,
    end: 0.763,
    hero: [0.562, 0.61, 6],
    drift: [0.41, 0.616],
    turn: [0.23, -0.25, -0.32],
  },
  Leg_L: {
    parent: 'Pelvis',
    start: 0.717,
    end: 0.8,
    hero: [0.684, 0.613, -6],
    drift: [0.525, 0.607],
    turn: [-0.14, 0.16, 0.31],
  },
  Foot_R: {
    parent: 'Leg_R',
    start: 0.766,
    end: 0.836,
    hero: [0.5, 0.811, 9],
    drift: [0.356, 0.845],
    turn: [0.07, -0.83, -0.13],
  },
  Foot_L: {
    parent: 'Leg_L',
    start: 0.8,
    end: 0.86,
    hero: [0.73, 0.811, 1],
    drift: [0.564, 0.839],
    turn: [0.02, 0.38, 0.13],
  },
}

export function progressOf(progress, { start, end }) {
  return clamp((progress - start) / (end - start), 0, 1)
}

export function createBodyPart(model, name, index) {
  const node = model.getObjectByName(name)
  const config = rig[name]
  const parent = config.parent && model.getObjectByName(config.parent)
  const socket = node.position.clone()
  if (parent) socket.sub(parent.position)
  const target = new Vector3(),
    scatter = new Vector3()
  const rest = new Quaternion(),
    float = new Quaternion(),
    euler = new Euler()
  const phase = index * 2.38
  const elbow = node.getObjectByName(name.replace('Arm', 'Forearm'))
  const side = name.endsWith('R') ? -1 : 1
  const isArm = name.startsWith('Arm')
  const isHead = name === 'Head'
  const isLeg = name.startsWith('Leg')
  const { hero, drift = hero, turn } = config

  function pose({ progress, time, still, frame, center, scale, yaw, look }) {
    const local = progressOf(progress, config)
    const lock = smooth(local, 0.18, 0.94)
    const loose = 1 - lock
    const move = smooth(progress, 0.018, 0.165)
    if (parent) {
      target
        .copy(socket)
        .multiplyScalar(parent.scale.x)
        .applyQuaternion(parent.quaternion)
        .add(parent.position)
    } else {
      target.copy(center)
    }
    const wave = time * (1.05 + index * 0.066) + phase
    const bob = still ? 0 : loose
    const bend = sin(PI * lock) ** 2
    const dx = (isArm ? side * 4 : side * 2) * bend
    const startX = frame.compact ? 0.5 + (hero[0] - 0.62) * 1.54 : hero[0]
    const driftX = frame.compact ? 0.5 + (drift[0] - 0.46) * (isArm ? 2.75 : 1.76) : drift[0]
    const x = lerp(startX, driftX, move)
    const y = lerp(hero[1], drift[1], move)
    scatter.set(((x - 0.5) * frame.width) / scale, ((0.5 - y) * frame.height) / scale, hero[2])
    node.position.copy(scatter).lerp(target, lock)
    node.position.x += dx + 1.5 * cos(wave * 0.82) * bob
    node.position.y += (2.1 + (index % 3) * 0.53) * sin(wave) * bob + bend * 5
    node.position.z += 2 * sin(wave * 0.73) * bob + bend * 9
    const size = isArm ? 0.76 : isLeg ? 0.52 : name === 'Pelvis' ? 0.66 : 1
    node.scale.setScalar(lerp(size, 1, lock))
    float.setFromEuler(
      euler.set(
        turn[0] + 0.06 * sin(wave * 0.8) * bob,
        turn[1] + 0.052 * cos(wave) * bob,
        turn[2] -
          (isArm ? side * 0.56 * move : isLeg ? side * 0.21 * move : 0) +
          0.06 * sin(wave * 0.9) * bob,
      ),
    )
    rest.setFromEuler(
      euler.set(isHead ? -0.22 + look.y : 0, isHead ? 0.24 + look.x : 0, isHead ? -0.055 : 0),
    )
    node.quaternion.copy(float).slerp(rest, lock).premultiply(yaw)
    if (isArm) elbow.rotation.z = -side * loose * (0.35 + move * 0.47)
    return local
  }
  return { name, node, target, pose, config }
}
