<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'submit' | 'button' | 'reset'
  variant?: 'outline' | 'dark'
  busy?: boolean
  disabled?: boolean
}>(), { type: 'button' })
defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <button
    class="btn"
    :class="variant"
    :type="type"
    :disabled="disabled || busy"
    :aria-busy="busy"
    @click="$emit('click', $event)"
  >
    <template v-if="busy">Lütfen bekleyin…</template>
    <slot v-else />
  </button>
</template>
