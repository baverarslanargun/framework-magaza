<script setup lang="ts">
defineProps<{ label: string; modelValue: string; options: { value: string; label: string }[] }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <label>
    {{ label }}
    <select :value="modelValue" @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)">
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </label>
</template>

<style scoped>
label { display: grid; gap: 8px; font-weight: 600; }
select { width: 100%; min-width: 0; border: 1px solid #999; padding: 8px; border-radius: 6px; background: transparent; font-size: .875rem; font-weight: 400; min-height: 40px; }
</style>
