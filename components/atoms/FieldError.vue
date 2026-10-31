<script setup lang="ts">
defineProps<{ message?: string }>()
</script>

<template>
  <p v-if="message" role="alert">{{ message }}</p>
</template>

<style scoped>
p { color: var(--error); font-size: .875rem; }
</style>
