import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseReviews } from '../src/reviews.ts'

const file = 'src/published-reviews.json'
export function published(root) {
  return parseReviews(readFileSync(join(root, file), 'utf8'))
}

// A request can change only one known game. Rebuild the public record from
// its four allowed fields, never from a browser's full draft collection.
export function publish(root, { id, previous, review }) {
  const catalog = JSON.parse(readFileSync(join(root, 'src/catalog.json'), 'utf8'))
  if (typeof id !== 'string' || !catalog.some((app) => app.id === id)) throw Error('Unknown game.')
  const current = published(root)
  if (JSON.stringify(current[id] ?? null) !== JSON.stringify(previous)) {
    throw Error('This review changed. Reload the editor before publishing.')
  }
  const clean = review === null ? null : parseReviews(JSON.stringify({ [id]: review }))[id]
  if (clean === undefined || JSON.stringify(clean) === JSON.stringify(previous))
    throw Error('No changes to publish.')
  if (clean) current[id] = clean
  else delete current[id]

  const git = (...args) =>
    execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      timeout: 60000,
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    }).trim()
  if (git('branch', '--show-current') !== 'main' || git('status', '--porcelain', '--', file)) {
    throw Error('Use the main branch with a clean published reviews file.')
  }
  try {
    git('fetch', 'origin', 'main')
  } catch {
    throw Error('Cannot reach origin. Check the network and Git access, then retry.')
  }
  if (git('rev-parse', 'HEAD') !== git('rev-parse', 'FETCH_HEAD')) {
    throw Error('Local main and origin/main differ. Sync them and reload the editor before publishing.')
  }
  const path = join(root, file)
  const original = readFileSync(path)
  const updated = JSON.stringify(current, null, 2) + '\n'
  writeFileSync(path, updated)
  try {
    git('commit', '--only', '-m', (clean ? 'Publish' : 'Unlist') + ' review for ' + id, '--', file)
  } catch {
    if (readFileSync(path, 'utf8') === updated) writeFileSync(path, original)
    throw Error('Could not commit the review. Check Git author settings and repository permissions.')
  }
  const commit = git('rev-parse', 'HEAD')
  try {
    git('push', 'origin', commit + ':refs/heads/main')
  } catch {
    throw Error(
      'Review committed locally as ' + commit.slice(0, 7) + '. Push main to finish publishing, then reload.',
    )
  }
  return { commit, reviews: current }
}
