<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Star, Trash2, X, HardDrive } from '@lucide/vue'
import type { Review, Reviews } from './reviews'

const props = defineProps<{ reviews: Reviews; published: Reviews; error: string }>()
const emit = defineEmits<{ save: [id: string, review: Review | null] }>()
const dialog = ref<HTMLDialogElement>()
const id = ref('')
const title = ref('')
const draft = ref<Review>({ rating: 0, model: '', wentWell: '', wentWrong: '' })
const hovered = ref(0)
const confirming = ref(false)
const models = computed(() =>
  [
    ...new Set(
      Object.values(props.reviews)
        .map((r) => r.model)
        .filter(Boolean),
    ),
  ].sort(),
)

async function open(key: string, name: string) {
  id.value = key
  title.value = name
  const initial = props.reviews[key] ?? props.published[key]
  draft.value = initial ? { ...initial } : { rating: 0, model: '', wentWell: '', wentWrong: '' }
  hovered.value = 0
  confirming.value = false
  await nextTick()
  dialog.value?.showModal()
  dialog.value?.querySelector<HTMLInputElement>('input[value="' + (draft.value.rating || 1) + '"]')?.focus()
}
function save() {
  const { rating, model, wentWell, wentWrong } = draft.value
  emit('save', id.value, {
    rating,
    model: model.trim(),
    wentWell: wentWell.trim(),
    wentWrong: wentWrong.trim(),
  })
}
defineExpose({ open, close: () => dialog.value?.close() })
</script>

<template>
  <dialog class="review-dialog" ref="dialog" aria-labelledby="review-title">
    <form @submit.prevent="save" autocomplete="off">
      <div class="dialog-header">
        <span class="collection-label">LOCAL DRAFT</span>
        <button class="icon-button" type="button" aria-label="Close review" @click="dialog?.close()">
          <X :size="20" />
        </button>
      </div>
      <h2 id="review-title">{{ title }}</h2>
      <fieldset>
        <legend>My rating</legend>
        <div class="stars" @mouseleave="hovered = 0">
          <label
            v-for="n in 5"
            :key="n"
            @mouseenter="hovered = n"
            :class="{ filled: n <= (hovered || draft.rating) }"
          >
            <input
              type="radio"
              name="stars"
              v-model="draft.rating"
              :value="n"
              required
              :aria-label="n + (n === 1 ? ' star' : ' stars')"
            />
            <Star :size="31" :stroke-width="1.5" />
          </label>
          <span>{{ draft.rating ? draft.rating + ' / 5' : 'Choose 1–5 stars' }}</span>
        </div>
      </fieldset>
      <label class="field"
        >Model used to create it
        <input v-model="draft.model" list="models" placeholder="Enter a model name" spellcheck="false" />
      </label>
      <datalist id="models"><option v-for="model in models" :key="model" :value="model" /></datalist>
      <label class="field"
        >What went well
        <textarea
          v-model="draft.wentWell"
          rows="3"
          placeholder="What would you keep?"
          spellcheck="false"
        ></textarea>
      </label>
      <label class="field"
        >What went wrong
        <textarea
          v-model="draft.wentWrong"
          rows="3"
          placeholder="What would you change?"
          spellcheck="false"
        ></textarea>
      </label>
      <p class="privacy"><HardDrive :size="15" /> Saved only in this browser on this device.</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <div v-if="confirming" class="dialog-actions">
        <span>Delete this draft?</span>
        <button type="button" class="plain" @click="confirming = false">Keep</button>
        <button type="button" class="danger" @click="emit('save', id, null)">Delete</button>
      </div>
      <div v-else class="dialog-actions">
        <button
          v-if="reviews[id]"
          type="button"
          class="icon-button remove"
          aria-label="Delete draft"
          @click="confirming = true"
        >
          <Trash2 :size="18" />
        </button>
        <button type="button" class="plain" @click="dialog?.close()">Cancel</button>
        <button type="submit" class="primary">Save draft</button>
      </div>
    </form>
  </dialog>
</template>
