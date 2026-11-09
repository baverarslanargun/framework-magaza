<script setup lang="ts">
defineProps<{ active: string }>()
const names = ['All', 'News', 'Hardware', 'Environment', 'Reviews']
</script>

<template>
  <nav aria-label="Blog categories">
    <NuxtLink v-for="name in names" :key="name" :to="'/blog/category/' + name.toLowerCase()" :class="{ active: active === name.toLowerCase() }">
      {{ name }}
    </NuxtLink>
  </nav>
</template>

<style scoped>
nav { background: #202020; color: white; display: flex; padding: 0 40px; gap: 32px; justify-content: safe center; align-items: center; overflow-x: auto; height: 64px; scrollbar-width: none; }
a { text-decoration: none; font-weight: 500; padding-block: 4px; white-space: nowrap; }
.active, a:hover { box-shadow: inset 0 -1px white; }
@media (max-width: 767px) { nav { height: 56px; } }
</style>
