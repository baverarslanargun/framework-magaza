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
form { position: relative; }
form input { border: 0; min-height: 48px; padding: 8px 44px; font-size: .875rem; background: transparent; }
button { position: absolute; }
button[type=submit] { left: 0; }
button[type=button] { right: 0; }
button { display: grid; place-items: center; min-width: 44px; height: 44px; }
</style>
