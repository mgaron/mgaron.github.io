<script setup lang="ts">
import { ref } from 'vue'
import { Star, X, ChevronRight, Globe } from '@lucide/vue'
import type { Review } from './reviews'

defineProps<{ title: string; review: Review }>()
const panel = ref<HTMLDialogElement>()
</script>
<template>
  <button
    class="published-link"
    aria-haspopup="dialog"
    @click="panel?.showModal()"
    :aria-label="`Read Mike’s review of ${title}, ${review.rating} of 5 stars`"
  >
    Mike’s rating
    <span class="mini-stars" aria-hidden="true">
      <Star v-for="n in 5" :key="n" :size="16" :class="{ filled: n <= review.rating }" />
    </span>
    <ChevronRight :size="15" aria-hidden="true" />
  </button>
  <dialog class="review-dialog" ref="panel" :aria-label="'Mike’s review of ' + title">
    <div class="review-body">
      <div class="dialog-header">
        <span class="collection-label">MIKE’S REVIEW</span>
        <button class="icon-button" aria-label="Close review" @click="panel?.close()">
          <X :size="20" />
        </button>
      </div>
      <h2>{{ title }}</h2>
      <div class="mini-stars">
        <Star v-for="n in 5" :key="n" :size="23" :class="{ filled: n <= review.rating }" />
        <strong>{{ review.rating }} / 5</strong>
      </div>
      <dl class="review-detail">
        <template v-if="review.model"
          ><dt>Model used</dt>
          <dd>{{ review.model }}</dd></template
        >
        <template v-if="review.wentWell"
          ><dt>What went well</dt>
          <dd>{{ review.wentWell }}</dd></template
        >
        <template v-if="review.wentWrong"
          ><dt>What went wrong</dt>
          <dd>{{ review.wentWrong }}</dd></template
        >
      </dl>
      <p class="privacy"><Globe :size="15" /> Public review by Mike Garon</p>
    </div>
  </dialog>
</template>
