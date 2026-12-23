<script setup lang="ts">
import { Download } from '@lucide/vue'
import { condition, formatDay, type Photo } from './season'
defineProps<{ items: Photo[] }>()
defineEmits<{ view: [photo: Photo] }>()
</script>

<template>
  <div class="gallery">
    <article v-for="p of items" :key="p.date + p.name">
      <button
        class="tile"
        @click="$emit('view', p)"
        :aria-label="'View ' + p.name + ' from ' + formatDay(p.day) + ', ' + p.year"
      >
        <img :src="p.thumb" loading="lazy" :alt="p.dominant + ' leaf detail, ' + formatDay(p.day)" />
        <span class="caption">
          {{ formatDay(p.day) }}
          <span
            ><component :is="condition(p.weather.code).icon" :size="16" />{{
              Math.round(p.weather.temperature)
            }}°C</span
          >
        </span>
      </button>
      <a
        class="quick"
        :href="p.original"
        :download="p.name"
        title="Download original"
        :aria-label="'Download original ' + p.name"
        ><Download :size="18"
      /></a>
    </article>
  </div>
  <p v-if="!items.length" class="no-photos">No photos match these filters.</p>
</template>
