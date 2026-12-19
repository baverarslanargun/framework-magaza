<script setup lang="ts">
import type { FeatureCard } from '~/types/model'

defineProps<{ cards: FeatureCard[] }>()
</script>

<template>
  <div class="figures">
    <article v-for="card in cards" :key="card.title">
      <h3><span>{{ card.title }}</span></h3>
      <p v-if="card.badge"><strong>{{ card.badge }}</strong></p>
      <p>{{ card.body }}</p>
      <a v-if="card.href" :href="card.href" target="_blank" rel="noopener noreferrer">{{ card.action }}</a>
    </article>
  </div>
</template>

<style scoped>
@font-face {
  font-family: DMMono;
  src: url('/fonts/dm-mono-medium.ttf') format('truetype');
  font-weight: 500;
  font-display: swap;
}
.figures {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 24px; padding-top: 16px;
}
article { border-top: 1px solid #c2bebc; padding-block: 40px; }
article > * { width: fit-content; max-width: 100%; }
h3 { font-size: 24px; line-height: 32px; margin-bottom: 8px; }
h3 span { font-family: DMMono, monospace; }
p { white-space: pre-line; }
a { font-weight: 500; text-underline-offset: 5px; }
@media (max-width: 345px) {
  h3 { font-size: 20px; }
}
@media (min-width: 1024px) {
  .figures { grid-template-columns: repeat(4, minmax(0, 1fr)); padding-top: 24px; }
}
</style>
