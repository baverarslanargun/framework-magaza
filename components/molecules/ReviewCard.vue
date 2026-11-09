<script setup lang="ts">
defineProps<{ rating: number; comment: string; author: string }>()
</script>

<template>
  <article class="stack">
    <div class="row"><strong>{{ author }}</strong><StarRating :value="rating" /></div>
    <p>{{ comment }}</p>
    <slot />
  </article>
</template>

<style scoped>
article { background: white; border: 1px solid #ddd; border-radius: 12px; padding: 20px; gap: 8px; }
.row { justify-content: space-between; }
p { white-space: pre-line; }
</style>
