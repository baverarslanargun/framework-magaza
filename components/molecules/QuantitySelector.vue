<script setup lang="ts">
defineProps<{ modelValue: number; max: number; label: string }>()
defineEmits<{ 'update:modelValue': [quantity: number] }>()
</script>

<template>
  <div role="group" :aria-label="label">
    <button type="button" aria-label="Decrease quantity" :disabled="modelValue <= 1" @click="$emit('update:modelValue', modelValue - 1)">
      <AppIcon name="remove" :size="18" />
    </button>
    <output aria-live="polite">{{ modelValue }}</output>
    <button type="button" aria-label="Increase quantity" :disabled="modelValue >= max" @click="$emit('update:modelValue', modelValue + 1)">
      <AppIcon name="add" :size="18" />
    </button>
  </div>
</template>

<style scoped>
div { display: inline-flex; align-items: center; border: 1px solid #939393; border-radius: 24px; text-align: center; width: max-content; }
button { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; }
button:hover:enabled { background: var(--wash); }
output { min-width: 28px; }
</style>
