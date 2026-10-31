<script setup lang="ts">
defineProps<{ modelValue: string; name: string; value: string; label: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <label>
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      @change="$emit('update:modelValue', value)"
    >
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
label { display: flex; gap: 12px; align-items: center; cursor: pointer; min-height: 40px; }
input { width: 18px; height: 18px; margin: 0; accent-color: var(--ink); }
</style>
