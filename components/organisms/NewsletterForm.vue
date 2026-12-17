<script setup lang="ts">
import type { NewsletterForm } from '~/types/forms'

defineProps<{ compact?: boolean; product?: boolean; dark?: boolean }>()
const form = ref<NewsletterForm>({ email: '', frequency: 'Monthly-ish' })
const { errors, validate } = useFormValidation<NewsletterForm>()
const done = ref(false)

function subscribe() {
  if (!validate({ email: emailError(form.value.email) })) return
  done.value = true
  form.value.email = ''
}
</script>

<template>
  <div :class="{ compact, product, dark }">
    <p v-if="done" role="status">Thanks for trying the form. This demo doesn’t send email.</p>
    <form v-else novalidate @submit.prevent="subscribe">
      <div class="controls">
        <TextInput
          v-model="form.email"
          type="email"
          autocomplete="email"
          aria-label="Email for newsletter"
          :placeholder="product ? 'Your email' : 'Your email address'"
          :invalid="!!errors.email"
          required
        />
        <select v-if="!compact && !product" v-model="form.frequency" aria-label="Email frequency">
          <option>Monthly-ish</option>
          <option>Product launches</option>
        </select>
        <AppButton type="submit">{{ compact ? 'Sign up' : 'Subscribe' }}</AppButton>
      </div>
      <FieldError v-if="errors.email" class="feedback" :message="errors.email" />
    </form>
  </div>
</template>

<style scoped>
.controls { display: flex; flex-wrap: wrap; gap: 12px; }
.controls input { flex: 1 1 210px; color: var(--ink); }
select { padding: 8px; border: 1px solid #838383; border-radius: 6px; background: white; }
.feedback { margin-top: 8px; }
.compact .controls { flex-wrap: nowrap; }
.compact .controls input { flex: 1; min-width: 0; background: var(--wash); }
.compact button { width: auto; flex: none; }
.compact .feedback { color: #ffad95; }
.product .controls { align-items: flex-start; row-gap: 24px; }
.product input { background: transparent; color: inherit; border: 0; border-bottom: 1px solid; border-radius: 0; min-height: 37px; padding: 8px 0; font-size: .875rem; line-height: 20px; }
.product input::placeholder { color: inherit; }
.product button { background: #1f1f1f; color: white; }
.product.dark button { background: white; color: #1f1f1f; }
.product button:hover { background: #ff7444; color: #1f1f1f; }
.product.dark .feedback { color: #ffad95; }
@media (max-width: 600px) {
  .product button { width: 100%; }
  .controls > *:not(button) { width: 100%; }
  .controls input { flex-basis: 100%; }
}
</style>
