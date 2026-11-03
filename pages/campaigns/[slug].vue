<script setup lang="ts">
const { view, refresh } = await useProducts('campaign')
</script>

<template>
  <MarketplaceView :view="view" @retry="refresh()" />
</template>
