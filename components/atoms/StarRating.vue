<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
  <span role="img" :aria-label="value + ' out of 5 stars'">{{ '★'.repeat(value) }}{{ '☆'.repeat(5 - value) }}</span>
</template>

<style scoped>
span { color: #85400c; font-size: 1.125rem; letter-spacing: 2px; }
</style>
