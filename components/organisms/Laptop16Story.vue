<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section v-if="feature.format === 'layout'" class="layout">
    <div class="content">
      <h2><span>Customize it,</span> like you own it <span>😎</span></h2>
      <FeaturePicture v-if="feature.media" :media="feature.media" class="photo" />
      <p>{{ feature.body }}</p>
    </div>
  </section>
  <section v-else-if="feature.format === 'graphics'" class="graphics">
    <div class="content">
      <h2>{{ feature.title }}</h2>
      <p class="slogan">{{ feature.note }}</p>
      <FeaturePicture v-if="feature.media" :media="feature.media" />
      <p>{{ feature.body }}</p>
    </div>
  </section>
  <section v-else-if="feature.format === 'ecosystem' || feature.format === 'upgrade'" :class="['panel', feature.format]">
    <div class="frame">
      <FeaturePicture v-if="feature.media" :media="feature.media" class="image" once />
      <div class="text">
        <h2 v-if="feature.format === 'upgrade'"><span>Upgrade</span> at your pace, not on a product cycle <span>👀</span></h2>
        <h2 v-else><span>Open source</span> ecosystems</h2>
        <p>{{ feature.body }}</p>
        <a v-if="feature.href" class="btn outline" target="_blank" rel="noopener noreferrer" :href="feature.href">{{ feature.action }}</a>
      </div>
    </div>
  </section>
  <section v-else class="content" :class="feature.format">
    <h2>{{ feature.title }}</h2>
    <p>{{ feature.body }}</p>
    <FeaturePicture v-if="feature.media" :media="feature.media" />
    <div v-if="feature.cards" class="specs">
      <div v-for="card in feature.cards" :key="card.title">
        <p>{{ card.title }}</p>
        <p>{{ card.body }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { padding-block: 64px; }
.content { width: var(--sheet); margin-inline: auto; line-height: 1.75; }
h2 { font-size: 1.875rem; line-height: 2.25rem; color: #101828; margin-bottom: 16px; }
h2 span { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.layout { background: #e4e3e1; text-align: center; }
.photo { border-radius: 12px; overflow: hidden; margin-bottom: 8px; }
.graphics { background: #417779; color: white; text-align: center; }
.graphics h2 { color: inherit; }
.slogan { font-family: FrameworkPixel, sans-serif; font-size: 6rem; line-height: 1; margin-bottom: 16px; }
.compatibility { padding-top: 112px; }
.compatibility picture { margin-top: 16px; }
.panel { padding-block: 48px; }
.frame { position: relative; }
.ecosystem { width: var(--sheet); margin: auto; padding-block: 64px; }
.ecosystem .image { overflow: hidden; border-radius: 12px; }
.text { width: min(100% - 48px, 720px); margin-inline: auto; padding-block: 32px; }
.text > :is(h2, p) { max-width: 708px; }
.text h2 { margin-bottom: 8px; }
.text .btn { margin-top: 32px; min-height: 41px; }
.ecosystem .text { width: 100%; }
.ecosystem .image { aspect-ratio: 1530 / 1684; }
.sizes picture { margin-top: 48px; }
.specs { display: grid; gap: 88px 24px; padding-block: 112px 72px; line-height: 1.5; }
.specs > div { max-width: 288px; white-space: pre-line; }
@media (min-width: 1024px) {
  section, .panel, .ecosystem { padding-block: 80px; }
  .content { line-height: 1.77778; }
  .content > p, .graphics h2, .compatibility h2, .sizes h2 { width: calc(100% * 2 / 3 - 8px); }
  .layout p, .graphics p, .graphics h2 { margin-inline: auto; }
  .photo { margin-bottom: 12px; }
  .slogan { margin-bottom: 24px; }
  .graphics picture { width: calc(50% - 12px); margin: auto; }
  .compatibility { padding-top: 160px; }
  .compatibility picture { margin-top: 24px; }
  .upgrade .text, .ecosystem .text {
    width: auto; position: absolute; inset: 0 40px; padding: 0;
    display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); align-content: center;
  }
  .text > * { grid-column: 8 / -1; }
  .text .btn { justify-self: start; }
  .upgrade .text { inset-inline: 80px; }
  .upgrade .text > * { grid-column: 8 / 12; }
  .ecosystem .image { aspect-ratio: 2; }
  .sizes picture { margin-top: 56px; }
  .specs { grid-template-columns: repeat(2, minmax(0, 1fr)); padding-block: 128px 88px; }
}
@media (max-width: 340px) {
  .slogan { font-size: 4.5rem; }
}
</style>
