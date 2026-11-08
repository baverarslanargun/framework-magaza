<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()
const toast = useToast()
const name = ref(auth.user?.name ?? '')
const problem = ref('')
const busy = ref(false)

async function submit() {
  problem.value = nameError(name.value)
  if (problem.value || busy.value) return
  busy.value = true
  try {
    await auth.rename(name.value.trim())
    name.value = auth.user?.name ?? ''
    toast('Your profile has been updated.')
  } catch {
    problem.value = 'Your name couldn’t be saved. Check your connection and try again.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h2>Personal information</h2>
    <p>Email address<br><strong>{{ auth.user?.email }}</strong></p>
    <FormField v-model="name" label="Full name" :error="problem" maxlength="80" autocomplete="name" />
    <AppButton type="submit" :busy="busy" :disabled="name.trim() === auth.user?.name">Save changes</AppButton>
  </form>
</template>

<style scoped>
form { max-width: 520px; padding-block: 16px; }
h2 { font-size: 1.25rem; }
button { align-self: flex-start; }
</style>
