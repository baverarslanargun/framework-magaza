<script setup lang="ts">
defineProps<{ light?: boolean }>()
</script>

<template>
  <img src="/logo.svg" width="160" height="21" alt="Framework" :class="{ black: !light }">
</template>

<style scoped>
.black { filter: brightness(0); }
</style>
