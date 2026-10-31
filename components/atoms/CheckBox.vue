<script setup lang="ts">
defineProps<{ modelValue: boolean; label: string; disabled?: boolean }>()
defineEmits<{ 'update:modelValue': [checked: boolean] }>()
</script>

<template>
  <label>
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    >
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
label { display: flex; align-items: center; gap: 10px; cursor: pointer; min-height: 40px; }
input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: var(--ink); }
</style>
