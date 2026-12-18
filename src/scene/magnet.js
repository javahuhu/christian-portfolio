import {
  BufferGeometry,
  Float32BufferAttribute,
  MeshBasicMaterial,
  Mesh,
  Vector3,
  CubicBezierCurve3,
  DoubleSide,
  SpriteMaterial,
  Sprite,
  CanvasTexture,
} from 'three'
import { smooth } from './assembly.js'

export function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [stop, color] of [
    [0, '#fff'],
    [0.12, '#fff'],
    [0.29, '#e4cdffb0'],
    [0.62, '#bc92ff4f'],
    [1, '#b391ff00'],
  ])
    gradient.addColorStop(stop, color)
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  return new CanvasTexture(canvas)
}

// The glow, thread and secondary filament share one cubic path and fixed buffers.
export function magneticString(scene, texture, index) {
  const steps = 40
  const curve = new CubicBezierCurve3()
  const p = new Vector3(),
    dir = new Vector3()
  const pulse = new Sprite(
    new SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: false }),
  )
  scene.add(pulse)
  const ribbons = [0, 1, 2].map((layer) => {
    const geo = new BufferGeometry()
    const positions = new Float32BufferAttribute(new Float32Array((steps + 1) * 6), 3)
    geo.setAttribute('position', positions)
    const indices = []
    for (let i = 0; i < steps * 2; i += 2) indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3)
    geo.setIndex(indices)
    const material = new MeshBasicMaterial({
      color: layer ? 0xffffff : 0xa677ff,
      transparent: true,
      side: DoubleSide,
      depthWrite: false,
    })
    const mesh = new Mesh(geo, material)
    mesh.frustumCulled = false
    scene.add(mesh)
    return { material, mesh, positions }
  })
  function update(start, end, local, progress, time, still, scale) {
    const intro = (1 - smooth(progress, 0, 0.13)) * 0.75
    const active = smooth(local, 0, 0.045) * (1 - smooth(local, 0.77, 0.94))
    const light = still ? 0 : Math.max(intro, active)
    pulse.visible = !still && local > 0 && local < 1
    for (const { mesh } of ribbons) mesh.visible = light > 0.001
    if (!pulse.visible && light < 0.001) return
    const reach = Math.max(intro > 0 ? 1 : 0, smooth(local, 0, 0.18))
    const swing =
      (index % 2 ? -1 : 1) *
      Math.min(22, start.distanceTo(end) * 0.58) *
      (1 + 0.13 * Math.sin(time * 2 + index))
    curve.v0.copy(start)
    curve.v1.copy(start).lerp(end, 0.44)
    curve.v2.copy(start).lerp(end, 0.68)
    // Bend across the projected socket axis, including vertical neck and ankle pulls.
    dir.subVectors(end, start)
    dir.z = 0
    dir.normalize()
    curve.v1.x -= dir.y * swing
    curve.v1.y += dir.x * swing
    curve.v2.x += dir.y * swing * 0.42
    curve.v2.y -= dir.x * swing * 0.42
    curve.v1.z += 4
    curve.v3.copy(end)
    if (pulse.visible) {
      curve.getPoint(reach, pulse.position)
      pulse.position.z += 2
      pulse.material.opacity = smooth(local, 0, 0.075) * (1 - smooth(local, 0.89, 1))
      pulse.scale.setScalar(11 + 3 * Math.sin(5 * time) + 18 * smooth(local, 0.77, 0.93))
    }
    if (!light) return
    for (let i = 0; i <= steps; i++) {
      const t = (i * reach) / steps
      curve.getPoint(t, p)
      curve.getTangent(t, dir)
      for (let j = 0; j < ribbons.length; j++) {
        const { positions } = ribbons[j]
        const width = ((j === 2 ? 0.55 : j === 1 ? 0.72 : 4.6) * (1 + active * 0.6)) / scale
        const offset = j === 2 ? Math.sin((i * Math.PI) / steps) * swing * 0.48 : 0
        const x = p.x - dir.y * offset,
          y = p.y + dir.x * offset
        positions.setXYZ(i * 2, x - dir.y * width, y + dir.x * width, p.z)
        positions.setXYZ(i * 2 + 1, x + dir.y * width, y - dir.x * width, p.z)
      }
    }
    ribbons.forEach(({ positions, material }, i) => {
      positions.needsUpdate = true
      material.opacity = light * (i === 2 ? 0.67 * active : i ? 0.97 : 0.19)
    })
  }
  return update
}
