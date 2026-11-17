<script setup lang="ts">
defineProps<{ title: string; sections: string[][] }>()
const path = useRoute().path
const compact = ['/terms-of-sale', '/warranty'].includes(path)
</script>

<template>
  <main class="wrap section stack" :class="{ compact, first: path === '/terms-of-sale' }">
    <h1>{{ title }}</h1>
    <p v-if="sections.length" class="muted small">Student storefront / Local demo</p>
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
main { max-width: 888px; gap: 24px; padding-top: 64px; }
@media (min-width: 768px) { main { padding-top: 80px; } }
.compact { max-width: 1117px; }
.compact h1 { font-size: 30px; line-height: 36px; }
.first { padding-top: 0; }
img { height: auto; }
h1 { font-size: 36px; line-height: 45px; }
h2 { font-size: 1.5rem; }
p { line-height: 1.75; }
.row { border-top: 1px solid #ccc; padding-top: 24px; gap: 24px; }
</style>
