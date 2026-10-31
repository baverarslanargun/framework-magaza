<script setup lang="ts">
defineProps<{ target: string; label: string }>()
</script>

<template>
  <label :for="target">{{ label }}</label>
</template>

<style scoped>
label { display: block; font-size: .875rem; font-weight: 500; }
</style>
