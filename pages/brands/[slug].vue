<script setup lang="ts">
const { view, refresh } = await useProducts('brand')
</script>

<template>
  <MarketplaceView :view="view" @retry="refresh()" />
</template>
