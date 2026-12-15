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
const formElement = ref<HTMLFormElement>()
const form = ref<RegisterForm>({ email: '', password: '', name: '', repeat: '', newsletter: false })
const busy = ref(false)
const complete = ref(false)
const problem = ref(route.query.retry ? 'Your account couldn’t load. Check your connection and sign in again.' : '')
const titles = { login: 'Sign In', register: 'Create your account', reset: 'Forgot Password?' }
const actions = { login: 'Sign in', register: 'Create Account', reset: 'Reset Password' }
const registering = computed(() => props.mode === 'register')
const forBuild = computed(() => !props.modal && registering.value && configurationReturn(route.query.next))
const showWarning = ref(true)
const query = computed(() => route.query.next ? { next: accountDestination(route.query.next) } : {})

function valid() {
  const { email, password, name, repeat } = form.value
  return validate({
    email: emailError(email),
    password: registering.value ? newPasswordError(password) : props.mode === 'login' ? passwordError(password) : '',
    name: props.mode === 'register' ? nameError(name) : '',
    repeat: props.mode === 'register' && password !== repeat ? 'Enter the same password in both fields.' : '',
  })
}

async function finish() {
  ui.close()
  toast('Signed in as ' + auth.user?.name + '.')
  if (!props.modal) await navigateTo(accountDestination(route.query.next), { replace: configurationReturn(route.query.next) })
}

async function googleLogin() {
  if (busy.value) return
  problem.value = ''
  busy.value = true
  try {
    await auth.google()
    await finish()
  } catch (error) {
    problem.value = authMessage(error)
  } finally {
    busy.value = false
  }
}

async function submit() {
  problem.value = ''
  if (busy.value) return
  if (!valid()) {
    await nextTick()
    formElement.value?.querySelector<HTMLInputElement>('input[aria-invalid="true"]')?.focus()
    return
  }
  busy.value = true
  try {
    if (props.mode === 'reset') {
      await auth.reset(form.value.email)
      complete.value = true
      return
    }
    if (props.mode === 'register') await auth.register(form.value)
    else await auth.login(form.value)
    await finish()
  } catch (error) {
    problem.value = authMessage(error)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="account-form" :class="[mode, { modal }]">
    <template v-if="forBuild">
      <BuildWarning v-if="showWarning" class="sign-in-warning"
        message="You need to be signed in to save configurations. Please sign in or sign up for an account."
        @close="showWarning = false" />
      <h1>Create an Account to Save Your Configuration</h1>
      <p class="save-note">Create an account to keep your selections and reopen your configuration later.</p>
    </template>
    <h1 v-else-if="!modal">{{ titles[mode] }}</h1>
    <p v-if="complete" role="status">
      {{ local ? 'The emulator created a reset link. Check the Firebase terminal.' : 'If this address has an account, you’ll receive a reset link. Check your inbox.' }}
    </p>
    <template v-else>
      <p v-if="mode === 'reset'" class="instruction">Please enter your email address below and we will send you a link to reset it.</p>
      <button v-else type="button" class="google" :disabled="busy" @click="googleLogin">
        <img src="/menu/google.svg" width="25" height="25" alt="">Continue with Google
      </button>
      <hr v-if="mode === 'login'">
      <form ref="formElement" novalidate @submit.prevent="submit">
        <FormField v-if="registering" v-model="form.name" label="Full name" autocomplete="name" :error="errors.name" maxlength="80" required />
        <FormField v-model="form.email" label="Email" type="email" autocomplete="email" :error="errors.email" required />
        <FormField
          v-if="mode !== 'reset'" v-model="form.password" type="password"
          :label="registering ? 'Password (At least 8 characters, including numbers and symbols)' : 'Password'"
          :autocomplete="registering ? 'new-password' : 'current-password'" :error="errors.password" required
        />
        <FormField v-if="registering" v-model="form.repeat" label="Password Confirmation" type="password" autocomplete="new-password" :error="errors.repeat" required />
        <label v-if="registering" class="subscribe">
          <input v-model="form.newsletter" type="checkbox">
          Stay up to date with the Framework Newsletter (a few times a month)
        </label>
        <p v-if="registering" class="legal">
          By creating an account you are agreeing to <NuxtLink to="/terms">Terms of Service</NuxtLink>,
          <NuxtLink to="/terms-of-sale">Terms of Sale</NuxtLink> and <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
        </p>
        <FieldError :message="problem" />
        <div class="actions">
          <AppButton type="submit" :busy="busy">{{ actions[mode] }}</AppButton>
          <NuxtLink v-if="mode === 'login'" :to="{ path: '/password/recover', query }">Forgot password?</NuxtLink>
        </div>
      </form>
      <p v-if="mode === 'login'" class="legal">
        By signing in you are agreeing to our <NuxtLink to="/terms">Terms of Service</NuxtLink>
        and <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
      </p>
    </template>
    <p v-if="mode === 'login'" class="switch">Don't have an account? <NuxtLink :to="{ path: '/signup', query }">Create your account</NuxtLink></p>
    <p v-else-if="registering" class="switch">Already have an account? <NuxtLink :to="{ path: '/login', query }">Sign in</NuxtLink></p>
    <p v-else-if="complete" class="switch"><NuxtLink :to="{ path: '/login', query }">Back to sign in</NuxtLink></p>
    <small class="demo">Student demo. Use test credentials only.</small>
  </div>
</template>

<style scoped>
.account-form { position: relative; }
.save-note { margin-bottom: 24px; }
.sign-in-warning { --bar: var(--nav-height); background: #ffe2df; border-color: #ff9292; }
.register:has(.save-note) h1 { margin-bottom: 12px; }
@media (min-width: 768px) {
  .register:has(.save-note) h1 { margin-bottom: 24px; }
}
.login:not(.modal) { min-height: calc(100dvh - 128px); }
h1 { margin-bottom: 24px; font-size: 1.25rem; line-height: 28px; }
.reset h1 { font-size: 1.5rem; line-height: 32px; }
.google { display: flex; align-items: center; gap: 12px; border-radius: 8px; border: 1px solid #6b6b6b; padding: 8px 16px; height: 44px; font-weight: 600; }
.google:hover { background: var(--paper); }
hr { border: none; border-top: 1px solid #ddd; margin: 24px 0; }
form { display: grid; gap: 16px; margin-top: 24px; }
.field, .legal, .subscribe { max-width: 384px; }
.field { gap: 4px; }
.field :deep(label) { padding-left: 12px; font-size: .75rem; line-height: 16px; font-weight: 400; }
.field :deep(input) { background: #f2f2f2; padding: 8px 12px; min-height: 37px; border-radius: 8px; font-size: .875rem; line-height: 19px; }
.field :deep(input[aria-invalid=false]) { border-color: transparent; }
.field :deep(input:hover) { border-color: #727272; }
.instruction, .subscribe { font-size: .875rem; line-height: 20px; }
.subscribe { display: flex; align-items: flex-start; gap: 8px; margin-top: 8px; }
.subscribe input { flex: none; margin: 1px 0 0; width: 16px; height: 16px; accent-color: var(--ink); }
.legal { margin-top: 8px; font-size: .75rem; line-height: 16px; }
.login .legal { max-width: none; margin-top: 24px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 8px; }
.login .actions { margin-top: 24px; }
.reset .actions { margin-top: 32px; }
.switch { margin-top: 24px; }
.login .switch { margin-top: 54px; }
.demo { position: absolute; top: 100%; margin-top: 14px; color: var(--quiet); font-size: .75rem; }
.login .demo { position: static; display: block; }
.modal .switch { margin-top: 16px; }
@media (max-width: 767px) {
  .switch a { display: inline-flex; align-items: center; min-height: 44px; }
}
@media (min-width: 768px) {
  h1 { font-size: 1.875rem; line-height: 36px; }
  .reset h1 { font-size: 2.25rem; line-height: 45px; }
  .login:not(.modal) { min-height: calc(100dvh - 192px); }
}
</style>
