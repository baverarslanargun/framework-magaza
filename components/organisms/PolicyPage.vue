<script setup lang="ts">
defineProps<{ title: string; sections: string[][] }>()
</script>

<template>
  <main class="wrap section stack">
    <h1>{{ title }}</h1>
    <p class="muted small">Student storefront / Local demo</p>
    <section v-for="[heading, body] in sections" :key="heading" class="stack">
      <h2>{{ heading }}</h2>
      <p>{{ body }}</p>
    </section>
    <slot />
    <div class="row">
      <NuxtLink class="link" to="/support">Support center</NuxtLink>
      <NuxtLink class="link" to="/contact-us">Contact us</NuxtLink>
    </div>
  </main>
</template>

<style scoped>
main { max-width: 896px; gap: 32px; }
h1 { font-size: clamp(2.125rem, 3.75vw, 3rem); }
h2 { font-size: 1.5rem; }
p { line-height: 1.75; }
.row { border-top: 1px solid #ccc; padding-top: 24px; gap: 24px; }
</style>
