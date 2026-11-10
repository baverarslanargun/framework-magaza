<script setup lang="ts">
import type { ContactForm } from '~/types/forms'

const route = useRoute()
const topics = [
  { value: 'support', label: 'Product support' },
  { value: 'orders', label: 'Orders and shipping' },
  { value: 'business', label: 'Business sales' },
  { value: 'press', label: 'Press inquiries' },
  { value: 'sponsorship', label: 'Sponsorships' },
  { value: 'accessibility', label: 'Accessibility' },
]
const form = ref<ContactForm>({ name: '', email: '', topic: 'support', message: '' })
const { validate, errors } = useFormValidation<ContactForm>()
const sent = ref(false)

function loadTopic() {
  const match = topics.find(item => item.value === route.query.topic)
  if (match) form.value.topic = match.value
  sent.value = false
}

onMounted(loadTopic)
watch(() => route.query.topic, loadTopic)

function submit() {
  const { name, email, message } = form.value
  if (!validate({
    name: nameError(name), email: emailError(email),
    message: message.trim().length < 10 ? 'Describe your request in at least ten characters.' : '',
  })) return
  sent.value = true
  form.value = { name: '', email: '', topic: 'support', message: '' }
}
</script>

<template>
  <section id="request" class="stack">
    <h2>Submit a support request</h2>
    <div v-if="sent" class="stack" role="status">
      <p>Demo request complete. No message was sent to Framework.</p>
      <AppButton variant="outline" @click="loadTopic">Start another request</AppButton>
    </div>
    <form v-else class="stack" novalidate @submit.prevent="submit">
      <p class="small muted">Demo form. Use sample information. Your message stays on this page.</p>
      <ChoiceSelect v-model="form.topic" label="Topic" :options="topics" />
      <FormField v-model="form.name" label="Full name" :error="errors.name" maxlength="80" autocomplete="name" />
      <FormField v-model="form.email" label="Email address" :error="errors.email" type="email" autocomplete="email" />
      <label class="stack">How can we help?
        <textarea v-model="form.message" rows="5" maxlength="1200" :aria-invalid="!!errors.message" />
      </label>
      <FieldError :message="errors.message" />
      <AppButton type="submit">Submit demo request</AppButton>
    </form>
  </section>
</template>

<style scoped>
section { background: var(--paper); padding: clamp(20px, 4vw, 48px); border-radius: 12px; }
textarea { resize: vertical; border-radius: 6px; padding: 12px; border: 1px solid #838383; }
</style>
