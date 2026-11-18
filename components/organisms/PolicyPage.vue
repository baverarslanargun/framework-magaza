<script setup lang="ts">
defineProps<{
  title: string
  sections: string[][]
  archive?: { heading: string; paragraphs: string[] }[]
}>()
const path = useRoute().path
const compact = ['/terms-of-sale', '/warranty'].includes(path)
</script>

<template>
  <main class="wrap section stack" :class="{ compact, first: path === '/terms-of-sale' }">
    <h1>{{ title }}</h1>
    <template v-if="archive">
      <aside class="muted small">
        Archived Framework document for a student project. This demo does not create a contract, charge a payment or provide a warranty.
        <a class="link" :href="'https://frame.work/fr/en' + path" target="_blank" rel="noopener noreferrer">View the current document</a>
      </aside>
      <section v-for="(article, index) in archive" :key="index" class="stack">
        <h2 v-if="article.heading">{{ article.heading }}</h2>
        <p v-for="(line, n) in article.paragraphs" :key="n">{{ line }}</p>
      </section>
      <h2>How this demo works</h2>
    </template>
    <p v-else-if="sections.length" class="muted small">Student storefront / Local demo</p>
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
.compact { max-width: 1117px; overflow-wrap: anywhere; }
.compact h1 { font-size: 30px; line-height: 36px; }
.first { padding-top: 0; }
aside { line-height: 1.6; padding-block: 16px; border-bottom: 1px solid #ccc; }
h1 { font-size: 36px; line-height: 45px; }
h2 { font-size: 1.5rem; }
p { line-height: 1.75; }
.row { border-top: 1px solid #ccc; padding-top: 24px; gap: 24px; }
</style>
