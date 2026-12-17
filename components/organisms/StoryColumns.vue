<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature; model: string }>()
</script>

<template>
  <section class="columns" :class="[model, { illustrated: feature.media }]">
    <h2 v-if="feature.title.includes('⚡')">Performance <span>&amp;</span> power <span>⚡</span></h2>
    <h2 v-else>{{ feature.title }}</h2>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="banner" />
    <div class="cards" :class="{ three: feature.cards?.length === 3 }">
      <article v-for="card in feature.cards" :key="card.title">
        <FeaturePicture v-if="card.media" :media="card.media" class="visual" once />
        <h3>{{ card.title }}</h3>
        <p>{{ card.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.columns { padding-block: 64px 96px; width: var(--sheet); margin-inline: auto; }
h2, h3 { color: #101828; }
h2 { font-size: 1.875rem; line-height: 2.25rem; margin-bottom: 32px; }
h2 span { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.cards { display: grid; gap: 52px 24px; }
.banner, .visual { overflow: hidden; border-radius: 12px; }
.banner { margin-bottom: 32px; }
.illustrated .cards { row-gap: 64px; }
article :is(h3, p) { max-width: 708px; }
.visual { margin-bottom: 24px; }
h3 { font-size: 1.5rem; line-height: 2rem; margin-bottom: 8px; }
@media (min-width: 1024px) {
  .columns { padding-block: 80px 112px; }
  h2 { width: calc(100% * 5 / 6 - 4px); margin-bottom: 40px; }
  .laptop16 h2 { width: calc(100% * 2 / 3 - 8px); }
  .columns.laptop13:not(.illustrated) h2 { width: 100%; }
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>
