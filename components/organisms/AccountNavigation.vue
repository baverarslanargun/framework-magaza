<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()
const toast = useToast()
async function logout() {
  try {
    await auth.logout()
    await navigateTo('/')
    toast('You’ve signed out.')
  } catch (error) {
    toast(authMessage(error))
  }
}
</script>

<template>
  <nav aria-label="Account" class="stack">
    <NuxtLink to="/account">My account</NuxtLink>
    <NuxtLink to="/account/orders">Orders</NuxtLink>
    <NuxtLink to="/account/addresses">Addresses</NuxtLink>
    <NuxtLink to="/account/favorites">Favorites</NuxtLink>
    <NuxtLink to="/account/configurations">Saved configurations</NuxtLink>
    <NuxtLink to="/account/reviews">Reviews</NuxtLink>
    <button class="link" @click="logout">Sign out</button>
  </nav>
</template>

<style scoped>
nav { align-items: flex-start; gap: 8px; }
a, button { padding: 8px 0; }
a { text-decoration: none; }
.router-link-exact-active, a:hover { box-shadow: inset 0 -3px var(--orange); font-weight: 600; }
@media (max-width: 899px) { nav { flex-direction: row; flex-wrap: wrap; gap: 6px 20px; font-size: .875rem; } }
</style>
