import { defineStore } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import type { Account } from '~/types/account'
import type { LoginForm, RegisterForm } from '~/types/forms'

export const useAuthStore = defineStore('auth', () => {
  const { $firebase } = useNuxtApp()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const user = ref<Account | null>(null)
  const ready = ref(false)
  const signedIn = computed(() => !!user.value)
  let loading: Promise<void> | undefined

  async function loadUser() {
    const client = await $firebase()
    const active = await client.current()
    if (active) {
      const [profile] = await client.read('users')
      await favorites.connect(client)
      await cart.loadAccount(client)
      user.value = { ...active, name: profile?.name ?? active.email.split('@')[0] }
      localStorage.setItem('signed-in', 'yes')
    } else {
      user.value = null
      cart.loadGuest()
      localStorage.removeItem('signed-in')
    }
    ready.value = true
  }

  async function restore() {
    if (ready.value) return
    loading ??= loadUser().finally(() => { loading = undefined })
    await loading
  }

  async function login(form: LoginForm) {
    await (await $firebase()).login(form.email.trim(), form.password)
    await loadUser()
  }

  async function google() {
    await (await $firebase()).google()
    await loadUser()
  }

  async function register(form: RegisterForm) {
    await (await $firebase()).register(form.email.trim(), form.password, form.name.trim(), form.newsletter)
    await loadUser()
  }

  async function reset(email: string) {
    await (await $firebase()).reset(email.trim())
  }

  async function rename(name: string) {
    if (!user.value) return
    const client = await $firebase()
    const [profile] = await client.read('users')
    await client.save('users', [{ ...profile, name }])
    user.value.name = name
  }

  async function logout() {
    await cart.waitForSave()
    await (await $firebase()).logout()
    await favorites.connect()
    cart.loadGuest()
    user.value = null
    localStorage.removeItem('signed-in')
  }

  return { user, ready, signedIn, restore, login, google, register, reset, rename, logout }
})
