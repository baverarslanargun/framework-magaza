<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Loading…' })
</script>

<template>
  <div class="loading" role="status"><span>{{ label }}</span></div>
</template>

<style scoped>
.loading {
  display: grid;
  place-items: center;
  min-height: 180px;
  color: var(--quiet);
  border-radius: 8px;
  background: linear-gradient(110deg, #eee 30%, #fafafa 50%, #eee 70%) 0 0 / 220% 100%;
}
@media (prefers-reduced-motion: no-preference) {
  .loading { animation: sweep 1.8s linear infinite; }
  @keyframes sweep { to { background-position: -220% 0; } }
}
</style>
