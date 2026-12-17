<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section class="showcase">
    <h2>{{ feature.title }}</h2>
    <div class="items">
      <article v-for="card in feature.cards" :key="card.title">
        <FeaturePicture v-if="card.media" :media="card.media" class="photo" once />
        <h3>{{ card.title }}</h3>
        <p>{{ card.body }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.showcase { padding: 64px 0; width: var(--sheet); margin: auto; display: grid; grid-template-columns: minmax(0, 1fr); gap: 80px; }
h2 { font-size: 1.875rem; line-height: 2.25rem; white-space: pre-line; max-width: 708px; }
h3 { font-size: 1.5rem; line-height: 2rem; margin-block: 24px 4px; }
.items { display: grid; gap: 64px; }
.photo { overflow: hidden; border-radius: 12px; }
p { font-size: .875rem; font-weight: 500; line-height: 1.25rem; max-width: 638px; }
@media (min-width: 1024px) {
  .showcase { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 144px; padding-block: 80px; }
  h2 { position: sticky; top: 224px; align-self: start; }
}
</style>
