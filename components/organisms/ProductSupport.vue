<script setup lang="ts">
const cards = [
  {
    title: 'Product Support',
    image: '/catalog/systems/product-support.avif',
    alt: 'Pixel icon depicting product support',
    text: 'Check out our support pages for the Knowledge Base, step-by-step installation and repair guides, and a contact form for the Framework Support Team.',
    action: 'Get support',
    to: '/support',
  },
  {
    title: 'Replacement Guide',
    image: '/info/support/3.webp',
    alt: 'Framework Laptop',
    text: 'Any part of the Framework Laptop can be easily replaced using the screwdriver that ships with your laptop. Follow this guide for specific instructions.',
    action: 'Go to guide',
    to: 'https://guides.frame.work/',
  },
]
</script>

<template>
  <section class="support" aria-label="Support and repair">
    <div v-for="card of cards" :key="card.title">
      <NuxtLink :to="card.to">
        <img :src="card.image" :alt="card.alt" loading="lazy" width="1080" height="1080">
      </NuxtLink>
      <h2>{{ card.title }}</h2>
      <p>{{ card.text }}</p>
      <NuxtLink class="btn outline" :to="card.to">{{ card.action }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.support {
  display: grid; gap: 80px; padding: 80px 24px; max-width: 768px;
  margin-inline: auto; color: #1f1f1f;
}
img { width: 100%; aspect-ratio: 1; background: white; border-radius: 12px; }
.btn { border: 1px solid currentColor; box-shadow: none; }
h2 { line-height: 36px; margin-block: 36px 30px; }
p { line-height: 28px; margin-bottom: 24px; }
@media (width >= 1024px) {
  .support { grid-template-columns: repeat(2, 1fr); gap: 24px; padding-block: 128px 136px; max-width: 1024px; }
  p { line-height: 1.77778; max-width: 80%; }
  h2 { margin-bottom: 32px; }
}
@media (width >= 1280px) {
  .support { max-width: 1164px; }
}
</style>
