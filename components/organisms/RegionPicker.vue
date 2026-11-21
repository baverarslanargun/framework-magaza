<script setup lang="ts">
const { region, locationLink } = useRegion()
</script>

<template>
  <NuxtLink class="locale" :aria-label="region.currency + ', Change Location and Language settings'" :to="locationLink">
    <img :src="region.flag" :alt="region.country" width="24" height="17">
    {{ region.currency }}
  </NuxtLink>
</template>

<style scoped>
.locale { display: flex; flex-shrink: 0; white-space: nowrap; align-items: center; gap: 8px; color: var(--ink); border-radius: 24px; background: var(--wash); padding: 8px 12px; margin-left: 10px; text-decoration: none; }
img { height: 17px; width: 24px; object-fit: cover; }
.locale:hover { background: #e3e3e3; }
@media (max-width: 1023px) { .locale { display: none; } }
</style>
