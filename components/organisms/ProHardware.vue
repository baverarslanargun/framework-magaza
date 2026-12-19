<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section class="hardware" :class="feature.format">
    <h2>{{ feature.title }}</h2>
    <p v-if="feature.format === 'memory'" class="description">{{ feature.body }}</p>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="view" once />
    <ProFigures v-if="feature.cards" :cards="feature.cards" />
    <template v-if="feature.format === 'processor'">
      <p class="description">
        {{ feature.body.split('ϟ')[0] }}<a href="#fw13pro-battery-info" aria-label="Battery test details">ϟ</a>{{ feature.body.split('ϟ')[1] }}
      </p>
      <NuxtLink v-if="feature.href" :to="feature.href" class="btn">{{ feature.action }}</NuxtLink>
    </template>
  </section>
</template>

<style scoped>
.hardware { width: var(--sheet); margin: auto; padding-block: 64px; }
h2 { font-size: 44px; line-height: 55px; margin-bottom: 64px; }
.view { border-radius: 12px; overflow: hidden; }
.runtime .view, .memory .description { margin-bottom: 48px; }
.description { line-height: 28px; }
.processor { text-align: center; }
.processor .description { margin: 48px auto 32px; }
.description a { font-weight: 500; text-underline-offset: 6px; }
.btn { border: 1px solid #fff; background: #1f1f1f; color: white; }
.btn:hover { background: white; color: black; }
@media (min-width: 1024px) {
  .hardware { padding-block: 80px; }
  h2 { font-size: 96px; line-height: 1; margin-bottom: 72px; }
  .runtime .view, .memory .description { margin-bottom: 56px; }
  .processor .view, .memory .description { width: calc(100% * 2 / 3 - 8px); }
  .processor .view { margin-inline: auto; }
  .processor .description { width: calc(100% * 5 / 6 - 4px); margin-block: 56px 40px; line-height: 1.77778; }
}
@media (max-width: 355px) {
  h2 { font-size: 36px; line-height: 44px; }
}
</style>
