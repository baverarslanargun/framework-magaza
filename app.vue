<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="#ff7747" />
  <NuxtLayout>
    <NuxtPage :page-key="route.path" />
  </NuxtLayout>
  <SiteFeedback />
</template>
