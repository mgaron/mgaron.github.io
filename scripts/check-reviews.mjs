import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { storageKey } from '../src/reviews.ts'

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
  const rating = page.locator('.published-link').first()
  if (await rating.count()) {
    for (const width of [1340, 768, 375, 280]) {
      await page.setViewportSize({ width, height: 960 })
      const fits = await page.locator('.published-link').evaluateAll((buttons) =>
        buttons.every((button) => {
          const box = button.querySelector('.mini-stars').getBoundingClientRect()
          const card = button.closest('li')
          const bounds = (selector) => card.querySelector(selector).getBoundingClientRect()
          const image = bounds('.card-image')
          const title = bounds('.card-top h2')
          return (
            image.right <= window.innerWidth &&
            box.left >= image.left &&
            box.right <= image.right &&
            Math.abs(box.left - title.left) < 1 &&
            box.top > title.bottom &&
            box.top - title.bottom <= 14 &&
            button.textContent.trim() === '' &&
            box.bottom < bounds('.card-bottom').top
          )
        }),
      )
      assert.ok(fits, 'Rating overlaps card details at ' + width)
    }
    await rating.click()
    await page.getByRole('dialog', { name: /Mike’s review/ }).waitFor()
    await page.keyboard.press('Escape')
    assert.deepEqual(await paths(), initial)
    await page.setViewportSize({ width: 1340, height: 960 })
  }
  await search.fill('kite BLACK')
  assert.deepEqual(await paths(), ['/game/black-kite/'])
  await search.fill('not in the catalog')
  await page.locator('.no-results button').click()
  assert.deepEqual(await paths(), initial)

  const privateDraft = JSON.stringify({
    'black-kite': { rating: 5, model: 'PrivateDraftFixture', wentWell: '', wentWrong: '' },
  })
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [storageKey, privateDraft])
  for (const offline of [false, true]) {
    await context.setOffline(offline)
    await page.reload()
    await page.waitForSelector('.app-card')
    assert.equal(
      await page.locator('.review-tools, .mode-switch, .draft-notice, .review-link, .publish-tools').count(),
      0,
    )
    assert.equal(await page.getByText(/local drafts/i).count(), 0)
    assert.equal(await page.evaluate((key) => localStorage.getItem(key), storageKey), privateDraft)
    await search.fill('PrivateDraftFixture')
    await page.locator('.no-results').waitFor()
    await search.fill('')
    assert.deepEqual(await paths(), initial)
  }
  assert.deepEqual(errors, [])
  console.log(
    'Verified public reviews, search, offline reload, hidden draft controls and intact browser drafts.',
  )
  if (process.env.TEST_DRAFT_URL) {
    await context.setOffline(false)
    await page.goto(process.env.TEST_DRAFT_URL)
    await page.waitForSelector('.app-card')
    await checkDrafts(page, search, paths)
    assert.deepEqual(errors, [])
  }
} finally {
  await browser.close()
}

// Exercise the local development build separately from the read-only public site.
async function checkDrafts(page, search, paths) {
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
  const draftPaths = async () =>
    (await paths()).filter((path) => ['/game/black-kite/', '/game/nitro-hop/'].includes(path))
  await page.selectOption('#sort', 'highest')
  assert.deepEqual(await draftPaths(), ['/game/black-kite/', '/game/nitro-hop/'])
  await page.selectOption('#sort', 'lowest')
  assert.deepEqual(await draftPaths(), ['/game/nitro-hop/', '/game/black-kite/'])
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
  console.log('Verified local drafts, rating sorts, edits, deletion and backup restore.')
}
