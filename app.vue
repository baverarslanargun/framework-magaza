<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const route = useRoute()
const auth = useAuthStore()
const toast = useToast()
const { regions, currency } = useRegion()

onMounted(() => {
  const saved = regions.find(item => item.currency === localStorage.getItem('region'))
  if (saved) currency.value = saved.currency
  if (localStorage.getItem('signed-in')) {
    auth.restore().catch(error => toast(authMessage(error)))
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
