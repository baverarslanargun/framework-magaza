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
.configuration { --bar: 56px; padding-bottom: 88px; }
@media (max-width: 767px) { .configuration { --bar: 80px; } }
@media (min-width: 1024px) { .configuration { --bar: 80px; padding-bottom: 0; } }
</style>
