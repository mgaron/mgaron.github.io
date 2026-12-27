import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const browser = await chromium.launch({ channel: 'chrome' })
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4173'
try {
  // Use a disposable profile so the test never changes a visitor's reviews.
  const context = await browser.newContext({ viewport: { width: 1340, height: 960 } })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(base)
  await page.getByText('Collection ready offline').waitFor({ timeout: 35000 })
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  const search = page.locator('#search')
  const paths = () =>
    page.locator('.app-card').evaluateAll((cards) => cards.map((c) => c.getAttribute('href')))
  const initial = await paths()
  await search.fill('kite BLACK')
  assert.deepEqual(await paths(), ['/game/black-kite/'])
  await search.fill('not in the catalog')
  await page.locator('.no-results button').click()
  assert.deepEqual(await paths(), initial)

  await context.setOffline(true)
  await page.reload()
  await page.waitForSelector('.app-card')
  const showDrafts = () =>
    page.locator('.review-tools').getByRole('button', { name: 'My local drafts' }).click()
  const draftLink = '.review-link:not(.published-link)'
  assert.equal(await page.locator(draftLink).count(), 0)
  await showDrafts()
  const open = (name) =>
    page
      .locator('li')
      .filter({ has: page.locator('.app-card', { hasText: name }) })
      .locator(draftLink)
      .click()
  const star = (n) => page.locator('dialog input[value="' + n + '"]').check()
  const save = () => page.getByRole('button', { name: 'Save draft' }).click()
  await open('Black Kite')
  await star(4)
  await page.getByLabel('Model used').fill('Model Alpha')
  await page.getByLabel('What went well').fill('Excellent formations')
  await page.getByLabel('What went wrong').fill('Pacing needs polish')
  await page.screenshot({ path: '/tmp/collection-review.png' })
  await save()
  await open('Nitro Hop')
  await star(1)
  await save()
  await page.selectOption('#sort', 'highest')
  assert.deepEqual((await paths()).slice(0, 2), ['/game/black-kite/', '/game/nitro-hop/'])
  await page.selectOption('#sort', 'lowest')
  assert.deepEqual((await paths()).slice(0, 2), ['/game/nitro-hop/', '/game/black-kite/'])
  assert.equal(await page.locator('.publish-tools').count(), 0)
  await page.reload()
  await search.fill('alpha formations PACING')
  await page.locator('.no-results').waitFor()
  await showDrafts()
  assert.deepEqual(await paths(), ['/game/black-kite/'])
  await page.locator('.app-card img').evaluate((img) => img.decode())
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({ path: '/tmp/collection-search.png' })
  await page.setViewportSize({ width: 375, height: 800 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await open('Black Kite')
  assert.ok(await page.getByRole('radio', { name: '4 stars' }).isChecked())
  assert.equal(await page.getByLabel('Model used').inputValue(), 'Model Alpha')
  assert.equal(await page.getByLabel('What went well').inputValue(), 'Excellent formations')
  assert.equal(await page.getByLabel('What went wrong').inputValue(), 'Pacing needs polish')
  await star(5)
  await page.screenshot({ path: '/tmp/collection-mobile.png' })
  await save()
  assert.equal(await page.locator(draftLink + ' .mini-stars .filled').count(), 5)
  const pending = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export' }).click()
  const data = await readFile(await (await pending).path())
  assert.equal(JSON.parse(data)['black-kite'].rating, 5)
  await open('Black Kite')
  await page.getByRole('button', { name: 'Delete draft' }).click()
  await page.getByRole('button', { name: 'Delete', exact: true }).click()
  await page.locator('.no-results').waitFor()
  page.once('dialog', (dialog) => dialog.accept())
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: data })
  await page.locator(draftLink + ' .mini-stars').waitFor()
  assert.deepEqual(await paths(), ['/game/black-kite/'])
  await page.locator('input[type=file]').setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"black-kite":{"rating":6}}'),
  })
  await page.getByText(/Your saved reviews are unchanged/).waitFor()
  assert.equal(await page.locator(draftLink + ' .mini-stars .filled').count(), 5)
  assert.deepEqual(errors, [])
  console.log(
    'Verified offline reload, search, rating sorts, edits, deletion, export, import, and invalid backup protection.',
  )
} finally {
  await browser.close()
}
