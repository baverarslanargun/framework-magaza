<script setup lang="ts">
import type { LoginForm } from '~/types/forms'

const props = defineProps<{ slug: string; option: string }>()
const id = useId()
const form = ref<Pick<LoginForm, 'email'> & { newsletter: boolean }>({ email: '', newsletter: false })
const touched = ref(false)
const message = ref('')
const error = computed(() => emailError(form.value.email))

function submit() {
  touched.value = true
  if (error.value) return
  try {
    localStorage.setItem('restock:' + props.slug, props.option)
    message.value = 'Reminder saved on this device. No email was sent.'
    touched.value = false
    form.value = { email: '', newsletter: false }
  } catch {
    message.value = 'Allow storage in your browser and try again.'
  }
}
</script>

<template>
  <form class="stack" autocomplete="off" novalidate @submit.prevent="submit" @input="message = ''">
    <strong>Get notified when this item comes back in stock</strong>
    <div>
      <label class="sr-only" :for="id">Email address</label>
      <TextInput
        :id="id"
        v-model="form.email"
        type="email"
        required
        placeholder="Email address"
        :invalid="touched && !!error"
        :aria-describedby="id + (touched && error ? '-error' : '-help')"
        @blur="touched = true"
      />
      <FieldError v-if="touched && error" :id="id + '-error'" :message="error" />
    </div>
    <CheckBox v-model="form.newsletter" label="Opt in for our Framework Newsletter" />
    <p :id="id + '-help'">Demo only. Use a sample address. We’ll save the kit on this device. We won’t send email or sign you up.</p>
    <AppButton type="submit" :disabled="!!error">Notify me</AppButton>
    <span role="status">{{ message }}</span>
  </form>
</template>

<style scoped>
form { background: white; padding: 24px 24px 44px; border-radius: 8px; margin-block: 40px; }
input[type=email] { min-height: 37px; border-radius: 8px; padding: 8px 12px; font-size: .875rem; line-height: 20px; }
input[aria-invalid=false] { border-color: transparent; background: #f2f2f2; }
p, label, [role=status] { font-size: .875rem; line-height: 20px; }
label:not(.sr-only) { gap: 8px; margin-block: -10px; }
label :deep(input) { width: 16px; height: 16px; }
p { color: #565250; min-height: 72px; display: flex; align-items: center; }
button { align-self: flex-start; }
button:disabled { background: #e5e3e1; color: #544e4c; opacity: 1; }
[role=status]:empty { display: none; }
</style>
