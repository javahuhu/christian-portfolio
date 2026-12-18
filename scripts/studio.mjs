import { chromium } from 'playwright-core'
import process from 'node:process'
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 940 } })
  page.on('pageerror', console.error)
  await page.route('**/robots.txt', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<body></body>' }),
  )
  await page.goto('http://127.0.0.1:5173/robots.txt')
  await page.evaluate(async () => {
    document.body.replaceChildren()
    document.body.style = 'margin:0;background:#e1def8'
    const { Scene, WebGLRenderer, OrthographicCamera } =
      await import('/node_modules/three/build/three.module.js')
    const { GLTFLoader } = await import('/node_modules/three/examples/jsm/loaders/GLTFLoader.js')
    const { lightStudio } = await import('/src/scene/studio.js')
    const { scene: model } = await new GLTFLoader().loadAsync('/models/built.glb')
    const stage = new Scene()
    stage.add(model)
    lightStudio(stage)
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
    document.body.append(renderer.domElement)
    renderer.setSize(1500, 940)
    renderer.setScissorTest(true)
    for (const [i, angle] of [0, 0.55, 1.57, 0.29].entries()) {
      const h = i === 3 ? 87 : 198
      const w = (h * 375) / 940
      const camera = new OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 1000)
      camera.position.set(0, i === 3 ? 145 : 92, 400)
      renderer.setViewport(375 * i, 0, 375, 940)
      renderer.setScissor(375 * i, 0, 375, 940)
      model.rotation.y = angle
      renderer.render(stage, camera)
    }
  })
  await page.screenshot({ path: 'artifacts/built/studio.png' })
  await page.evaluate(() => {
    document.body.style.background = 'transparent'
  })
  await page.screenshot({
    path: 'artifacts/built/portrait.png',
    clip: { x: 375, y: 0, width: 375, height: 940 },
    omitBackground: true,
  })
} finally {
  await browser.close()
}
