<script setup lang="ts">
defineProps<{ text: string; dark?: boolean }>()
</script>

<template>
  <h1 :class="{ dark }">{{ text }}</h1>
</template>

<style scoped>
h1 { text-align: center; padding: 48px var(--gutter) 64px; font-size: clamp(2.25rem, 5vw, 4.5rem); line-height: 1.12; }
.dark { background: black; color: white; }
@media (min-width: 1024px) { h1 { padding-bottom: 88px; } }
</style>
