<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Download, Upload, Search, Star, Pencil, X, Check, CloudOff, TriangleAlert } from '@lucide/vue'
import ReviewDialog from './ReviewDialog.vue'
import PublishedReview from './PublishedReview.vue'
import PublishReview from './PublishReview.vue'
import publicData from './published-reviews.json'
import {
  normalize,
  matches,
  readReviews,
  parseReviews,
  storageKey,
  type Review,
  type Reviews,
} from './reviews'
import catalog from './catalog.json'

const owner = import.meta.env.MODE === 'review-editor'
const allowDrafts = owner || import.meta.env.DEV
const published = ref<Reviews>(parseReviews(JSON.stringify(publicData)))
const drafts = ref(owner)
const publication = ref('')
const query = ref('')
const reviews = ref<Reviews>({})
const editor = ref<InstanceType<typeof ReviewDialog>>()
const error = ref('')
const message = ref('')
const backup = ref<HTMLInputElement>()
const offlineReady = ref<boolean | null>(null)
const catalogItems = catalog.map((app) => ({
  ...app,
  title: titleText(app.title),
  url: owner ? 'https://mgaron.github.io' + app.path : app.path,
  mature: app.id === 'claywild',
}))
const maturityDialog = ref<HTMLDialogElement>()
const pendingGame = ref('')

function requestConfirmation(url: string) {
  pendingGame.value = url
  maturityDialog.value?.showModal()
}

function enterGame() {
  maturityDialog.value?.close()
  window.location.assign(pendingGame.value)
}

const visibleReviews = computed(() =>
  drafts.value ? { ...published.value, ...reviews.value } : published.value,
)
function publishedChange(latest: Reviews, commit: string) {
  published.value = latest
  publication.value = 'Pushed ' + commit.slice(0, 7) + '. GitHub Pages is rebuilding.'
}
const totalReviews = computed(() => Object.keys(reviews.value).length)

function load() {
  try {
    reviews.value = readReviews()
    error.value = ''
  } catch {
    error.value = 'Reviews could not be loaded. Check browser storage before saving.'
  }
}
function sync(event: StorageEvent) {
  if (event.key === null || event.key === storageKey) load()
}
if (allowDrafts) {
  load()
  onMounted(() => window.addEventListener('storage', sync))
  onUnmounted(() => window.removeEventListener('storage', sync))
}
onMounted(() => {
  if (owner) {
    fetch('/api/review')
      .then((r) => r.json())
      .then((data) => {
        published.value = parseReviews(JSON.stringify(data))
      })
      .catch(() => {
        error.value = 'Could not load current publications. Reload the local editor.'
      })
  } else if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(() => {
      offlineReady.value = true
    })
    navigator.serviceWorker.register('/collection-worker.js').catch(() => {
      if (!navigator.serviceWorker.controller) offlineReady.value = false
    })
  }
})

// Merge with the latest storage snapshot so another tab's edits to other games survive.
function update(change: (latest: Reviews) => void) {
  try {
    const latest = readReviews()
    change(latest)
    localStorage.setItem(storageKey, JSON.stringify(latest))
    reviews.value = latest
    error.value = ''
    return true
  } catch {
    error.value = 'Could not save reviews. Check available space and browser storage permissions.'
    return false
  }
}
function save(id: string, review: Review | null) {
  if (
    update((latest) => {
      if (review) latest[id] = review
      else delete latest[id]
    })
  ) {
    editor.value?.close()
    message.value = review ? 'Draft saved on this device.' : 'Local draft deleted.'
  }
}
function exportReviews() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(reviews.value, null, 2)], { type: 'application/json' }),
  )
  a.download = 'collection-reviews.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
async function importReviews(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  try {
    const incoming = parseReviews(await file.text())
    const ids = Object.keys(incoming)
    if (!ids.length) throw Error()
    const conflicts = ids.filter((id) => reviews.value[id]).length
    if (
      conflicts &&
      !confirm(
        'Replace ' +
          conflicts +
          (conflicts === 1 ? ' existing review' : ' existing reviews') +
          ' with this backup?',
      )
    )
      return
    if (update((latest) => Object.assign(latest, incoming)))
      message.value = 'Imported ' + ids.length + (ids.length === 1 ? ' review.' : ' reviews.')
  } catch {
    message.value = 'Choose a valid review backup. Your saved reviews are unchanged.'
  }
}

type SortOrder = 'featured' | 'random' | 'newest' | 'oldest' | 'title' | 'highest' | 'lowest'
const sort = ref<SortOrder>('featured')
function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
const randomOrder = ref(shuffle(catalogItems))
const apps = computed(() => {
  const terms = normalize(query.value).split(' ').filter(Boolean)
  const items = sort.value === 'random' ? randomOrder.value : catalogItems
  const results = items.filter((app) => matches(terms, app.title, app.path, visibleReviews.value[app.id]))
  if (sort.value === 'featured' || sort.value === 'random') return results
  return results.sort((a, b) => {
    if (sort.value === 'highest' || sort.value === 'lowest') {
      const left = visibleReviews.value[a.id]?.rating,
        right = visibleReviews.value[b.id]?.rating
      if (!left || !right) return Number(!!right) - Number(!!left)
      return sort.value === 'highest' ? right - left : left - right
    }
    if (sort.value === 'title') return a.title.localeCompare(b.title)
    const difference = Date.parse(b.date || '1970-01-01') - Date.parse(a.date || '1970-01-01')
    return (sort.value === 'newest' ? difference : -difference) || a.title.localeCompare(b.title)
  })
})
const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})
const formatDate = (date: string | null) => (date ? formatter.format(new Date(date)) : 'Not published yet')
function changeSort() {
  if (sort.value === 'random') randomOrder.value = shuffle(catalogItems)
}
// Decode HTML title entities as text, never as rendered markup.
function titleText(title: string) {
  const doc = new DOMParser().parseFromString(`<title>${title}</title>`, 'text/html')
  return doc.title
}
</script>

<template>
  <div class="site-shell">
    <header class="site-header flex items-center justify-between">
      <a class="wordmark" href="/" aria-label="Mike Garon home">mg<span class="dot">.</span></a>
      <button
        v-if="allowDrafts && (owner || totalReviews || drafts)"
        class="header-note mode-switch"
        @click="drafts = !drafts"
      >
        {{ drafts ? 'View public collection' : 'My local drafts' }}
      </button>
      <span v-else class="header-note">A personal collection</span>
    </header>
    <main>
      <section class="intro" aria-labelledby="page-title">
        <p class="eyebrow"><span class="status-dot"></span> MIKE GARON / EXPERIMENTS</p>
        <h1 id="page-title">Writing code is cheap.<br /><span>The consequences may not be.</span></h1>
        <p class="intro-copy">
          Fortunately, the consequences in this little playground are really limited. That's why I post
          experiments here to test my ideas and sometimes your patience.
        </p>
      </section>
      <section aria-label="Applications" class="collection">
        <div v-if="allowDrafts && drafts" class="draft-notice">
          <strong>{{ owner ? 'Local review editor' : 'Local drafts' }}</strong>
          <p>
            {{
              owner
                ? 'Save a draft, then preview and publish it from its card. Only that review will be shared.'
                : 'These drafts stay in this browser. Export a backup to move them to the local editor.'
            }}
          </p>
        </div>
        <div v-if="publication" class="publish-status" role="status">
          {{ publication }}
          <a
            href="https://github.com/mgaron/mgaron.github.io/actions/workflows/pages.yml"
            target="_blank"
            rel="noopener"
            >Check deployment ↗</a
          >
          <button aria-label="Dismiss" @click="publication = ''"><X :size="16" /></button>
        </div>
        <div class="collection-toolbar">
          <p class="collection-label">
            THE COLLECTION
            <span aria-live="polite">{{
              query.trim() ? apps.length + ' of ' + catalog.length : String(catalog.length).padStart(2, '0')
            }}</span>
          </p>
          <div class="search-box">
            <Search :size="16" aria-hidden="true" />
            <input
              id="search"
              type="search"
              aria-label="Search games, models and reviews"
              v-model="query"
              placeholder="Search games and reviews"
              autocomplete="off"
              spellcheck="false"
            />
            <button v-if="query" class="icon-button" aria-label="Clear search" @click="query = ''">
              <X :size="16" />
            </button>
          </div>
          <div class="sort-control flex items-center">
            <label for="sort">Sort by</label>
            <select id="sort" v-model="sort" @change="changeSort">
              <option value="featured">Featured</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
              <option value="random">Random</option>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="title">Title A–Z</option>
            </select>
          </div>
        </div>
        <p v-if="error" role="alert" class="storage-error">{{ error }}</p>
        <p v-if="!apps.length" class="no-results" role="status">
          No results for “{{ query }}”. <button @click="query = ''">Clear search</button>
        </p>
        <ul v-else class="card-grid">
          <li v-for="app in apps" :key="app.id">
            <div class="card-preview">
              <component
                :is="app.mature ? 'button' : 'a'"
                class="app-card"
                :href="app.mature ? undefined : app.url"
                :data-path="app.mature ? app.path : undefined"
                :aria-haspopup="app.mature ? 'dialog' : undefined"
                :aria-label="app.mature ? `${app.title}. Mature audience only.` : `Open ${app.title}`"
                @click="app.mature && requestConfirmation(app.url)"
              >
                <img class="card-image" :src="app.image" alt="" loading="lazy" width="1200" height="900" />
                <div class="card-shade"></div>
                <div class="card-top">
                  <div>
                    <span class="card-path">/{{ app.id }}</span>
                    <h2>{{ app.title }}</h2>
                  </div>
                  <span class="open-icon" aria-hidden="true">↗</span>
                </div>
                <span v-if="app.mature" class="maturity-warning">
                  <TriangleAlert :size="18" aria-hidden="true" /> MATURE AUDIENCE ONLY.
                </span>
                <div class="card-bottom">
                  <span class="build-date"
                    ><span class="meta-label">BUILT</span
                    ><time :datetime="app.date || undefined">{{ formatDate(app.date) }}</time></span
                  >
                  <span class="build-hash" title="Source build or latest publish commit for this application"
                    ><span class="meta-label">BUILD</span><code>{{ app.hash || 'unpublished' }}</code></span
                  >
                </div>
              </component>
              <PublishedReview v-if="published[app.id]" :title="app.title" :review="published[app.id]" />
            </div>
            <button
              v-if="allowDrafts && drafts"
              class="review-link"
              :aria-label="
                reviews[app.id]
                  ? `Edit review for ${app.title}, ${reviews[app.id].rating} of 5 stars`
                  : `Rate and review ${app.title}`
              "
              @click="editor?.open(app.id, app.title)"
            >
              <template v-if="reviews[app.id]">
                <span class="mini-stars" :aria-label="reviews[app.id].rating + ' out of 5 stars'">
                  <Star v-for="n in 5" :key="n" :size="16" :class="{ filled: n <= reviews[app.id].rating }" />
                </span>
                <span class="model-name">{{ reviews[app.id].model }}</span>
                <Pencil :size="14" /> Edit draft
              </template>
              <template v-else
                ><Star :size="16" />
                {{ owner && published[app.id] ? 'Edit as draft' : 'Rate & review' }}</template
              >
            </button>
            <PublishReview
              v-if="owner && drafts"
              :id="app.id"
              :title="app.title"
              :draft="reviews[app.id]"
              :published="published[app.id]"
              @published="publishedChange"
            />
          </li>
        </ul>
        <dialog
          ref="maturityDialog"
          class="review-dialog"
          aria-labelledby="maturity-title"
          aria-describedby="maturity-description"
          @click.self="maturityDialog?.close()"
        >
          <form method="dialog">
            <div class="dialog-header">
              <span class="collection-label">CLAYWILD</span>
              <TriangleAlert :size="22" aria-hidden="true" />
            </div>
            <h2 id="maturity-title">Mature audience only</h2>
            <p id="maturity-description">
              Claywild contains graphic violence, blood and gore. Please confirm you’re mature before playing.
            </p>
            <div class="dialog-actions">
              <button class="plain" autofocus>Cancel</button>
              <button type="button" class="primary" @click="enterGame">I’m mature, continue</button>
            </div>
          </form>
        </dialog>
        <aside v-if="allowDrafts" class="review-tools" aria-label="My reviews">
          <div>
            <p class="collection-label">
              LOCAL DRAFTS <span>{{ totalReviews }}</span>
            </p>
            <p v-if="drafts">Stored only in this browser. Export a backup before clearing site data.</p>
            <p v-else>Keep personal notes and star ratings in this browser.</p>
          </div>
          <div class="backup-actions">
            <button @click="drafts = !drafts">
              {{ drafts ? 'View public collection' : 'My local drafts' }}
            </button>
            <button v-if="drafts" @click="exportReviews" :disabled="!totalReviews">
              <Download :size="15" /> Export
            </button>
            <button v-if="drafts" @click="backup?.click()"><Upload :size="15" /> Import</button>
            <input ref="backup" type="file" accept=".json,application/json" hidden @change="importReviews" />
          </div>
          <p v-if="drafts" role="status">{{ message }}</p>
        </aside>
        <ReviewDialog
          v-if="allowDrafts && drafts"
          ref="editor"
          :reviews="reviews"
          :published="owner ? published : {}"
          :error="error"
          @save="save"
        />
      </section>
    </main>
    <footer class="site-footer">
      <span>Made out of curiosity.</span>
      <span v-if="offlineReady" class="offline"><Check :size="14" /> Collection ready offline</span>
      <span v-else-if="offlineReady === false" class="offline"
        ><CloudOff :size="14" /> Offline cache unavailable</span
      >
      <span>Always a work in progress <span class="dot">↗</span></span>
    </footer>
  </div>
</template>
