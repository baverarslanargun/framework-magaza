<script setup lang="ts">
defineProps<{ title: string; expanded?: boolean }>()
</script>

<template>
  <details :open="expanded">
    <summary>
      {{ title }}
      <AppIcon class="plus" name="add" :size="18" />
      <AppIcon class="minus" name="remove" :size="18" />
    </summary>
    <div><slot /></div>
  </details>
</template>

<style scoped>
details { border-bottom: 1px solid var(--line); padding-block: 18px; }
summary { display: flex; align-items: center; justify-content: space-between; min-height: 46px; font-weight: 500; list-style: none; }
summary::-webkit-details-marker { display: none; }
details[open] .plus, details:not([open]) .minus { display: none; }
div { padding-bottom: 4px; }
</style>
