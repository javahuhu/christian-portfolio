import {
  Color,
  MathUtils,
  Mesh,
  OrthographicCamera,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { createBodyPart, rig, smooth } from './assembly'
import { glowTexture, magneticString } from './magnet'
import { fragments, lightStudio } from './studio'

const { damp, clamp } = MathUtils
const up = new Vector3(0, 1, 0)
const accent = new Color(0x8942f5)
const px = (v) => v.toFixed(2) + 'px'
const keys = Object.keys(rig)
const anchors = {
  Head: [-13, 20, 2],
  Core: [-10, 9, 8],
  Arm_R: [-9, -23, 0],
  Arm_L: [7, -10, 0],
  Leg_R: [-6, -32, 2],
  Leg_L: [4, -23, 4],
  Foot_L: [5, -2, 5],
}
// Labels drift around stable screen positions. Only the string tips inherit the character pose.
const labelY = {
  Head: 0.18,
  Core: 0.35,
  Arm_R: 0.55,
  Arm_L: 0.35,
  Leg_R: 0.76,
  Leg_L: 0.705,
  Foot_L: 0.86,
}

function threadPath(edge, top, x, y, phase) {
  const dx = x - edge
  const dy = y - top
  const bend = Math.min(0.27, 19 / Math.hypot(dx, dy)) * (1 + 0.23 * Math.sin(phase))
  // Reflect the first control point at the midpoint to draw a continuous S curve.
  const cx = dx * 0.25 - dy * bend
  const cy = dy * 0.25 + dx * bend
  return `M${edge} ${top} q${cx} ${cy} ${dx / 2} ${dy / 2} T${x} ${y}`
}

const moduleOf = (name) => (name === 'Foot_R' ? 'Foot_L' : name === 'Pelvis' ? 'Core' : name)

function dispose(scene) {
  const resources = new Set()
  scene.traverse(({ geometry, material }) => {
    if (geometry) resources.add(geometry)
    if (material) resources.add(material)
    if (material?.map) resources.add(material.map)
  })
  for (const resource of resources) resource.dispose()
}

function ghostLowerBody(model) {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { opacity: { value: 0 } },
    vertexShader: `varying float edge;
      void main(){
        edge=pow(1.0-abs(normalize(normalMatrix*normal).z),3.0);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `varying float edge;
      uniform float opacity;
      void main(){gl_FragColor=vec4(1.,1.,1.,opacity*(.04+edge*.78));}`,
  })
  const ghosts = []
  const main = model.getObjectByName('Core')
  for (const name of ['Pelvis', 'Leg_R', 'Leg_L', 'Foot_R', 'Foot_L']) {
    const node = model.getObjectByName(name)
    const ghost = node.clone()
    ghost.position.sub(main.position)
    ghost.traverse((child) => {
      if (child.isMesh) child.material = material
    })
    ghosts.push(ghost)
  }
  return { ghosts, material }
}

export async function mountScene(canvas, state, signal) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!gl) throw new Error('No WebGL 2')
  const { scene: model } = await new GLTFLoader().loadAsync('/models/built.glb')
  if (signal.aborted) return dispose(model)
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 1000)
  camera.position.z = 400
  const texture = glowTexture()
  lightStudio(scene)
  const drift = fragments(scene)
  scene.add(model)
  const { ghosts, material: ghostMaterial } = ghostLowerBody(model)
  const parts = keys.map((name, i) => {
    const part = createBodyPart(model, name, i)
    const materials = new Map()
    part.node.traverse((mesh) => {
      if (!mesh.isMesh) return
      mesh.userData.module = moduleOf(name)
      if (!materials.has(mesh.material)) materials.set(mesh.material, mesh.material.clone())
      mesh.material = materials.get(mesh.material)
    })
    part.materials = materials
    if (i) part.tether = magneticString(scene, texture, i)
    return part
  })
  const bodies = Object.fromEntries(parts.map(({ name, node }) => [name, node]))
  const core = bodies.Core
  core.add(...ghosts)
  const eyes = model.getObjectByName('Eyes')
  const glow = new Sprite(
    new SpriteMaterial({ map: texture, depthWrite: false, transparent: true, opacity: 0.64 }),
  )
  glow.position.set(0, 9, 17)
  glow.scale.setScalar(26)
  core.add(glow)

  const viewport = canvas.parentElement
  const floor = viewport.querySelector('.floor')
  const shadows = viewport.querySelector('.shadows')
  const tags = Array.from(viewport.querySelectorAll('[data-joint]'), (element) => {
    const name = element.dataset.joint
    return {
      element,
      name,
      node: bodies[name],
      offset: new Vector3(...anchors[name]),
      thread: element.dataset.hotspot && viewport.querySelector('[data-thread="' + name + '"]'),
      phase: keys.indexOf(name) * 2.4,
    }
  })
  const frame = { width: 0, height: 0, compact: false }
  const center = new Vector3(),
    point = new Vector3(),
    yaw = new Quaternion()
  const pointer = new Vector2(),
    ray = new Raycaster(),
    look = new Vector2()
  const pose = { frame, center, yaw, look }
  const meshes = []
  model.traverse((m) => {
    if (m instanceof Mesh && m.userData.module) meshes.push(m)
  })
  let last = 0,
    focus = 0,
    focusY = 0,
    previous = null,
    down,
    hovered = null,
    dirty = true,
    slow = 0
  const resize = new ResizeObserver(() => {
    frame.width = viewport.clientWidth
    frame.height = viewport.clientHeight
    frame.compact = window.matchMedia(
      '(max-width: 960px) and (orientation:portrait), (max-width: 700px)',
    ).matches
    renderer.setPixelRatio(Math.min(devicePixelRatio, frame.compact ? 1.4 : 1.75))
    renderer.setSize(frame.width, frame.height, false)
    dirty = true
  })
  resize.observe(viewport)

  function hit(event) {
    const rect = canvas.getBoundingClientRect()
    pointer.set(
      (2 * (event.clientX - rect.left)) / rect.width - 1,
      1 - (2 * (event.clientY - rect.top)) / rect.height,
    )
    if (state.progress < 0.86) return null
    ray.setFromCamera(pointer, camera)
    return ray.intersectObjects(meshes, false)[0]?.object.userData.module || null
  }
  function hover(name) {
    hovered = name
    canvas.style.cursor = name ? 'pointer' : ''
    viewport.dataset.hover = name || ''
  }
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'touch') hover(hit(e))
    },
    { signal },
  )
  canvas.addEventListener(
    'pointerleave',
    () => {
      hover(null)
      pointer.set(0, 0)
    },
    { signal },
  )
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      down = [e.clientX, e.clientY]
    },
    { signal },
  )
  canvas.addEventListener(
    'pointercancel',
    () => {
      down = null
    },
    { signal },
  )
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (
        down &&
        e.button === 0 &&
        Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7 &&
        state.progress >= 0.86
      )
        state.select(hit(e))
      down = null
    },
    { signal },
  )
  canvas.addEventListener('webglcontextlost', state.fallback, { signal })
  document.addEventListener(
    'visibilitychange',
    () => {
      last = 0
      dirty = true
    },
    { signal },
  )
  signal.addEventListener(
    'abort',
    () => {
      resize.disconnect()
      renderer.setAnimationLoop(null)
      dispose(scene)
      renderer.dispose()
    },
    { once: true },
  )

  function render(ms) {
    if (document.hidden || !frame.width || !frame.height) return
    const { still, selected, progress } = state
    const currentHover = state.hover || hovered
    if (
      still &&
      pose.still &&
      !dirty &&
      previous === progress &&
      pose.selected === selected &&
      pose.hover === currentHover
    )
      return
    dirty = false
    previous = progress
    pose.selected = selected
    pose.hover = currentHover
    const delta = last ? (ms - last) * 0.001 : 0
    last = ms
    if (!still && delta > 0.075) {
      if (++slow === 18) renderer.setPixelRatio(1)
      if (slow > 60 && delta > 0.13) return state.fallback()
    } else slow = Math.max(0, slow - 1)
    const time = still ? 0 : ms * 0.001
    const { width, height, compact } = frame
    const built = progress >= 0.86
    if (!built && hovered) hover(null)
    if (!built) state.hover = null
    const move = smooth(progress, 0.01, 0.17)
    const finish = smooth(progress, 0.77, 0.86)
    const breath = still ? 0 : Math.sin(time * 1.6) * finish
    const active = selected && built
    const goal = active ? 1 : 0
    focus = still || !built ? goal : damp(focus, goal, 8, delta)
    const shift = active ? (bodies[selected].userData.bind[1] - 90) * 0.038 : 0
    focusY = still || !built ? shift : damp(focusY, shift, 8, delta)
    const baseScale = Math.min((height * 0.78) / 184, width / (compact ? 206 : 326))
    const scale = baseScale * (1 + 0.047 * focus)
    const halfW = width / scale / 2,
      halfH = height / scale / 2
    const cx = compact ? 0.5 : 0.463 + 0.013 * finish
    center.set((cx - 0.5) * 2 * halfW, 23 - 0.039 * 2 * halfH - focusY + 0.43 * breath, 0)
    camera.left = -halfW
    camera.right = halfW
    camera.top = halfH
    camera.bottom = -halfH
    camera.updateProjectionMatrix()
    yaw.setFromAxisAngle(up, 0.12 + 0.15 * move + 0.06 * finish + 0.012 * breath)
    look.x = still ? 0 : damp(look.x, pointer.x * 0.16 * finish, 5, delta)
    look.y = still ? 0 : damp(look.y, -pointer.y * 0.09 * finish, 5, delta)
    eyes.scale.y = still ? 1 : 1 - 0.955 * Math.pow(Math.max(0, Math.cos(time * 1.37)), 420)
    Object.assign(pose, { time, still, progress, scale })
    for (const part of parts) {
      const local = part.pose(pose)
      const id = moduleOf(part.name)
      const chosen = active && selected === id
      const intensity = chosen
        ? 0.56
        : built && currentHover === id
          ? 0.28
          : Math.sin(local * Math.PI) ** 2 * 0.23
      part.light = still ? intensity : damp(part.light || 0, intensity, 14, delta)
      for (const [base, mat] of part.materials) {
        mat.emissive.copy(accent).multiplyScalar(part.light).add(base.emissive)
        mat.color.copy(base.color).multiplyScalar(active && !chosen ? 0.82 : 1)
      }
      part.tether?.(part.target, part.node.position, local, progress, time, still, scale)
    }
    ghostMaterial.uniforms.opacity.value = smooth(progress, 0.15, 0.32) * (1 - smooth(progress, 0.63, 0.72))
    for (const ghost of ghosts) ghost.visible = ghostMaterial.uniforms.opacity.value > 0
    drift(time, halfW, halfH, compact ? 0 : 1 - move)
    renderer.render(scene, camera)
    if (!compact && state.feature && state.joint) {
      const node = bodies[state.joint]
      point.copy(node.position).project(camera)
      const pull = still ? 1 : smooth(progress, state.at, state.settleAt)
      const factor = 1 - pull
      state.feature.style.setProperty('--source-x', px((point.x - 0.61) * width * 0.095 * factor))
      state.feature.style.setProperty('--source-y', px(-point.y * height * 0.12 * factor))
      state.feature.style.setProperty('--feature-scale', 1 - factor * 0.21)
    }
    for (const { element, node, name, offset, thread, phase } of tags) {
      if (thread ? !built : progress > 0.17) continue
      point.copy(offset).applyMatrix4(node.matrixWorld).project(camera)
      const x = (point.x + 1) * width * 0.5,
        y = (1 - point.y) * height * 0.5
      if (!thread) {
        const tx = x + width * (compact ? (name === 'Head' ? -0.28 : 0.07) : Number(element.dataset.dx))
        const ty = y + height * (compact ? (name === 'Head' ? 0.055 : -0.32) : Number(element.dataset.dy))
        const left = clamp(tx, width * (compact ? 0.16 : 0.43), width * (compact ? 0.84 : 0.904))
        const top = clamp(ty, height * (compact ? 0.12 : 0.19), height * 0.76)
        element.style.transform = 'translate3d(' + px(left) + ',' + px(top) + ',0) translate(-50%,-50%)'
        element.style.opacity = 1 - smooth(progress, 0.02, 0.065)
      } else {
        const left = name.endsWith('_R') || name === 'Head' || name === 'Core'
        const distance = name === 'Head' ? 32 : name === 'Core' ? 38 : 44
        const reach = Math.min(baseScale * distance, width * (compact ? 0.186 : 0.106))
        const amplitude = still ? 0 : Math.min(6, height * 0.007)
        const edge = cx * width + (left ? -reach : reach) + amplitude * 0.32 * Math.cos(time * 0.69 + phase)
        const tagY = labelY[name] * height + amplitude * Math.sin(time * 0.91 + phase)
        thread.setAttribute('d', threadPath(edge, tagY, x, y, time * 1.3 + phase))
        thread.classList.toggle('lit', currentHover === name || selected === name)
        element.style.transform =
          'translate3d(' + px(edge) + ',' + px(tagY) + ',0) translate(' + (left ? '-100%' : '0') + ',-50%)'
        element.classList.toggle('lit', currentHover === name)
      }
    }
    floor.style.left = px(width * cx)
    floor.style.top = px(height * 0.5 - (center.y - 115) * scale)
    floor.style.width = px(157 * scale)
    floor.style.opacity = move
    shadows.style.opacity = 1 - move
  }
  renderer.setAnimationLoop(render)
}
