<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import {
  dates,
  months,
  monthName,
  weather,
  photos,
  formatDay,
  yearColor,
  palette,
  metrics,
  colorShares,
  type Year,
  type Metric,
} from './season'

const props = defineProps<{ years: readonly Year[]; selection: string[] }>()
const emit = defineEmits<{ select: [range: string[]] }>()
const metric = ref<Metric>('temperature')
const chart = ref<SVGSVGElement>()
const width = ref(900)
const resize = new ResizeObserver(([entry]) => (width.value = entry.contentRect.width))
onMounted(() => resize.observe(chart.value!))
onUnmounted(() => resize.disconnect())

const left = 36
const height = 132
const step = computed(() => (width.value - left - 4) / dates.length)
const x = (i: number) => left + step.value * (i + 0.5)
const monthTicks = months.map((m) => ({ label: monthName(m).slice(0, 3), index: dates.indexOf(m + '-01') }))
const series = computed(() =>
  props.years.map((year) => ({
    year,
    values: dates.map((day) => (metric.value === 'colors' ? 0 : weather[year][day][metric.value])),
  })),
)
const scale = computed(() => {
  const values = series.value.flatMap((s) => s.values)
  if (metric.value === 'colors' || metric.value === 'humidity') return [0, 25, 50, 75, 100]
  const min = Math.floor(Math.min(0, ...values) / 10) * 10
  const interval = 10
  const ticks = Math.ceil((Math.max(...values) - min) / interval)
  return Array.from({ length: ticks + 1 }, (_, i) => min + i * interval)
})
const y = (value: number) => {
  const max = scale.value[scale.value.length - 1]
  return 10 + (height * (max - value)) / (max - scale.value[0])
}
const lines = computed(() =>
  series.value.map(({ year, values }) => {
    const path = values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(2) + ',' + y(v).toFixed(2)).join('')
    return { year, path, fill: path + 'V142H' + x(0) + 'Z', color: yearColor[year] }
  }),
)
const days = computed(() =>
  props.years.map((year) => ({
    year,
    observations: dates.map((day) => {
      const items = photos.filter((p) => p.year === year && p.day === day)
      return { count: items.length, shares: colorShares(items).filter((s) => s.percent > 0) }
    }),
  })),
)
const cursor = ref<number>()
const active = computed(
  () =>
    cursor.value ??
    (props.selection.length && props.selection[0] === props.selection[1]
      ? dates.indexOf(props.selection[0])
      : undefined),
)
const start = ref<number>()
const brush = computed(() => {
  if (start.value !== undefined && active.value !== undefined)
    return [Math.min(start.value, active.value), Math.max(start.value, active.value)]
  return props.selection.map((d) => dates.indexOf(d))
})
function position(e: PointerEvent) {
  const pos = e.clientX - chart.value!.getBoundingClientRect().left - left
  return Math.min(dates.length - 1, Math.max(0, Math.floor(pos / step.value)))
}
function begin(e: PointerEvent) {
  if (e.button !== 0) return
  chart.value!.setPointerCapture(e.pointerId)
  start.value = cursor.value = position(e)
}
function end(e: PointerEvent) {
  if (start.value === undefined) return
  cursor.value = position(e)
  emit(
    'select',
    brush.value.map((i) => dates[i]),
  )
  cancel()
}
function cancel() {
  start.value = cursor.value = undefined
}
function key(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    cancel()
    emit('select', [])
    return
  }
  if (e.key === 'Enter' && active.value !== undefined)
    emit('select', [dates[active.value], dates[active.value]])
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
  e.preventDefault()
  cursor.value = Math.max(
    0,
    Math.min(dates.length - 1, (active.value ?? brush.value[0] ?? 0) + (e.key === 'ArrowLeft' ? -1 : 1)),
  )
}
</script>

<template>
  <section class="timeline">
    <div class="row chart-head">
      <h2>Season timeline</h2>
      <div class="metrics">
        <button
          v-for="({ label, icon }, name) of metrics"
          :key="name"
          :aria-pressed="metric === name"
          @click="metric = name"
        >
          <component :is="icon" :size="17" />{{ label }}
        </button>
      </div>
    </div>
    <div class="plot">
      <svg
        ref="chart"
        width="100%"
        height="174"
        tabindex="0"
        role="slider"
        aria-label="Timeline. Arrow keys to explore, Enter to select a date, Escape to reset."
        :aria-valuemax="dates.length - 1"
        :aria-valuenow="active ?? brush[0] ?? 0"
        :aria-valuetext="formatDay(dates[active ?? brush[0] ?? 0])"
        @pointermove="cursor = position($event)"
        @pointerdown="begin"
        @pointerup="end"
        @pointercancel="cancel"
        @pointerleave="start === undefined && cancel()"
        @keydown="key"
        @blur="cancel"
      >
        <defs>
          <linearGradient
            v-for="line of lines"
            :id="'area' + line.year"
            :key="line.year"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop :stop-color="line.color" stop-opacity=".23" />
            <stop offset="1" :stop-color="line.color" stop-opacity=".015" />
          </linearGradient>
        </defs>
        <g v-for="m in monthTicks" :key="m.index">
          <text :x="x(m.index)" y="166" :text-anchor="m.index === 0 ? 'start' : 'middle'">{{ m.label }}</text>
        </g>
        <g v-if="metric !== 'colors'">
          <g v-for="tick of scale" :key="tick">
            <text x="27" text-anchor="end" :y="y(tick) + 4">
              {{ tick }}{{ metric === 'temperature' ? '°' : metric === 'humidity' ? '%' : '' }}
            </text>
            <line class="gridline" :x1="left" x2="100%" :y1="y(tick)" :y2="y(tick)" />
          </g>
          <g v-for="line of lines" :key="line.year">
            <path :d="line.fill" :fill="'url(#area' + line.year + ')'" />
            <path :d="line.path" :stroke="line.color" stroke-width="2" fill="none" stroke-linejoin="round" />
          </g>
        </g>
        <g
          v-else
          v-for="({ year, observations }, n) of days"
          :key="year"
          :transform="'translate(0,' + (10 + (n * height) / years.length) + ')'"
        >
          <text x="0" :y="height / years.length / 2">{{ year }}</text>
          <rect :x="left" :width="width - left - 4" :height="height / years.length - 6" fill="#f6f4ef" />
          <g v-for="(observation, i) of observations" :key="i">
            <rect
              v-for="(s, j) of observation.shares"
              :key="s.name"
              :fill="palette[s.name]"
              :x="x(i) - step / 2"
              :width="step"
              :height="((height / years.length - 6) * s.percent) / 100"
              :y="
                ((height / years.length - 6) *
                  observation.shares.slice(0, j).reduce((sum, c) => sum + c.percent, 0)) /
                100
              "
            />
          </g>
        </g>
        <rect
          v-if="brush.length && brush[0] !== brush[1]"
          :x="x(brush[0]) - step / 2"
          y="8"
          :width="(brush[1] - brush[0] + 1) * step"
          height="136"
          fill="#ae4f22"
          fill-opacity=".12"
          stroke="#a94822"
        />
        <g v-if="active !== undefined">
          <line :x1="x(active)" :x2="x(active)" y1="6" y2="144" stroke="#544a42" stroke-dasharray="4 3" />
          <template v-if="metric !== 'colors'">
            <circle
              v-for="s of series"
              :key="s.year"
              :cx="x(active)"
              :cy="y(s.values[active])"
              r="4.5"
              :fill="yearColor[s.year]"
              stroke="white"
              stroke-width="2"
            />
          </template>
        </g>
      </svg>
      <div
        v-if="active !== undefined"
        class="tip"
        :class="{ flip: x(active) > width / 2 }"
        :style="{ left: x(active) + 'px' }"
      >
        <strong>{{ formatDay(dates[active]) }}</strong>
        <div v-for="({ year, observations }, i) of days" :key="year">
          <b :style="{ color: yearColor[year] }">{{ year }}</b>
          <span v-if="metric !== 'colors'">{{ series[i].values[active] }}{{ metrics[metric].unit }} · </span>
          {{ observations[active].count }} {{ observations[active].count === 1 ? 'photo' : 'photos' }}
          <div v-if="metric === 'colors'" class="swatches">
            <span v-for="s in observations[active].shares" :key="s.name"
              ><i :style="{ background: palette[s.name] }"></i>{{ s.name }} {{ Math.round(s.percent) }}%</span
            >
          </div>
        </div>
      </div>
    </div>
    <div class="chart-foot">
      <div class="swatches" v-if="metric === 'colors'">
        <span v-for="(hex, name) in palette" :key="name"><i :style="{ background: hex }"></i>{{ name }}</span>
      </div>
      <div v-else class="swatches">
        <span v-for="year of years" :key="year"
          ><i :style="{ background: yearColor[year] }"></i>{{ year }}</span
        >
        {{
          {
            temperature: 'Mean temperature',
            humidity: 'Mean humidity',
            precipitation: 'Total precipitation',
            wind: 'Max wind speed',
          }[metric]
        }}
        ({{ metrics[metric].unit.trim() }})
      </div>
      <span>Click a day or drag to select a date range</span>
    </div>
  </section>
</template>
