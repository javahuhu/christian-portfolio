import {
  DirectionalLight,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
} from 'three'

export function lightStudio(scene) {
  scene.add(new HemisphereLight(0xfffaff, 0xc1b1dc, 1.7))
  for (const [color, strength, x, y, z] of [
    [0xffefe8, 2.05, -5, 8, 6],
    [0xd4daff, 0.8, 5, 2, 4],
    [0xe0d2ff, 3.5, 4, 4, -4],
    [0xfffbff, 2.3, -5, 3, -3],
  ]) {
    const light = new DirectionalLight(color, strength)
    light.position.set(x, y, z)
    scene.add(light)
  }
}

// A few polished fragments echo the suit as the opening view disperses.
export function fragments(scene) {
  const facets = [
    [0.33, 0.2, 3.6],
    [0.598, 0.15, 2.6],
    [0.538, 0.316, 2],
    [0.748, 0.285, 1.5],
    [0.923, 0.484, 4],
    [0.775, 0.753, 2.8],
    [0.4, 0.841, 3.3],
    [0.605, 0.756, 1.8],
  ]
  const geo = new IcosahedronGeometry(1)
  const material = new MeshStandardMaterial({
    color: 0xd5cfee,
    metalness: 0.3,
    roughness: 0.48,
    flatShading: true,
  })
  const chips = new InstancedMesh(geo, material, facets.length)
  const pose = new Object3D()
  chips.frustumCulled = false
  scene.add(chips)
  return (time, halfW, halfH, weight) => {
    chips.visible = weight > 0
    if (!chips.visible) return
    facets.forEach(([x, y, r], i) => {
      pose.position.set((2 * x - 1) * halfW, (1 - 2 * y) * halfH + Math.sin(time + i * 3) * 1.75, -40)
      pose.rotation.set(i * 0.6, 0.24 * Math.cos(time * 0.5 + i), 0.6 + 0.21 * Math.sin(i + time * 0.47))
      pose.scale.set(1.58, 0.86, 1).multiplyScalar(r * weight)
      pose.updateMatrix()
      chips.setMatrixAt(i, pose.matrix)
    })
    chips.instanceMatrix.needsUpdate = true
  }
}
