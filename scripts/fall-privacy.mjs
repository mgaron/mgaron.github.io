import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import exiftool from 'exiftool-vendored.pl'

export function verifyNoGps(folder) {
  const result = execFileSync(exiftool, [
    '-j', '-ee', '-a', '-G1', '-GPS*', '-*Latitude*', '-*Longitude*', '-Location*', folder,
  ], { encoding: 'utf8', maxBuffer: 10_000_000 })
  for (const { SourceFile, ...tags } of JSON.parse(result)) {
    if (Object.keys(tags).length) throw Error('Location metadata found in ' + SourceFile)
  }
}

// ExifTool edits metadata without re-encoding JPEG pixels. Only verified copies
// enter the public directories, even if an import fails halfway through.
export async function copyPublicPhotos(files, destination) {
  const staging = await mkdtemp(join(tmpdir(), 'fall-photos-'))
  try {
    execFileSync(exiftool, ['-GPS:all=', '-o', staging + '/', ...files])
    verifyNoGps(staging)
    await cp(staging, destination, { recursive: true })
  } finally {
    await rm(staging, { recursive: true, force: true })
  }
}
