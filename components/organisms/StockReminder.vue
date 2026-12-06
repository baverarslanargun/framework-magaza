<script setup lang="ts">
import type { Version } from '~/types/configurator'
import type { LoginForm } from '~/types/forms'

defineProps<{ model: string; version: Version; option: string }>()
const emit = defineEmits<{ submit: []; close: [] }>()

type ReminderForm = Pick<LoginForm, 'email'>
const form = ref<ReminderForm>({ email: '' })
const { errors, validate } = useFormValidation<ReminderForm>()
const id = useId()

function submit() {
  if (!validate({ email: emailError(form.value.email) })) {
    document.getElementById(id)?.focus()
    return
  }
  emit('submit')
}
</script>

<template>
  <PanelShell shopping class="restock" title="We’re on it - Get notified the moment these items are back in stock." @close="emit('close')">
    <template #illustration><img :src="version.product.images[0]" :alt="model"></template>
    <form novalidate autocomplete="off" @submit.prevent="submit">
      <div class="items">
        <strong>{{ model }}</strong>
        <span>{{ version.media?.name }}</span>
        <span>{{ option }}</span>
      </div>
      <div>
        <label :for="id" class="sr-only">Email address</label>
        <TextInput :id="id" v-model="form.email" type="email" placeholder="Email address" autofocus
          required @update:model-value="errors.email && validate({ email: emailError($event) })"
          :invalid="!!errors.email" :aria-describedby="errors.email ? id + '-error' : id + '-note'" />
        <FieldError :id="id + '-error'" :message="errors.email" />
      </div>
      <p :id="id + '-note'" class="note">Demo only. Use a sample address. We’ll save the option on this device without storing your address or sending email.</p>
      <div class="actions">
        <AppButton variant="outline" @click="emit('close')">Cancel</AppButton>
        <AppButton type="submit">Submit</AppButton>
      </div>
    </form>
  </PanelShell>
</template>

<style scoped>
dialog.restock.center { max-height: calc(100dvh - 38px); }
dialog.restock.center :deep(.sheet) { display: grid; max-height: inherit; padding: 0; scrollbar-width: auto; }
dialog.restock :deep(.panel-top) { padding: 40px 24px 0; }
dialog.restock :deep(.panel-heading h2) { line-height: 30px; }
dialog.restock :deep(.panel-top > button) {
  top: 20px; right: 20px; border-radius: 50%; width: 40px; height: 40px; background: rgb(255 255 255 / 55%);
}
dialog.restock :deep(.panel-top > button:hover) { background: white; }
dialog.restock :deep(.panel-body) { padding: 24px; }
img { display: block; width: 100%; aspect-ratio: 1056 / 1290; object-fit: cover; }
form { display: grid; gap: 24px; }
.items { display: grid; gap: 4px; line-height: 24px; }
input[type=email] { min-height: 37px; border-radius: 8px; padding: 7px 12px; font-size: .875rem; line-height: 20px; }
input[aria-invalid=false] { border-color: transparent; background: #f2f1f0; }
input:focus { outline: 2px solid #1266c5; outline-offset: 2px; }
.note { font-size: .875rem; line-height: 20px; color: #565250; }
.actions { display: flex; flex-wrap: wrap; gap: 12px; }
.actions .btn { min-width: 87px; min-height: 42px; }
@media (width < 1024px) {
  dialog.restock.center :deep(.sheet) { position: relative; }
  .actions { margin-top: 8px; }
  .note { order: 1; }
}
@media (min-width: 1024px) {
  dialog.restock.center { width: 896px; top: 32px; max-height: calc(100dvh - 64px); }
  dialog.restock.center :deep(.sheet) { grid-template-columns: repeat(2, 1fr); grid-template-rows: auto 1fr; }
  dialog.restock :deep(.panel-top) { padding: 64px 56px 0; }
  dialog.restock :deep(.panel-body) { padding: 24px 56px 56px; }
  img { grid-area: 1 / 2 / 3 / 3; height: 100%; min-height: 547px; object-position: center; }
  .note { min-height: 64px; margin-top: -8px; }
}
</style>
