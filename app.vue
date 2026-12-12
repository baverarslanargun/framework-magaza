<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const { change } = useRegion()
const route = useRoute()

function syncSession(event: StorageEvent) {
  if (event.storageArea !== localStorage) return
  if (event.key === 'guest-bag' && !auth.signedIn) cart.loadGuest()
  if (event.key === 'account-bag-change' && auth.user) {
    cart.refreshAccount().catch(() => toast('Your bag could not be updated. Refresh the page to try again.'))
    if (event.newValue?.startsWith('order:')) refreshNuxtData('orders:' + auth.user.uid)
  }
  if (event.key !== 'signed-in') return
  if (event.newValue) {
    auth.restore(true).catch(error => toast(authMessage(error)))
    return
  }
  auth.loadGuest()
  const middleware = route.meta.middleware
  if (middleware === 'auth' || (Array.isArray(middleware) && middleware.includes('auth'))) {
    navigateTo({ path: '/login', query: { next: route.fullPath } }, { replace: true })
  } else if (route.query.saved) {
    navigateTo({ path: route.path, query: { product: route.query.product } }, { replace: true })
  }
}

onBeforeUnmount(() => window.removeEventListener('storage', syncSession))

onMounted(() => {
  window.addEventListener('storage', syncSession)
  change(localStorage.getItem('region') ?? 'fr', localStorage.getItem('language') ?? 'English')
  if (localStorage.getItem('signed-in')) {
    auth.restore().catch(error => {
      cart.loadGuest()
      toast(authMessage(error))
    })
  } else if (!cart.ready) {
    cart.loadGuest()
  }
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="#ff7747" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <SiteFeedback />
</template>
