import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import process from 'node:process'

const url = process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/'
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
const problems = []
async function tab(width, height, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options })
  page.setDefaultTimeout(7000)
  page.on('pageerror', (e) => problems.push(e.message))
  page.on('console', (m) => {
    if (['warning', 'error'].includes(m.type()) && !m.text().includes('net::ERR_FAILED'))
      problems.push(m.text())
  })
  return page
}
async function seek(page, t) {
  await page.evaluate(
    (f) => scrollTo(0, f * (document.getElementById('story').offsetHeight - innerHeight)),
    t,
  )
  await page.waitForTimeout(550)
}
const steps = [
  ['Core', 0.11, 'About Me'],
  ['Head', 0.22, 'AI & Intelligence'],
  ['Arm_R', 0.391, 'Frontend & Mobile'],
  ['Arm_L', 0.56, 'Backend & Systems'],
  ['Leg_R', 0.72, 'Experience'],
  ['Leg_L', 0.765, 'DevOps & Infrastructure'],
  ['Foot_L', 0.83, 'Education'],
]

async function details(page) {
  const panel = page.locator('.details')
  await panel.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  const snapshot = () =>
    panel.evaluate((el) => ({
      text: el.innerText,
      links: Array.from(el.querySelectorAll('a'), (a) => a.href),
      images: Array.from(el.querySelectorAll('img'), (img) => img.src),
    }))
  const y = await page.evaluate(() => scrollY)
  const result = [await snapshot()]
  for (const tab of (await panel.getByRole('tab').all()).slice(1)) {
    await tab.click()
    await page.waitForTimeout(60)
    assert.equal(await page.evaluate(() => scrollY), y, 'Changing tabs moved the assembly')
    result.push(await snapshot())
  }
  return result
}

async function checkThreads(page, still = false) {
  const samples = await page.locator('[data-thread]').evaluateAll(async (paths) => {
    const tags = paths.map((path) => document.querySelector('[data-hotspot="' + path.dataset.thread + '"]'))
    const origin = paths[0].ownerSVGElement.getBoundingClientRect()
    const previous = tags.map((tag) => tag.getBoundingClientRect())
    const results = paths.map((path) => {
      const a = path.getPointAtLength(0)
      const b = path.getPointAtLength(path.getTotalLength())
      return {
        id: path.dataset.thread,
        curved: path.getTotalLength() > Math.hypot(a.x - b.x, a.y - b.y) + 0.5,
        gap: 0,
        jump: 0,
        distance: 0,
        d: path.getAttribute('d'),
      }
    })
    const start = performance.now()
    while (performance.now() - start < 1400) {
      await new Promise(requestAnimationFrame)
      paths.forEach((path, i) => {
        const r = tags[i].getBoundingClientRect()
        const p = path.getPointAtLength(0)
        const dx = Math.min(Math.abs(origin.x + p.x - r.left), Math.abs(origin.x + p.x - r.right))
        const dy = origin.y + p.y - r.top - r.height / 2
        const step = Math.hypot(r.x - previous[i].x, r.y - previous[i].y)
        const result = results[i]
        result.gap = Math.max(result.gap, Math.hypot(dx, dy))
        result.distance += step
        result.jump = Math.max(result.jump, step)
        previous[i] = r
      })
    }
    return results.map(({ d, ...sample }, i) => ({ ...sample, animated: d !== paths[i].getAttribute('d') }))
  })
  assert.equal(samples.length, steps.length)
  for (const s of samples) {
    assert.ok(s.curved && s.gap < 1 && s.jump < 1, JSON.stringify(s))
    assert.equal(s.animated, !still, s.id)
    assert.equal(s.distance > 0, !still, s.id)
  }
  console.log(
    still ? 'Still strings' : 'Floating labels and curved strings',
    samples.map((s) => s.jump.toFixed(2)),
  )
}

async function frames(page) {
  const result = await page.evaluate(async () => {
    const gl = document.querySelector('canvas').getContext('webgl2')
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const gpu = ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
    const t0 = performance.now()
    let n = 0
    while (performance.now() - t0 < 2600) {
      await new Promise(requestAnimationFrame)
      n++
    }
    const first = performance.getEntriesByType('navigation')[0]
    return {
      size: [innerWidth, innerHeight],
      gpu,
      loadMs: Math.round(first.loadEventEnd),
      rafPerSecond: Math.round((1000 * n) / (performance.now() - t0)),
    }
  })
  console.log(result)
}
try {
  const page = await tab(1440, 900)
  await page.goto(url)
  await page.waitForSelector('[data-status=ready]')
  assert.equal(await page.locator('.brand').textContent(), 'CG.')
  assert.ok((await page.title()).startsWith('CG.'))
  const anchors = () =>
    page.locator('.preview').evaluateAll((nodes) => nodes.map((el) => el.style.transform))
  const before = await anchors()
  await frames(page)
  const after = await anchors()
  assert.ok(after.length === 4 && after.every((p, i) => p && p !== before[i]))
  await page.getByText('Start the Assembly').click()
  await page.waitForSelector('[data-stage=core]')
  await page.waitForTimeout(600)
  await page.getByRole('link', { name: '04 Frontend & Mobile', exact: true }).click()
  await page.waitForSelector('[data-stage=creation]')
  await page.waitForTimeout(1000)
  const y = await page.evaluate(() => scrollY)
  await page.reload()
  await page.waitForSelector('[data-stage=creation] [data-status=ready]')
  assert.ok(Math.abs(y - (await page.evaluate(() => scrollY))) < 3)
  const assembly = {}
  for (const [id, t, title] of steps) {
    await seek(page, t)
    assert.equal(await page.locator('.feature h2').innerText(), title)
    const preview = page.locator('.preview[data-joint="' + id + '"]')
    if (await preview.count()) {
      const sources = (el) => Array.from(el.querySelectorAll('img'), (img) => img.src)
      const artwork = page.locator('.feature .project :is(.art, .diagram)').first()
      assert.deepEqual(await preview.evaluate(sources), await artwork.evaluate(sources), id)
    }
    assembly[id] = await details(page)
  }
  await seek(page, 0.39)
  assert.deepEqual(await details(page), assembly.Arm_R)
  await page.getByText('Explore Businessware').click()
  assert.equal(await page.locator('#case-title').innerText(), 'Businessware')
  await page.keyboard.press('Escape')
  await page.waitForSelector('dialog', { state: 'detached' })
  await seek(page, 1)
  await checkThreads(page)
  for (const [id] of steps) {
    const [x, y] = await page.locator('[data-thread="' + id + '"]').evaluate((path) => {
      const tip = path.getPointAtLength(path.getTotalLength()).matrixTransform(path.getScreenCTM())
      return [tip.x, tip.y]
    })
    await page.mouse.move(x, y)
    assert.equal(await page.locator('.viewport').getAttribute('data-hover'), id, 'String tip for ' + id)
  }
  // Intersect the visible shoulder inside the canvas, away from the HTML buttons.
  await page.mouse.move(582, 356)
  assert.equal(await page.locator('.viewport').getAttribute('data-hover'), 'Arm_R')
  await page.mouse.click(582, 356)
  await page.waitForSelector('#selected-title')
  assert.equal(await page.locator('#selected-title').textContent(), 'Frontend & Mobile')
  await page.locator('.details').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
  await page.getByRole('tab', { name: 'Skills' }).click()
  await page.keyboard.press('ArrowRight')
  assert.equal(await page.locator('[aria-selected=true]').textContent(), 'Approach')
  await page.getByRole('tab', { name: /Projects/ }).click()
  await page.getByText('View Case Study', { exact: true }).first().click()
  await page.waitForSelector('dialog[open]')
  await page.goBack()
  await page.waitForSelector('dialog', { state: 'detached' })
  assert.equal(await page.locator('#selected-title').textContent(), 'Frontend & Mobile')
  for (const id of ['Head', 'Core', 'Arm_L', 'Leg_R', 'Leg_L', 'Foot_L', 'Arm_R']) {
    const button = page.locator('[data-hotspot="' + id + '"]')
    await button.focus()
    await page.keyboard.press('Enter')
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('.details').count(), 1)
    assert.deepEqual(await details(page), assembly[id], id)
  }
  await page.keyboard.press('Escape')
  await page.waitForSelector('.details', { state: 'detached' })
  assert.equal(await page.evaluate(() => document.activeElement.dataset.hotspot), 'Arm_R')
  await page.keyboard.press('Enter')
  await seek(page, 0.45)
  assert.equal(await page.locator('.stage').getAttribute('data-selected'), 'false')
  assert.deepEqual(await details(page), assembly.Arm_R)
  await seek(page, 1)
  assert.equal(await page.locator('.details').count(), 0)
  await page.locator('header a[href="#projects"]').click()
  await page.waitForSelector('#projects')
  assert.equal(await page.locator('.listing').count(), 5)
  const cv = await page.request.get(new URL('/Christian-Paul-Gelera-Resume.pdf', url).href)
  assert.equal((await cv.body()).toString('ascii', 0, 4), '%PDF')
  assert.equal(await page.locator('a[href^="mailto:"]').getAttribute('href'), 'mailto:cgelera3@gmail.com')
  await page.goBack()
  await page.waitForSelector('[data-stage=activation]')
  await page.locator('.brand').click()
  await page.waitForSelector('[data-stage=home]')
  await page.getByText('View Projects').click()
  await page.waitForSelector('#projects')
  for (const button of await page.locator('.listing button').all()) {
    await button.click()
    await page.waitForSelector('dialog[open]')
    await page.keyboard.press('Escape')
    await page.waitForSelector('dialog', { state: 'detached' })
  }
  await page.close()
  console.log('Desktop navigation, geometry, focus, tabs, five cases, history and CV OK')

  const touch = await tab(390, 844, { hasTouch: true, isMobile: true })
  await touch.goto(url)
  await touch.waitForSelector('[data-status=ready]')
  await frames(touch)
  const mobile = {}
  for (const [id, t, title] of steps) {
    await seek(touch, t)
    await touch.locator('.show-details').tap()
    assert.equal(await touch.locator('#selected-title').innerText(), title)
    mobile[id] = await details(touch)
    await touch.getByRole('button', { name: 'Close module' }).tap()
    await touch.waitForSelector('.details', { state: 'hidden' })
    assert.ok(await touch.locator('.show-details').evaluate((el) => el === document.activeElement))
  }
  await seek(touch, 1)
  await checkThreads(touch)
  for (const [id] of steps) {
    // Tap the live label directly so Playwright doesn't scroll a moving hotspot into view.
    const button = touch.locator('[data-hotspot="' + id + '"]')
    const { x, y, width, height } = await button.boundingBox()
    await touch.touchscreen.tap(x + width / 2, y + height / 2)
    assert.equal(await button.getAttribute('aria-pressed'), 'true', id)
    assert.deepEqual(await details(touch), mobile[id], id)
  }
  console.log('All seven scroll and selection panels match on desktop and phone')
  await touch.getByRole('button', { name: 'Close module' }).tap()
  await touch.waitForSelector('.details', { state: 'detached' })
  await touch.locator('.menu').tap()
  await touch.locator('header a[href="#contact"]').tap()
  await touch.waitForSelector('#contact')
  await touch.close()
  for (const mode of ['reduce', 'no-gl', 'model', 'context', 'loading']) {
    const p = await tab(360, 800, { reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference' })
    if (mode === 'no-gl')
      await p.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null
      })
    if (mode === 'model') await p.route('**/built.glb', (r) => r.abort())
    if (mode === 'loading')
      await p.route('**/built.glb', async (r) => {
        await new Promise((resolve) => setTimeout(resolve, 1800))
        await r.continue()
      })
    await p.goto(url)
    if (mode === 'context') {
      await p.waitForSelector('[data-status=ready]')
      await p.evaluate(() =>
        document
          .querySelector('canvas')
          .getContext('webgl2')
          .getExtension('WEBGL_lose_context')
          .loseContext(),
      )
    }
    if (mode === 'reduce') {
      await p.waitForSelector('[data-status=ready]')
      const image = await p.screenshot()
      await p.waitForTimeout(800)
      assert.ok(image.equals(await p.screenshot()))
    } else await p.waitForSelector('[data-status=' + (mode === 'loading' ? 'loading' : 'fallback') + ']')
    if (mode !== 'loading') {
      await seek(p, 1)
      if (mode === 'reduce') await checkThreads(p, true)
      else assert.equal(await p.locator('.threads').isVisible(), false)
      await p.locator('[data-hotspot=Head]').click()
      assert.equal(await p.locator('#selected-title').textContent(), 'AI & Intelligence')
    }
    await p.getByText('Recruiter Mode').click()
    assert.equal(await p.locator('.listing').count(), 5)
    await p.close()
    console.log(mode, 'OK')
  }
  assert.deepEqual([...new Set(problems)], [])
} finally {
  await browser.close()
}
