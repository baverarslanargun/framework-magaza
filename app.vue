<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const { regions, currency } = useRegion()

onMounted(() => {
  const saved = regions.find(item => item.currency === localStorage.getItem('region'))
  if (saved) currency.value = saved.currency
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
    <NuxtPage :page-key="route.path" />
  </NuxtLayout>
  <SiteFeedback />
</template>
