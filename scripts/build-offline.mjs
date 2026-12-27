import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

// Limit offline storage to this entry point and its own assets. Other
// applications on this origin keep their normal network and caching behavior.
const index = await readFile('dist/index.html', 'utf8')
const catalog = JSON.parse(await readFile('src/catalog.json', 'utf8'))
const urls = [
  '/',
  ...Array.from(index.matchAll(/(?:href|src)="(\/(?:assets\/[^"]+|favicon.svg))"/g), (m) => m[1]),
  ...catalog.map((app) => app.image),
]
const version = createHash('sha256').update(index)
for (const app of catalog) version.update(await readFile('dist' + app.image))
const worker = await readFile('scripts/collection-worker.js', 'utf8')
const prefix =
  'const version = ' +
  JSON.stringify(version.digest('hex').slice(0, 16)) +
  '\nconst urls = ' +
  JSON.stringify(urls) +
  '\n'
await writeFile('dist/collection-worker.js', prefix + worker)
