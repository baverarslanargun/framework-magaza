<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const { change } = useRegion()

onMounted(() => {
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
