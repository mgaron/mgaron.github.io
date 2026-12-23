<script setup lang="ts">
import { computed } from 'vue'
import { colorShares, palette, type Photo } from './season'

const props = defineProps<{ photos: Photo[] }>()
const shares = computed(() => colorShares(props.photos))
</script>

<template>
  <div v-if="photos.length">
    <div class="palette-bar">
      <span
        v-for="{ name, percent } of shares"
        :key="name"
        :style="{ width: percent + '%', background: palette[name] }"
      ></span>
    </div>
    <div class="swatches">
      <span v-for="{ name, percent } of shares" :key="name" :title="percent.toFixed(2) + '%'">
        <i :style="{ background: palette[name] }"></i>{{ name }}
        {{ percent > 0 && percent < 0.5 ? '&lt;1' : Math.round(percent) }}%
      </span>
    </div>
  </div>
  <p v-else>No photos for this period.</p>
</template>
