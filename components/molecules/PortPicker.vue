<script setup lang="ts">
import type { PortOption } from '~/types/model'

defineProps<{ options: PortOption[]; selected: number }>()
defineEmits<{ select: [index: number] }>()
</script>

<template>
  <div class="ports" role="group" aria-label="Expansion Card type">
    <TagButton
      v-for="(option, index) in options" :key="option.product.sku"
      :label="option.label" :selected="selected === index"
      @select="$emit('select', index)"
    />
  </div>
</template>

<style scoped>
.ports { display: flex; flex-wrap: wrap; gap: 8px; color: var(--ink); }
.ports :deep(button) { padding-inline: 14px; min-height: 40px; }
.ports :deep(button[aria-pressed="true"]) { background: var(--orange); color: #141414; }
</style>
