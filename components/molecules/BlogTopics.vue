<script setup lang="ts">
import type { NavLink } from '~/types/navigation'

defineProps<{ active: string; topics: NavLink[] }>()
defineEmits<{ open: [href: string] }>()
</script>

<template>
  <nav aria-label="Blog categories">
    <AppLink
      v-for="topic in topics"
      :key="topic.to"
      :href="topic.to"
      :class="{ active: active === topic.title.toLowerCase() }"
      @open="$emit('open', $event)"
    >
      {{ topic.title }}
    </AppLink>
  </nav>
</template>

<style scoped>
nav { background: #202020; color: white; display: flex; padding: 0 40px; gap: 32px; justify-content: safe center; align-items: center; overflow-x: auto; height: 64px; scrollbar-width: none; }
a { text-decoration: none; font-weight: 500; padding-block: 4px; white-space: nowrap; }
.active, a:hover { box-shadow: inset 0 -1px white; }
@media (max-width: 767px) { nav { height: 56px; } }
</style>
