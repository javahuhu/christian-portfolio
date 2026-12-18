import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import process from 'node:process'

const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.setDefaultTimeout(6500)
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (msg) => {
  if (['warning', 'error'].includes(msg.type())) errors.push(msg.text())
})
const part = (id) => page.locator('[data-hotspot="' + id + '"]')
const wait = (ms) => page.waitForTimeout(ms)
async function shot(name) {
  await wait(650)
  await page.screenshot({ path: 'artifacts/built/' + name + '.png' })
  const bounds = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
  assert.equal(...bounds)
  if (name.endsWith('selected')) {
    const overlaps = await page.evaluate(() => {
      const elements = [
        ...document.querySelectorAll('.hotspots button,.intro h1,.intro p,.intro .actions,.details'),
      ]
      return elements.flatMap((a, i) =>
        elements.slice(i + 1).flatMap((b) => {
          const r = a.getBoundingClientRect(),
            s = b.getBoundingClientRect()
          const w = Math.min(r.right, s.right) - Math.max(r.left, s.left)
          const h = Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top)
          return w > 2 && h > 2
            ? [[a.dataset.hotspot || a.tagName, b.dataset.hotspot || b.tagName, w, h]]
            : []
        }),
      )
    })
    if (overlaps.length) errors.push(name + JSON.stringify(overlaps))
  }
}
async function seek(t) {
  await page.evaluate(
    (p) => scrollTo(0, p * (document.getElementById('story').offsetHeight - innerHeight)),
    t,
  )
  await wait(180)
}
try {
  await page.goto(url)
  await page.waitForSelector('[data-status=ready]')
  await shot('hero')
  await page.setViewportSize({ width: 1200, height: 630 })
  await wait(450)
  await page.screenshot({ path: 'public/built.png' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await wait(400)
  await seek(0.11)
  await page.waitForSelector('[data-stage=core]')
  await shot('core')
  await seek(0.22)
  await shot('intelligence')
  await seek(0.391)
  await shot('creation')
  await seek(0.56)
  await shot('engineering')
  await seek(0.72)
  await shot('foundation')
  await seek(0.765)
  await shot('infrastructure')
  await seek(0.83)
  await shot('learning')
  await seek(1)
  await shot('assembled')
  await part('Arm_R').focus()
  await page.keyboard.press('Enter')
  await shot('selected')
  await page.keyboard.press('Escape')
  await wait(400)
  await page.getByText('Recruiter Mode').click()
  await shot('recruiter')
  await page.locator('.brand').click()
  await page.waitForSelector('[data-status=ready]')
  for (const [width, height, name] of [
    [390, 844, 'mobile'],
    [360, 800, 'small'],
    [768, 1024, 'tablet'],
    [1024, 768, 'landscape'],
    [1280, 720, 'laptop'],
    [1920, 1080, 'wide'],
  ]) {
    await page.setViewportSize({ width, height })
    await seek(0)
    await shot(name)
    await seek(0.39)
    await shot(name + '-creation')
    if (width === 390) {
      await page.locator('.show-details').click()
      await shot('mobile-creation-details')
      await page.keyboard.press('Escape')
      await wait(400)
    }
    await seek(1)
    const arm = await part('Arm_R').boundingBox()
    await page.mouse.click(arm.x + arm.width / 2, arm.y + arm.height / 2)
    await page.waitForSelector('[aria-pressed=true][data-hotspot=Arm_R]')
    await shot(name + '-selected')
    await page.keyboard.press('Escape')
    await wait(450)
    console.log(name, 'OK')
  }
  const compare = await browser.newPage({ viewport: { width: 2048, height: 1536 } })
  await compare.goto(new URL('../artifacts/built/comparison.html', import.meta.url).href)
  await compare.screenshot({ path: 'artifacts/built/comparison.png' })
  console.log('captures complete')
} finally {
  await browser.close()
  assert.deepEqual([...new Set(errors)], [])
}
