<script setup lang="ts">
const { view, refresh } = await useProducts('search')
</script>

<template>
  <MarketplaceView :view="view" @retry="refresh()" />
</template>
