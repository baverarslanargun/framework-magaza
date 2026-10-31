<script setup lang="ts">
defineProps<{ icon: string; label: string; size?: number }>()
defineEmits<{ click: [event: MouseEvent] }>()
</script>

<template>
  <button type="button" class="icon-button" :aria-label="label" :title="label" @click="$emit('click', $event)">
    <AppIcon :name="icon" :size="size" />
  </button>
</template>

<style scoped>
.icon-button { display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; flex: none; }
.icon-button:hover { background: rgb(120 120 120 / 15%); }
</style>
