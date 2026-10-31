<script setup lang="ts">
const route = useRoute()
const { regions, currency } = useRegion()

onMounted(() => {
  const saved = regions.find(item => item.currency === localStorage.getItem('region'))
  if (saved) currency.value = saved.currency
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
