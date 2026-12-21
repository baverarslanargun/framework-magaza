<script setup lang="ts">
import type { NavLink } from '~/types/navigation'

defineProps<{ parents: NavLink[]; current: string }>()
defineEmits<{ open: [href: string] }>()
</script>

<template>
  <nav aria-label="Breadcrumb">
    <template v-for="item in parents" :key="item.to">
      <AppLink :href="item.to" @open="$emit('open', $event)">{{ item.title }}</AppLink>
      <span aria-hidden="true">/</span>
    </template>
    <span aria-current="page">{{ current }}</span>
  </nav>
</template>

<style scoped>
nav { font-size: .75rem; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
a { color: var(--quiet); text-decoration: none; }
a:hover { text-decoration: underline; }
</style>
