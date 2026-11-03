<script setup lang="ts">
const props = defineProps<{ page: number; pages: number }>()
defineEmits<{ select: [page: number] }>()

const numbers = computed(() => {
  const start = Math.max(1, Math.min(props.page - 1, props.pages - 2))
  const end = Math.min(start + 2, props.pages)
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
})
</script>

<template>
  <nav v-if="pages > 1" aria-label="Pagination">
    <button aria-label="Previous page" :disabled="page <= 1" @click="$emit('select', page - 1)"><AppIcon name="chevron_left" /></button>
    <button v-for="n in numbers" :key="n" :aria-current="page === n ? 'page' : undefined" @click="$emit('select', n)">{{ n }}</button>
    <button aria-label="Next page" :disabled="page >= pages" @click="$emit('select', page + 1)"><AppIcon name="chevron_right" /></button>
  </nav>
</template>

<style scoped>
nav { display: flex; justify-content: center; gap: 8px; margin-block: 48px; }
button { display: grid; place-items: center; min-width: 44px; height: 44px; border-radius: 50%; }
button[aria-current] { background: var(--ink); color: white; }
button:hover:enabled { box-shadow: inset 0 0 0 1px currentColor; }
</style>
