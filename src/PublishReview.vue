<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { Globe, X } from '@lucide/vue'
import type { Review, Reviews } from './reviews'

const props = defineProps<{ id: string; title: string; draft?: Review; published?: Review }>()
const emit = defineEmits<{ published: [reviews: Reviews, commit: string] }>()
const dialog = ref<HTMLDialogElement>()
const error = ref('')
const busy = ref(false)
const removing = ref(false)
const preview = ref<Review>()
const changed = computed(() => props.draft && JSON.stringify(props.draft) !== JSON.stringify(props.published))
async function open(remove: boolean) {
  removing.value = remove
  preview.value = remove ? props.published : props.draft
  error.value = ''
  await nextTick()
  dialog.value?.showModal()
}
async function publish() {
  if (busy.value) return
  busy.value = true
  try {
    const response = await fetch('/api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Collection-Editor': '1' },
      body: JSON.stringify({
        id: props.id,
        previous: props.published ?? null,
        review: removing.value ? null : preview.value,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      error.value = data.error || 'Could not publish.'
      return
    }
    dialog.value?.close()
    emit('published', data.reviews, data.commit)
  } catch {
    error.value = 'Cannot reach the local editor. Check the repository before retrying.'
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <div class="publish-tools" v-if="published || draft">
    <button v-if="changed" @click="open(false)">
      <Globe :size="15" /> {{ published ? 'Publish changes' : 'Publish review' }}
    </button>
    <span v-else>Published</span>
    <button v-if="published" @click="open(true)">Unlist</button>
  </div>
  <dialog
    ref="dialog"
    class="review-dialog"
    :aria-labelledby="'publish-' + id"
    @cancel="busy && $event.preventDefault()"
  >
    <div class="review-body" v-if="preview">
      <div class="dialog-header">
        <span class="collection-label">{{ removing ? 'UNLIST REVIEW' : 'PUBLIC PREVIEW' }}</span>
        <button class="icon-button" :disabled="busy" aria-label="Close" @click="dialog?.close()">
          <X :size="20" />
        </button>
      </div>
      <h2 :id="'publish-' + id">{{ title }}</h2>
      <strong>{{ preview.rating }} / 5 stars</strong>
      <dl class="review-detail">
        <template v-if="preview.model"
          ><dt>Model used</dt>
          <dd>{{ preview.model }}</dd></template
        >
        <template v-if="preview.wentWell"
          ><dt>What went well</dt>
          <dd>{{ preview.wentWell }}</dd></template
        >
        <template v-if="preview.wentWrong"
          ><dt>What went wrong</dt>
          <dd>{{ preview.wentWrong }}</dd></template
        >
      </dl>
      <p>
        {{
          removing
            ? 'This removes this review from the site. The previous text stays in public Git history.'
            : 'This posts only the review above under your name on mgaron.github.io and records it in public Git history.'
        }}
      </p>
      <p v-if="error" role="alert">{{ error }}</p>
      <div class="dialog-actions">
        <button class="plain" :disabled="busy" @click="dialog?.close()">Cancel</button>
        <button :class="removing ? 'danger' : 'primary'" :disabled="busy" @click="publish">
          {{ busy ? 'Please wait…' : removing ? 'Confirm unlist' : 'Publish to site' }}
        </button>
      </div>
    </div>
  </dialog>
</template>
