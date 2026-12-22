<script setup lang="ts">
import type { Review } from '~/types/account'
import type { Product } from '~/types/catalog'
import type { ReviewForm } from '~/types/forms'

const props = defineProps<{ product: Product; initial?: Review; busy: boolean; message: string }>()
const emit = defineEmits<{ close: []; save: [review: Review] }>()
const { validate, errors } = useFormValidation<ReviewForm>()
const form = ref<ReviewForm>({ rating: props.initial?.rating ?? 0, comment: props.initial?.comment || '' })

function submit() {
  const { rating, comment } = form.value
  if (!validate({
    rating: rating >= 1 && rating <= 5 ? '' : 'Select a rating from 1 to 5.',
    comment: comment.trim().length >= 5 ? '' : 'Describe your experience in at least five characters.',
  })) return
  emit('save', {
    slug: props.product.slug, sku: props.product.sku, title: props.product.title, rating,
    comment: comment.trim(), created: new Date().toISOString(),
  })
}
</script>

<template>
  <PanelShell :title="initial ? 'Edit review' : 'Write a review'" @close="$emit('close')">
    <form class="stack" novalidate @submit.prevent="submit">
      <strong>{{ product.title }}</strong>
      <fieldset>
        <legend>Rating</legend>
        <div class="row">
          <label v-for="n in 5" :key="n">
            <input v-model="form.rating" type="radio" :value="n" name="rating" :aria-label="n === 1 ? '1 star' : n + ' stars'">
            <span aria-hidden="true">{{ n }} ★</span>
          </label>
        </div>
        <FieldError :message="errors.rating" />
      </fieldset>
      <label class="stack">
        Your review
        <textarea v-model="form.comment" rows="4" maxlength="800" :aria-invalid="!!errors.comment" />
      </label>
      <FieldError :message="errors.comment || message" />
      <p class="small muted">In this demo, your review is visible only to you.</p>
      <AppButton type="submit" :busy="busy">Save review</AppButton>
    </form>
  </PanelShell>
</template>

<style scoped>
fieldset label { cursor: pointer; position: relative; }
fieldset .row { gap: 8px; padding-block: 8px; }
input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
label span { display: block; padding: 8px 10px; border: 1px solid #999; border-radius: 8px; }
input:checked + span { background: #ffbf9d; border-color: var(--ink); }
input:focus-visible + span { outline: 3px solid var(--blue); }
textarea { padding: 12px; border: 1px solid #888; border-radius: 6px; resize: vertical; }
</style>
