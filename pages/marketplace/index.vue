<script setup lang="ts">
const { view, refresh } = await useProducts('marketplace')
</script>

<template>
  <MarketplaceView :view="view" @retry="refresh()" />
</template>
