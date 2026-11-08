<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'
import type { RegisterForm } from '~/types/forms'

const props = defineProps<{ mode: 'login' | 'register' | 'reset'; modal?: boolean }>()
const route = useRoute()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const local = useRuntimeConfig().public.firebaseMode === 'emulator'
const { validate, errors } = useFormValidation<RegisterForm>()
const form = ref<RegisterForm>({ email: '', password: '', name: '', repeat: '' })
const busy = ref(false)
const complete = ref(false)
const problem = ref(route.query.retry ? 'Your account couldn’t load. Check your connection and sign in again.' : '')
const titles = { login: 'Sign in', register: 'Create account', reset: 'Reset your password' }
const query = computed(() => route.query.next ? { next: accountDestination(route.query.next) } : {})

function valid() {
  const { email, password, name, repeat } = form.value
  return validate({
    email: emailError(email),
    password: props.mode !== 'reset' ? passwordError(password) : '',
    name: props.mode === 'register' ? nameError(name) : '',
    repeat: props.mode === 'register' && password !== repeat ? 'Enter the same password in both fields.' : '',
  })
}

async function submit() {
  problem.value = ''
  if (busy.value || !valid()) return
  busy.value = true
  try {
    if (props.mode === 'reset') {
      await auth.reset(form.value.email)
      complete.value = true
      return
    }
    if (props.mode === 'register') await auth.register(form.value)
    else await auth.login(form.value)
    ui.close()
    toast('Signed in as ' + auth.user?.name + '.')
    if (!props.modal) await navigateTo(accountDestination(route.query.next))
  } catch (error) {
    problem.value = authMessage(error)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="stack account-form">
    <h1 v-if="!modal">{{ titles[mode] }}</h1>
    <p v-if="complete" role="status">
      {{ local ? 'The emulator created a reset link. Check the Firebase terminal.' : 'If this address has an account, you’ll receive a reset link. Check your inbox.' }}
    </p>
    <form v-else class="stack" novalidate @submit.prevent="submit">
      <p v-if="mode === 'reset'">Enter your email to receive a password reset link.</p>
      <FormField v-if="mode === 'register'" v-model="form.name" label="Full name" autocomplete="name" :error="errors.name" maxlength="80" />
      <FormField v-model="form.email" label="Email address" type="email" autocomplete="email" :error="errors.email" required />
      <FormField
        v-if="mode !== 'reset'" v-model="form.password" label="Password" type="password"
        :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" :error="errors.password" required
      />
      <FormField v-if="mode === 'register'" v-model="form.repeat" label="Confirm password" type="password" autocomplete="new-password" :error="errors.repeat" />
      <NuxtLink v-if="mode === 'login'" class="small" :to="{ path: '/forgot-password', query }">Forgot your password?</NuxtLink>
      <FieldError :message="problem" />
      <AppButton type="submit" :busy="busy">{{ mode === 'reset' ? 'Send reset link' : titles[mode] }}</AppButton>
    </form>
    <p v-if="mode === 'login'" class="small">Don’t have an account? <NuxtLink class="link" :to="{ path: '/sign-up', query }">Create your account</NuxtLink></p>
    <NuxtLink v-else :to="{ path: '/sign-in', query }" class="link small">Back to sign in</NuxtLink>
    <p v-if="local" class="small muted">Local demo. Use a test email and password.</p>
  </div>
</template>

<style scoped>
.account-form { gap: 24px; }
form { background: white; }
main form { padding: 32px; border-radius: 12px; }
form a { align-self: flex-end; }
@media (max-width: 480px) { main form { padding: 20px; } }
</style>
