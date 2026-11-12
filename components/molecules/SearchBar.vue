<script setup lang="ts">
defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string]; submit: [] }>()

function clear(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement
  button.form?.querySelector('input')?.focus()
  emit('update:modelValue', '')
}
</script>

<template>
  <form role="search" @submit.prevent="$emit('submit')">
    <button type="submit" aria-label="Search"><AppIcon name="search" :size="20" /></button>
    <TextInput
      aria-label="Search products"
      placeholder="Search"
      autocomplete="off"
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
    />
    <button v-if="modelValue" type="button" aria-label="Clear" @click="clear">
      <AppIcon name="close" :size="18" />
    </button>
  </form>
</template>

<style scoped>
form { background: white; display: flex; align-items: center; border-radius: 8px; height: 48px; }
form input { border: 0; min-height: 44px; padding: 8px 0; font-size: .875rem; }
button { display: grid; place-items: center; min-width: 44px; height: 44px; }
</style>
