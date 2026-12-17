<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section class="banner" :class="feature.format">
    <div class="visual">
      <FeaturePicture v-if="feature.media" :media="feature.media" class="photo" once />
      <div class="text">
        <h2>{{ feature.title }}</h2>
        <p>{{ feature.body }}</p>
      </div>
    </div>
    <dl v-if="feature.cards">
      <div v-for="card in feature.cards" :key="card.body">
        <dt>{{ card.body }}</dt>
        <dd>{{ card.title }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.banner { width: var(--sheet); margin: auto; padding: 64px 0 96px; }
.ports { padding-bottom: 128px; }
.visual { position: relative; }
.photo { border-radius: 12px; overflow: hidden; }
.text { max-width: 708px; margin-top: 32px; }
h2 { font-size: 30px; line-height: 36px; margin-bottom: 8px; color: #101828; }
dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px 24px; margin: 64px 0 0; }
dl div { display: flex; flex-direction: column-reverse; gap: 8px; }
dd { font-size: 24px; line-height: 32px; font-weight: 600; margin: 0; color: #101828; }
@media (min-width: 1024px) {
  .banner { padding-top: 80px; }
  .text { position: absolute; left: 40px; margin: 0; color: white; pointer-events: none; }
  h2 { color: inherit; }
  .ports .text { bottom: 40px; width: calc(50% - 40px); }
  .dimensions .text { top: 50%; transform: translateY(-50%); width: calc((100% - 80px) / 3); }
  dl { grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 32px; }
}
@media (max-width: 335px) {
  dd { font-size: 21px; }
}
</style>
