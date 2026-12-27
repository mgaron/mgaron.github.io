<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Download, Upload, Search, Star, Pencil, X, Check, CloudOff } from '@lucide/vue'
import ReviewDialog from './ReviewDialog.vue'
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

const query = ref('')
const reviews = ref<Reviews>({})
const editor = ref<InstanceType<typeof ReviewDialog>>()
const error = ref('')
const message = ref('')
const backup = ref<HTMLInputElement>()
const offlineReady = ref<boolean | null>(null)
const catalogItems = catalog.map((app) => ({ ...app, title: titleText(app.title) }))
const totalReviews = computed(() => Object.keys(reviews.value).length)

function load() {
  try {
    reviews.value = readReviews()
    error.value = ''
  } catch {
    error.value = 'Reviews could not be loaded. Check browser storage before saving.'
  }
}
load()
function sync(event: StorageEvent) {
  if (event.key === null || event.key === storageKey) load()
}
onMounted(() => {
  window.addEventListener('storage', sync)
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(() => {
      offlineReady.value = true
    })
    navigator.serviceWorker.register('/collection-worker.js').catch(() => {
      if (!navigator.serviceWorker.controller) offlineReady.value = false
    })
  } else {
    offlineReady.value = false
  }
})
onUnmounted(() => window.removeEventListener('storage', sync))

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
    message.value = review ? 'Review saved on this device.' : 'Review deleted.'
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
  const results = items.filter((app) => matches(terms, app.title, app.path, reviews.value[app.id]))
  if (sort.value === 'featured' || sort.value === 'random') return results
  return results.sort((a, b) => {
    if (sort.value === 'highest' || sort.value === 'lowest') {
      const left = reviews.value[a.id]?.rating,
        right = reviews.value[b.id]?.rating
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
      <span class="header-note">A personal collection</span>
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
            <a class="app-card" :href="app.path" :aria-label="`Open ${app.title}`">
              <img class="card-image" :src="app.image" alt="" loading="lazy" width="1200" height="900" />
              <div class="card-shade"></div>
              <div class="card-top">
                <div>
                  <span class="card-path">/{{ app.id }}</span>
                  <h2>{{ app.title }}</h2>
                </div>
                <span class="open-icon" aria-hidden="true">↗</span>
              </div>
              <div class="card-bottom">
                <span class="build-date"
                  ><span class="meta-label">BUILT</span
                  ><time :datetime="app.date || undefined">{{ formatDate(app.date) }}</time></span
                >
                <span class="build-hash" title="Source build or latest publish commit for this application"
                  ><span class="meta-label">BUILD</span><code>{{ app.hash || 'unpublished' }}</code></span
                >
              </div>
            </a>
            <button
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
                <Pencil :size="14" /> Edit
              </template>
              <template v-else><Star :size="16" /> Rate &amp; review</template>
            </button>
          </li>
        </ul>
        <aside class="review-tools" aria-label="My reviews">
          <div>
            <p class="collection-label">
              MY REVIEWS <span>{{ totalReviews }}</span>
            </p>
            <p>Stored only in this browser. Export a backup before clearing site data.</p>
            <p v-if="offlineReady" class="offline"><Check :size="14" /> Collection ready offline</p>
            <p v-else-if="offlineReady === false" class="offline">
              <CloudOff :size="14" /> Offline cache unavailable
            </p>
          </div>
          <div class="backup-actions">
            <button @click="exportReviews" :disabled="!totalReviews"><Download :size="15" /> Export</button>
            <button @click="backup?.click()"><Upload :size="15" /> Import</button>
            <input ref="backup" type="file" accept=".json,application/json" hidden @change="importReviews" />
          </div>
          <p role="status">{{ message }}</p>
        </aside>
        <ReviewDialog ref="editor" :reviews="reviews" :error="error" @save="save" />
      </section>
    </main>
    <footer class="site-footer">
      <span>Made out of curiosity.</span><span>Always a work in progress <span class="dot">↗</span></span>
    </footer>
  </div>
</template>
