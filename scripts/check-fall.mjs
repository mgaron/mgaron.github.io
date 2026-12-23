import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
const photos = JSON.parse(await readFile('fall26/photos.json'))
try {
  for (const width of [1280, 390, 320, 768]) {
    const mobile = width < 800
    const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: mobile })
    page.setDefaultTimeout(5000)
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(res.url())
    })
    await page.goto(new URL('/fall26/', base).href, { waitUntil: 'networkidle' })
    const first = page.locator('article').first()
    const viewer = page.locator('.viewer')
    const button = (name) => page.getByRole('button', { name, exact: true })
    const snapshot = async (name) => {
      await page.screenshot({ path: '/tmp/fall-' + name + width + '.jpg' })
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
        name + ' overflow at ' + width,
      )
    }
    async function download(link) {
      const [file] = await Promise.all([page.waitForEvent('download'), link.click()])
      const path = new URL(await link.getAttribute('href'), page.url()).pathname
      assert.equal(file.suggestedFilename(), path.split('/').at(-1))
      assert.ok((await readFile(await file.path())).equals(await readFile('dist' + path)))
    }
    for (const year of [2026, 2025]) {
      await button(String(year)).click()
      assert.equal(
        await page.locator('article').count(),
        photos.filter((p) => p.date.startsWith(year)).length,
      )
      await snapshot('year' + year)
      if (!mobile) await first.hover()
      const quick = first.locator('.quick')
      await page.waitForFunction((el) => getComputedStyle(el).opacity === '1', await quick.elementHandle())
      await download(quick)
      await first.locator('.tile').click()
      await viewer.locator('img').evaluate((img) => img.decode())
      await snapshot('viewer')
      const old = await viewer.locator('img').getAttribute('src')
      await page.keyboard.press('ArrowRight')
      assert.notEqual(await viewer.locator('img').getAttribute('src'), old)
      await download(viewer.locator('.download'))
      await page.keyboard.press('Escape')
      await viewer.waitFor({ state: 'hidden' })
    }
    await button('Compare').click()
    await page.getByLabel('Month', { exact: true }).selectOption({ label: 'October' })
    for (const [i, year] of [2026, 2025].entries()) {
      const articles = page.locator('.comparison section').nth(i).locator('article')
      assert.equal(await articles.count(), photos.filter((p) => p.date.startsWith(year + '-10')).length)
    }
    await snapshot('compare')
    await button('Leaf color').click()
    await snapshot('color')
    await page.getByLabel('Dominant photo color').selectOption('red')
    assert.ok((await page.locator('article').count()) > 0)
    assert.equal(await page.locator('article img:not([alt^="red"])').count(), 0)
    await button('Reset').click()
    for (const metric of ['Wind', 'Precipitation', 'Humidity', 'Temperature']) await button(metric).click()
    const plot = page.getByRole('slider')
    const box = await plot.boundingBox()
    await page.mouse.move(box.x + box.width * 0.68, box.y + 80)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.8, box.y + 90)
    await page.mouse.up()
    assert.ok((await page.locator('article').count()) < photos.length)
    await button('Reset').click()
    assert.equal(await page.locator('article').count(), photos.length)
    await plot.focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    assert.equal(
      await page.locator('article').count(),
      photos.filter((p) => p.date.slice(5, 10) === '05-02').length,
    )
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('article').count(), photos.length)
    await page.close()
    console.log('Verified ' + width + 'px')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
