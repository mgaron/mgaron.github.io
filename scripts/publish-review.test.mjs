import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { publish } from './publish-review.mjs'

test('publish one selected review to an isolated Git remote and unlist it', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'review-publish-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const git = (...args) =>
    execFileSync('git', args, {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim()
  const snapshot = () => JSON.parse(git('--git-dir=remote.git', 'show', 'main:src/published-reviews.json'))
  git('init', '--bare', '-b', 'main', 'remote.git')
  git('init', '-b', 'main')
  git('config', 'user.name', 'Collection test')
  git('config', 'user.email', 'test@example.invalid')
  git('config', 'commit.gpgsign', 'false')
  git('remote', 'add', 'origin', join(root, 'remote.git'))
  mkdirSync(join(root, 'src'))
  writeFileSync(join(root, 'src/catalog.json'), '[{"id":"one"},{"id":"two"}]')
  writeFileSync(join(root, 'src/published-reviews.json'), '{}')
  git('add', 'src')
  git('commit', '-m', 'Test catalog')
  git('push', 'origin', 'main')
  writeFileSync(join(root, 'unrelated'), 'unrelated')
  git('add', 'unrelated')

  const review = { rating: 4, model: 'Example', wentWell: 'Clear', wentWrong: 'Slow' }
  const first = { id: 'one', previous: null, review }
  assert.throws(() => publish(root, { ...first, id: 'unknown' }), /Unknown game/)
  assert.throws(() => publish(root, { ...first, review: { ...review, rating: 6 } }), /Invalid review/)
  assert.deepEqual(snapshot(), {})
  publish(root, { ...first, review: { ...review, ignored: 'private' }, drafts: { two: review } })
  assert.deepEqual(snapshot(), { one: review })
  assert.equal(git('diff', '--cached', '--name-only'), 'unrelated')
  assert.equal(git('diff', 'HEAD^', 'HEAD', '--name-only'), 'src/published-reviews.json')
  assert.throws(() => publish(root, first), /changed/)
  const second = { ...review, rating: 1 }
  publish(root, { id: 'two', previous: null, review: second })
  publish(root, { id: 'one', previous: review, review: null })
  assert.deepEqual(snapshot(), { two: second })
})
