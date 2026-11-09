<script setup lang="ts">
const route = useRoute()
const steps = ['Address', 'Shipping', 'Payment']
const current = computed(() => steps.findIndex(step => route.path.endsWith(step.toLowerCase())))
</script>

<template>
  <nav aria-label="Checkout progress">
    <ol>
      <li v-for="(step, index) in steps" :key="step" :aria-current="index === current ? 'step' : undefined">
        <NuxtLink v-if="index < current" :to="'/checkout/' + step.toLowerCase()">{{ step }}</NuxtLink>
        <span v-else>{{ step }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol { display: flex; padding: 0; gap: 8px; list-style: none; margin-bottom: 16px; }
li { flex: 1; border-bottom: 4px solid #ddd; padding-bottom: 12px; color: var(--quiet); font-size: .875rem; }
li[aria-current] { border-color: var(--orange); color: var(--ink); font-weight: 600; }
li:has(a) { border-color: var(--ink); }
</style>
