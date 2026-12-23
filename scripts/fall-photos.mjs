import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import exifr from 'exifr'
import sharp from 'sharp'
import { copyPublicPhotos } from './fall-privacy.mjs'

const source = process.argv[2] ?? join(homedir(), 'Downloads/fall2026')
const weather = JSON.parse(await readFile('fall26/weather.json'))
const archive = JSON.parse(await readFile('fall25/data.json'))
const files = (await readdir(source)).filter((name) => !name.startsWith('.') && /\.jpe?g$/i.test(name))
if (!files.length) throw Error('No JPEGs in ' + source)

// Use the same HSV cutoffs for both years. Low-saturation and out-of-palette
// pixels stay in the denominator instead of exaggerating foliage coverage.
function classify(r, g, b) {
  const value = Math.max(r, g, b)
  const range = value - Math.min(r, g, b)
  if (value < 35 || range < value * 0.15) return value > 205 ? 'white' : 'other'
  const hue = 60 * (value === r ? (g - b) / range : value === g ? 2 + (b - r) / range : 4 + (r - g) / range)
  if (hue < -45) return 'other'
  if (hue < 12) return 'red'
  if (hue < 50 && (value < 145 || range < value * 0.36)) return 'brown'
  if (hue < 38) return 'orange'
  if (hue < 64) return 'yellow'
  return hue < 180 ? 'green' : 'other'
}

async function measure(path) {
  const pixels = await sharp(path).resize(100, 100, { fit: 'fill' }).removeAlpha().raw().toBuffer()
  const counts = { green: 0, yellow: 0, orange: 0, red: 0, brown: 0, white: 0, other: 0 }
  for (let i = 0; i < pixels.length; i += 3) {
    counts[classify(pixels[i], pixels[i + 1], pixels[i + 2])]++
  }
  return Object.fromEntries(Object.entries(counts).map(([name, count]) => [name, count / 100]))
}

const photos = []
await mkdir('fall26/photos', { recursive: true })
await mkdir('fall26/thumbs', { recursive: true })
for (const year of [2025, 2026]) {
  const items = year === 2025 ? archive.photos : files.map((name) => ({ url: name }))
  for (const item of items) {
    const path = join(year === 2025 ? 'fall25' : source, item.url)
    const name = basename(path)
    const date =
      item.dateTaken ??
      (
        await exifr.parse(path, {
          pick: ['DateTimeOriginal'],
          reviveValues: false,
        })
      )?.DateTimeOriginal?.replace(/^(\d{4}):(\d\d):(\d\d) /, '$1-$2-$3T')
    if (!date?.startsWith(year + '-') || !weather[year][date.slice(5, 10)]) {
      throw Error('Missing capture date or weather for ' + path + ' (' + date + ')')
    }
    await sharp(path)
      .autoOrient()
      .resize(480, 480, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile('fall26/thumbs/' + year + '-' + name + '.webp')
    photos.push({ name, date, colors: await measure(path) })
  }
  console.log(year, items.length, 'photos')
}
await copyPublicPhotos(files.map((file) => join(source, file)), 'fall26/photos')
photos.sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name))
await writeFile('fall26/photos.json', '[\n' + photos.map((p) => JSON.stringify(p)).join(',\n') + '\n]\n')
