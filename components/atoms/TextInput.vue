<script setup lang="ts">
defineProps<{ modelValue: string; invalid?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function change(event: Event) {
  const input = event.target as HTMLInputElement
  emit('update:modelValue', input.value)
}
</script>

<template>
  <input :value="modelValue" :aria-invalid="invalid" @input="change">
</template>

<style scoped>
input {
  border: 1px solid #838383;
  border-radius: 6px;
  min-height: 46px;
  width: 100%;
  min-width: 0;
  background: white;
  padding: 10px 12px;
}
input[aria-invalid="true"] { border-color: var(--error); }
</style>
