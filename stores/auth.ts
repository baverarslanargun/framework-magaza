import { defineStore } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import type { Account, AccountBuild, Profile } from '~/types/account'
import type { SavedBuild } from '~/types/configurator'
import type { LoginForm, RegisterForm } from '~/types/forms'

export const useAuthStore = defineStore('auth', () => {
  const { $firebase } = useNuxtApp()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const user = ref<Account | null>(null)
  const builds = ref<AccountBuild[]>([])
  const ready = ref(false)
  const signedIn = computed(() => !!user.value)
  let loading: Promise<void> | undefined

  function loadGuest() {
    user.value = null
    builds.value = []
    favorites.connect()
    cart.loadGuest()
    ready.value = true
  }

  async function loadUser() {
    const client = await $firebase()
    const active = await client.current()
    if (active) {
      const [profile] = await client.read('users')
      await favorites.connect(client)
      await cart.loadAccount(client)
      user.value = { ...active, name: profile?.name ?? active.email.split('@')[0] }
      builds.value = profile?.configurations ?? []
      localStorage.setItem('signed-in', 'yes')
    } else {
      loadGuest()
    }
    ready.value = true
  }

  async function restore(refresh = false) {
    if (ready.value && !refresh) return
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

  async function changeProfile(update: (profile: Profile) => Profile) {
    const active = user.value
    if (!active) throw new Error('Sign in to continue.')
    const client = await $firebase()
    const saved = await client.updateProfile(active.uid, update)
    if (user.value?.uid !== active.uid) throw new Error('Your account changed. Please sign in again.')
    user.value.name = saved.name
    builds.value = saved.configurations ?? []
  }

  function rename(name: string) {
    return changeProfile(profile => ({ ...profile, name }))
  }

  async function saveBuild(model: string, build: SavedBuild) {
    const entry: AccountBuild = {
      id: crypto.randomUUID(), savedAt: new Date().toISOString(), model, slug: build.slug,
      choices: { ...build.choices }, extras: [...build.extras],
    }
    await changeProfile(profile => addToProfile(profile, entry))
    return entry.id
  }

  function removeBuild(id: string) {
    return changeProfile(profile => removeFromProfile(profile, id))
  }

  async function logout() {
    await cart.waitForSave()
    await (await $firebase()).logout()
    loadGuest()
    localStorage.removeItem('signed-in')
  }

  return { user, ready, signedIn, builds, restore, loadGuest, login, google, register, reset, rename, saveBuild, removeBuild, logout }
})
