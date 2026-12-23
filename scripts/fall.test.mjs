import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import sharp from 'sharp'
import { verifyNoGps } from './fall-privacy.mjs'

const weather = JSON.parse(await readFile('fall26/weather.json'))
const photos = JSON.parse(await readFile('fall26/photos.json'))

test('fall seasons have identical calendar coverage and complete daily weather', () => {
  const days = Object.keys(weather[2026])
  assert.deepEqual(Object.keys(weather[2025]), days)
  assert.equal(days.length, 235)
  for (const year of [2025, 2026]) {
    for (const [i, day] of days.entries()) {
      assert.equal(day, new Date(Date.UTC(year, 4, 1 + i)).toISOString().slice(5, 10))
      const reading = weather[year][day]
      for (const field of ['temperature', 'humidity', 'wind', 'precipitation', 'code']) {
        assert.ok(Number.isFinite(reading[field]), year + ' ' + day + ' ' + field)
      }
    }
  }
})

test('public 2026 photos contain no GPS tags, including embedded images', () => {
  verifyNoGps('fall26/photos')
})

test('every photo has an original, a metadata-free preview, color measurements and weather', async () => {
  const seen = new Set()
  for (const { name, date, colors } of photos) {
    const year = date.slice(0, 4)
    assert.ok(weather[year][date.slice(5, 10)], date)
    const key = year + '-' + name
    assert.ok(!seen.has(key), key)
    seen.add(key)
    const original = await stat('fall' + year.slice(2) + '/photos/' + name)
    assert.ok(original.size > 0)
    const thumb = await sharp('fall26/thumbs/' + key + '.webp').metadata()
    assert.ok(thumb.width <= 480 && thumb.height <= 480)
    assert.equal(thumb.exif, undefined)
    const shares = Object.values(colors)
    assert.ok(shares.every((n) => n >= 0 && n <= 100))
    assert.ok(Math.abs(shares.reduce((s, n) => s + n, 0) - 100) < 0.001)
  }
  assert.equal(photos.filter((p) => p.date.startsWith('2026')).length, 151)
  assert.equal(photos.filter((p) => p.date.startsWith('2025')).length, 429)
})
