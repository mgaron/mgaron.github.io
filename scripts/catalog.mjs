import { readdir, readFile, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

// Keep collection titles independent of replacement game builds.
const listingTitles = new Map([
  ['claywild', 'Claywild – hunting game SUPER NOT FOR KIDS'],
])

export async function getCatalog(root = process.cwd()) {
  const entries = await readdir(root, { withFileTypes: true })
  const folders = entries
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('.') && !['node_modules', 'dist', 'src', 'public', 'scripts'].includes(entry.name))
    .map(entry => ({ id: entry.name, folder: entry.name }))
  try {
    for (const entry of await readdir(`${root}/game`, { withFileTypes: true })) {
      if (entry.isDirectory() && !entry.name.startsWith('.')) folders.push({ id: entry.name, folder: `game/${entry.name}` })
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const apps = []
  for (const { id, folder } of folders) {
    let html
    try { html = await readFile(`${root}/${folder}/index.html`, 'utf8') } catch { continue }
    let metadata
    try {
      metadata = JSON.parse(await readFile(`${root}/${folder}/build-info.json`, 'utf8'))
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
    if (folder !== id && metadata?.listed !== true) continue
    const pageTitle = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim()
    if (!pageTitle) throw new Error(`Missing HTML title: ${folder}`)
    const title = listingTitles.get(id) ?? pageTitle
    let hash = metadata?.hash
    let date = metadata?.date
    if (typeof hash !== 'string' || typeof date !== 'string') {
      const log = execFileSync('git', ['log', '-1', '--format=%h|%cI', '--', folder], { cwd: root, encoding: 'utf8' }).trim()
      const [publishedHash, publishedDate] = log.split('|')
      hash = publishedHash
      date = publishedDate
    }
    apps.push({ id, title, ...(title !== pageTitle && { pageTitle }), path: `/${folder}/`, image: `/previews/${id}.jpg`, hash: hash || null, date: date || null })
  }
  const toxic = apps.findIndex(app => app.id === 'toxic-teammate')
  if (toxic !== -1) {
    const [game] = apps.splice(toxic, 1)
    const mortal = apps.findIndex(app => app.id === 'mortal')
    apps.splice(mortal === -1 ? apps.length : mortal, 0, game)
  }
  return apps
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const apps = await getCatalog()
  await writeFile('src/catalog.json', JSON.stringify(apps, null, 2) + '\n')
  console.log(`Generated catalog for ${apps.length} applications.`)
}
