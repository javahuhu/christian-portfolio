import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { Quaternion, Scene, Vector2, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { rig, createBodyPart } from '../src/scene/assembly.js'
import { magneticString } from '../src/scene/magnet.js'

const bytes = await readFile('public/models/built.glb')
const { scene } = await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
  '',
)
const parts = Object.keys(rig).map((key, i) => createBodyPart(scene, key, i))
const center = new Vector3(0, 115, 0)
function pose(progress, time = 0, still = false) {
  return parts.map((part) => {
    part.pose({
      progress,
      time,
      still,
      frame: { width: 1440, height: 900 },
      center,
      scale: 4,
      yaw: new Quaternion(),
      look: new Vector2(),
    })
    return part.node.position.clone()
  })
}
test('Every loose part keeps moving, locks exactly at bind, and reverses', () => {
  for (const p of [0, 0.22, 0.391, 0.555, 0.66, 0.735, 0.812, 0.86, 1]) {
    const before = pose(p, 0),
      after = pose(p, 1.92)
    parts.forEach(({ node, config, name }, i) => {
      if (p < config.start || p === 0) assert.ok(after[i].distanceTo(before[i]) > 0.05, name)
      if (p >= config.end) {
        assert.ok(after[i].distanceTo(new Vector3(...node.userData.bind)) < 1e-6, name)
        assert.ok(before[i].equals(after[i]))
        assert.equal(node.scale.x, 1)
      }
    })
    pose(1)
    pose(0.02)
    assert.deepEqual(pose(p, 0), before)
    assert.deepEqual(pose(p, 0, true), pose(p, 10, true))
  }
})
test('Growing, taut and released strands track both endpoints', () => {
  const stage = new Scene()
  const update = magneticString(stage, null, 1)
  const ribbon = stage.children.at(-1)
  const positions = ribbon.geometry.attributes.position
  function midpoint(i) {
    return new Vector3()
      .fromBufferAttribute(positions, i)
      .lerp(new Vector3().fromBufferAttribute(positions, i + 1), 0.5)
  }
  for (const part of parts.slice(1)) {
    for (const t of [0, 0.09, 0.18, 0.5, 0.73, 0.98, 1, 0.43]) {
      const { start, end } = part.config
      const p = start + t * (end - start)
      pose(p, 1.3)
      update(part.target, part.node.position, t, p, 1.3, false, 4)
      if (t === 0 || t >= 0.94) assert.equal(ribbon.visible, false)
      else {
        assert.ok(ribbon.visible)
        assert.ok(midpoint(0).distanceTo(part.target) < 1e-4)
        const remaining = midpoint(positions.count - 2).distanceTo(part.node.position)
        assert.ok(t < 0.18 ? remaining > 1 : remaining < 1e-4, part.name)
      }
    }
  }
})
