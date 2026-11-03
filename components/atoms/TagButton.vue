<script setup lang="ts">
defineProps<{ label: string; selected: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :aria-pressed="selected" @click="$emit('select')">{{ label }}</button>
</template>

<style scoped>
button {
  background: var(--paper); padding: 7px 24px; font-size: 1rem; line-height: 24px;
  border: 1px solid var(--line); font-weight: 500; border-radius: 8px;
}
button[aria-pressed="true"] { background: var(--ink); color: white; border-color: var(--ink); }
button:hover { border-color: var(--ink); }
@media (max-width: 1280px) { button { padding: 5px 20px; font-size: .875rem; line-height: 20px; } }
</style>
