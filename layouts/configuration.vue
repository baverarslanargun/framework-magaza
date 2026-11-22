<script setup lang="ts">
defineOptions({ name: 'ConfigurationLayout' })
</script>

<template>
  <div class="configuration">
    <a class="skip-link" href="#content">Skip to configuration</a>
    <slot />
  </div>
</template>

<style scoped>
.configuration { --bar: 56px; color: #1f1f1f; }
@media (min-width: 1024px) { .configuration { --bar: 80px; } }
</style>
