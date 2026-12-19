<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <div class="reviews" :class="{ wide: feature.wide }">
    <figure v-for="card in feature.cards" :key="card.title">
      <FeaturePicture v-if="card.media" :media="card.media" class="logo" />
      <blockquote :cite="card.href">{{ card.body }}</blockquote>
      <figcaption>
        <a :href="card.href" target="_blank" rel="noopener noreferrer"><span>{{ card.title }}</span></a>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.reviews { width: var(--sheet); margin: auto; text-align: center; }
figure { margin: 0; padding-block: 64px; }
blockquote { margin: 0; font-weight: 600; }
blockquote, figcaption { font-size: 20px; line-height: 28px; }
figcaption { margin-top: 25px; }
a { font-weight: 500; text-underline-offset: 5px; }
span { font-size: 14px; line-height: 20px; }
@media (min-width: 1024px) {
  figure { padding-block: 80px; }
  blockquote, figcaption { width: calc(50% - 12px); margin-inline: auto; font-size: 24px; line-height: 32px; }
  .wide blockquote, .wide figcaption { width: calc(100% * 2 / 3 - 8px); }
  .logo { width: calc(100% / 3 - 16px); margin-inline: auto; }
  figcaption { margin-top: 30px; }
}
</style>
