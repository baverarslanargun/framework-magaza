<script setup lang="ts">
const { view, refresh } = await useProducts('category')
</script>

<template>
  <MarketplaceView :view="view" @retry="refresh()" />
</template>
