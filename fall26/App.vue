<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import {
  ArrowDownWideNarrow,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  MapPin,
  Palette,
  X,
} from '@lucide/vue'
import {
  condition,
  dates,
  featured,
  formatDay,
  metrics,
  monthName,
  months,
  photos,
  weather,
  yearColor,
  years,
  type Photo,
  type Year,
} from './season'
import Timeline from './Timeline.vue'
import Gallery from './Gallery.vue'
import Colors from './Colors.vue'

const mode = ref<Year | 'compare'>(2026)
const visibleYears = computed(() => (mode.value === 'compare' ? years : [mode.value]))
const selection = ref<string[]>([])
const color = ref('')
const order = ref('Featured')
const chosenDates = computed(() =>
  selection.value.length ? dates.filter((d) => d >= selection.value[0] && d <= selection.value[1]) : dates,
)
const ranges = months.map((m) => dates.filter((d) => d.startsWith(m)))
const selectedMonth = computed(() =>
  ranges.findIndex((r) => r[0] === selection.value[0] && r.at(-1) === selection.value[1]),
)
const period = computed(() => {
  const [start, end] = selection.value
  if (!start) return 'All months'
  if (selectedMonth.value !== -1) return monthName(start.slice(0, 2))
  return formatDay(start) + (start === end ? '' : ' – ' + formatDay(end))
})
function resetFilters() {
  selection.value = []
  color.value = ''
}
function selectMonth(e: Event) {
  const range = ranges[Number((e.target as HTMLSelectElement).value)]
  selection.value = range ? [range[0], range[range.length - 1]] : []
}
const colorOptions = computed(() =>
  [...new Set(photos.filter((p) => visibleYears.value.includes(p.year)).map((p) => p.dominant))].sort(),
)
const summaries = computed(() =>
  visibleYears.value.map((year) => {
    const periodPhotos = photos.filter((p) => p.year === year && chosenDates.value.includes(p.day))
    const items = periodPhotos.filter((p) => !color.value || p.dominant === color.value)
    if (order.value === 'Featured') items.sort(featured)
    if (order.value === 'Newest first') items.reverse()
    const days = chosenDates.value.map((d) => weather[year][d])
    const mean = (metric: 'temperature' | 'humidity') => days.reduce((s, d) => s + d[metric], 0) / days.length
    return {
      year,
      periodPhotos,
      items,
      stats: {
        temperature: { name: 'Mean temp.', value: mean('temperature').toFixed(1) },
        humidity: { name: 'Humidity', value: mean('humidity').toFixed(0) },
        precipitation: {
          name: 'Precip. total',
          value: days.reduce((s, d) => s + d.precipitation, 0).toFixed(1),
        },
        wind: { name: 'Peak wind', value: Math.max(...days.map((d) => d.wind)).toFixed(1) },
      },
    }
  }),
)
const info = ref<HTMLDialogElement>()
const viewer = ref<HTMLDialogElement>()
const current = ref<Photo>()
const sequence = computed(() => summaries.value.find((s) => s.year === current.value?.year)?.items ?? [])
const index = computed(() => sequence.value.findIndex((p) => p.name === current.value?.name))
async function view(photo: Photo) {
  current.value = photo
  await nextTick()
  viewer.value?.showModal()
}
function step(direction: number) {
  const items = sequence.value
  current.value = items[(index.value + direction + items.length) % items.length]
}
const weatherFields = ['temperature', 'humidity', 'precipitation', 'wind'] as const
</script>

<template>
  <header>
    <div class="wrap row">
      <h1><img src="./maple.svg" alt="" />Autumn Leaves</h1>
      <span class="place"><MapPin :size="16" />Boston, MA</span>
      <nav aria-label="Season">
        <button v-for="year of years" :key="year" :aria-pressed="mode === year" @click="mode = year">
          {{ year }}
        </button>
        <button :aria-pressed="mode === 'compare'" @click="mode = 'compare'">
          <ChartNoAxesCombined :size="17" />Compare
        </button>
      </nav>
      <button
        class="about"
        aria-label="About the archive"
        title="About the archive"
        @click="info?.showModal()"
      >
        <Info :size="21" />
      </button>
    </div>
  </header>
  <main class="wrap">
    <Timeline :years="visibleYears" :selection="selection" @select="selection = $event" />
    <div class="row tools">
      <h2>{{ mode === 'compare' ? 'Season comparison' : 'Photo gallery' }}</h2>
      <span v-if="mode !== 'compare'" class="count"
        >{{ summaries[0].items.length }} {{ summaries[0].items.length === 1 ? 'photo' : 'photos' }}</span
      >
      <div class="filters">
        <label>
          <CalendarDays />{{ period }}<ChevronDown />
          <select
            aria-label="Month"
            :value="selectedMonth < 0 && selection.length ? -2 : selectedMonth"
            @change="selectMonth"
          >
            <option value="-1">All months</option>
            <option v-if="selectedMonth < 0 && selection.length" value="-2">{{ period }}</option>
            <option v-for="(m, i) of months" :value="i" :key="m">{{ monthName(m) }}</option>
          </select>
        </label>
        <label
          ><Palette />{{ color ? color[0].toUpperCase() + color.slice(1) : 'All colors' }}<ChevronDown />
          <select aria-label="Dominant photo color" v-model="color">
            <option value="">All colors</option>
            <option v-for="key of colorOptions" :key="key" :value="key">
              {{ key[0].toUpperCase() + key.slice(1) }}
            </option>
          </select>
        </label>
        <label
          ><ArrowDownWideNarrow />{{ order }}<ChevronDown />
          <select aria-label="Sort photos" v-model="order">
            <option>Featured</option>
            <option>Newest first</option>
            <option>Oldest first</option>
          </select>
        </label>
        <button
          v-if="selection.length || color"
          class="reset"
          @click="resetFilters"
        >
          Reset
        </button>
      </div>
    </div>
    <div :class="{ comparison: mode === 'compare' }">
      <section v-for="{ year, items, periodPhotos, stats } of summaries" :key="year">
        <div v-if="mode === 'compare'" class="summary">
          <div class="row">
            <h2 :style="{ color: yearColor[year] }">{{ year }}</h2>
            <span class="count"
              >{{ formatDay(chosenDates[0])
              }}{{
                chosenDates.length > 1 ? ' – ' + formatDay(chosenDates[chosenDates.length - 1]) : ''
              }}</span
            >
          </div>
          <div class="stats">
            <div v-for="(stat, key) in stats" :key="key">
              <span>{{ stat.name }}</span><strong>{{ stat.value }}{{ metrics[key].unit }}</strong>
            </div>
          </div>
          <div class="row">
            <b>Leaf color</b><span class="count">{{ periodPhotos.length }} photos</span>
          </div>
          <Colors :photos="periodPhotos" />
          <small v-if="color">Gallery filtered to {{ items.length }} {{ color }} photos</small>
        </div>
        <Gallery :items="items" @view="view" />
      </section>
    </div>
  </main>
  <footer class="wrap row">
    <span
      >Boston weather by <a href="https://open-meteo.com/en/docs/historical-weather-api">Open-Meteo</a> ·
      <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></span
    >
    <button @click="info?.showModal()">About the data</button>
  </footer>

  <dialog ref="info" aria-label="About the archive" class="info" @click.self="info?.close()">
    <div>
      <button class="close" aria-label="Close" @click="info?.close()"><X /></button>
      <h2>About this archive</h2>
      <p>
        {{ photos.length }} photographs from 2025 and 2026, arranged by the local dates recorded by the
        camera. Featured starts with a selection from each year.
      </p>
      <h3>Weather</h3>
      <p>
        Both seasons use daily
        <a href="https://open-meteo.com/en/docs/historical-weather-api">Open-Meteo</a> estimates for Boston,
        MA, including photos taken elsewhere. The timeline covers May 1 through December 21, Eastern time.
        Comparisons use every day in the selected period, including days without photos.
      </p>
      <p>
        Temperature and relative humidity are daily means. Precipitation is a total and wind is the maximum
        speed. Weather data adapted under
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
      </p>
      <h3>Leaf color</h3>
      <p>
        Each photo contributes equally. Percentages estimate the share of pixels in each color group across
        the whole frame. Lighting, background and photo counts can affect the results. Gaps in the color chart
        indicate days without photos.
      </p>
      <p>
        Choose a month or drag across the chart to compare dates. The color filter narrows the gallery by
        dominant color and keeps the full period in the summaries.
      </p>
    </div>
  </dialog>

  <dialog
    ref="viewer"
    class="viewer"
    aria-label="Photo details"
    @click.self="viewer?.close()"
    @close="current = undefined"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
  >
    <div v-if="current" class="details">
      <button class="close" aria-label="Close" @click="viewer?.close()"><X /></button>
      <div class="full" :style="{ backgroundImage: 'url(' + current.thumb + ')' }">
        <img :key="current.date + current.name" :src="current.original" :alt="current.name" />
        <template v-if="sequence.length > 1">
          <button aria-label="Previous photo" @click="step(-1)"><ChevronLeft /></button>
          <button aria-label="Next photo" @click="step(1)"><ChevronRight /></button>
        </template>
      </div>
      <div class="description">
        <small>{{ index + 1 }} of {{ sequence.length }} · {{ current.name }}</small>
        <h2>{{ formatDay(current.day) }}, {{ current.year }}</h2>
        <span class="condition"
          ><component :is="condition(current.weather.code).icon" :size="20" />{{
            condition(current.weather.code).name
          }}
          · Boston, MA</span
        >
        <div class="stats">
          <div v-for="field in weatherFields" :key="field">
            <span>{{ metrics[field].label }}</span>
            <strong>{{ current.weather[field] }}{{ metrics[field].unit }}</strong>
          </div>
        </div>
        <b>Leaf color</b>
        <Colors :photos="[current]" />
        <a class="download" :href="current.original" :download="current.name"
          ><Download :size="18" /> Download original</a
        >
      </div>
    </div>
  </dialog>
</template>
