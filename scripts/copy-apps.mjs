import { cp, readFile, writeFile } from 'node:fs/promises'
import { copyPublicPhotos, verifyNoGps } from './fall-privacy.mjs'
import { getCatalog } from './catalog.mjs'
for (const app of await getCatalog()) {
  // Fall 2026 links to the legacy downloads. Sanitize the deployed archive
  // without changing the original Fall 2025 application in the repository.
  if (app.id === 'fall25') {
    await cp('fall25', 'dist/fall25', {
      recursive: true,
      filter: path => !['fall25/photos', 'fall25/data.json'].includes(path),
    })
    const data = JSON.parse(await readFile('fall25/data.json', 'utf8'))
    for (const photo of data.photos) {
      delete photo.latitude
      delete photo.longitude
    }
    await writeFile('dist/fall25/data.json', JSON.stringify(data))
    await copyPublicPhotos(['fall25/photos'], 'dist/fall25/photos')
    verifyNoGps('dist/fall25/photos-sm')
    continue
  }
  // Vite builds the Fall 2026 entry. Only its static photo directories need copying.
  if (app.id === 'fall26') {
    for (const folder of ['photos', 'thumbs']) {
      verifyNoGps(`fall26/${folder}`)
      await cp(`fall26/${folder}`, `dist/fall26/${folder}`, { recursive: true })
    }
    continue
  }
  if (app.path === `/${app.id}/`) await cp(app.id, `dist/${app.id}`, { recursive: true })
}

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }

// Preserve nested game releases such as /game/royale/ in the Pages artifact.
try { await cp('game', 'dist/game', { recursive: true }) }
catch (error) { if (error.code !== 'ENOENT') throw error }
