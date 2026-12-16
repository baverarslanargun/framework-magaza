<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

const props = defineProps<{ feature: ModelFeature }>()
const descriptionFirst = computed(() => ['hardware', 'repair-guide', 'durability', 'dimensions'].includes(props.feature.format ?? ''))
const paragraphs = computed(() => props.feature.body.split('ϟ'))
</script>

<template>
  <div v-if="feature.format === 'details'" class="details">
    <section v-for="card in feature.cards" :key="card.title" class="pair">
      <div>
        <h2>{{ card.title }}</h2>
        <p>{{ card.body }}</p>
      </div>
      <FeaturePicture v-if="card.media" :media="card.media" class="visual" once />
    </section>
  </div>
  <section v-else class="feature" :class="feature.format">
    <div class="content">
      <h2>{{ feature.title }}</h2>
      <p v-if="descriptionFirst" class="intro">
        {{ paragraphs[0] }}<template v-if="paragraphs[1]"><a href="#fw12-battery-info-anchor" aria-label="Battery test details">ϟ</a>{{ paragraphs[1] }}</template>
      </p>
    </div>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="photo" />
    <FeaturePicture v-if="feature.format === 'dimensions' && feature.extra" :media="feature.extra" class="content" />
    <p v-if="!descriptionFirst" class="content caption">{{ feature.body }}</p>
    <div v-if="feature.cards" class="content facts">
      <div v-for="card in feature.cards" :key="card.title">
        <h3>{{ card.title }}</h3>
        <p>{{ card.body }}</p>
      </div>
    </div>
    <p v-if="feature.note" class="content note">{{ feature.note }}</p>
    <div v-if="feature.format === 'repair-guide' && feature.extra" class="content guide">
      <h3>{{ feature.action }}</h3>
      <a :href="feature.href" aria-label="Play video on YouTube" target="_blank" rel="noopener noreferrer">
        <FeaturePicture :media="feature.extra" />
      </a>
    </div>
    <NuxtLink v-else-if="feature.href" :to="feature.href" class="btn outline">{{ feature.action }}</NuxtLink>
  </section>
</template>

<style scoped>
.feature, .details {
  background: #f2f2f2;
  color: #1f1f1f;
  --sheet: min(100% - 48px, 720px);
  --half: calc(var(--sheet) / 2 - 12px);
  --text: calc((var(--sheet) + 24px) * 2 / 3 - 24px);
}
.feature { padding-block: 64px; text-align: center; }
.hardware, .dimensions { background: #a9b99e; }
.linux { background: #aff9fa; }
.linux > div:first-child, .linux .photo { background: #cdc6ef; }
.linux > div:first-child { width: 100%; margin-top: -64px; padding-top: 64px; }
.linux h2 { width: var(--sheet); margin-inline: auto; }
.repair-guide, .durability { background: #f0cac9; }
.hinge { background: #bda7f0; }
h2, h3 { color: #141d2a; }
.content, .photo, .pair {
  width: var(--sheet);
  margin-inline: auto;
  --column: calc((100% + 24px) / 12);
}
h2 { font-size: 2.25rem; line-height: 2.5rem; }
h3 { font-size: 1.5rem; line-height: 2rem; }
.intro { margin-top: 16px; line-height: 1.75; }
.intro a { text-decoration: underline; font-weight: 500; }
.photo { margin-top: 48px; }
.caption { margin-top: 16px; line-height: 1.75; }
.linux .photo { width: 100%; margin: 0; padding-top: 32px; }
.linux .caption { margin-top: 12px; }
.hinge .photo { margin-top: 32px; border-radius: 12px; overflow: hidden; }
.facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px 24px; text-align: left; margin-top: 32px; }
.facts > div { width: fit-content; max-width: 100%; }
.facts p { margin-top: 8px; }
.dimensions .facts {
  margin-top: 16px;
  padding: 32px calc((100% - var(--sheet)) / 2) 48px;
  width: 100%;
  background: #cdc6ef;
}
.feature.dimensions { padding-bottom: 0; }
.guide { margin-top: 96px; text-align: left; }
.guide a { display: block; overflow: hidden; border-radius: 12px; margin-top: 16px; }
.btn { min-height: 41px; margin-top: 64px; }
.linux .btn { margin-top: 32px; }
.durability { text-align: left; }
.durability .intro, .note { font-size: 1.75rem; line-height: 1.25; }
.durability .facts { grid-template-columns: 1fr; }
.durability .facts, .note { margin-top: 80px; }
.details { padding-block: 112px 64px; }
.pair { display: grid; gap: 48px; align-items: center; }
.pair + .pair { margin-top: 64px; }
.pair h2 { font-size: 1.875rem; line-height: 2.25rem; margin-bottom: 24px; }
.pair p { line-height: 1.75; }
.visual { border-radius: 12px; overflow: hidden; }
@media (min-width: 1024px) {
  .feature, .details { --sheet: calc(100% - 48px); }
  .feature { padding-block: 80px; }
  .details { padding-block: 136px 64px; }
  .feature h2, .intro { padding-inline: calc(var(--column) * 2); }
  .linux > div:first-child { margin-top: -80px; padding-top: 80px; }
  .linux h2 { padding: 0; width: var(--text); }
  h2 { font-size: 3.75rem; line-height: 1; }
  .photo { margin-top: 56px; }
  .hardware .photo, .caption { width: var(--text); }
  .repair-guide .photo, .hinge .photo { width: var(--half); }
  .hinge h2 { padding-inline: var(--column); }
  .hinge .photo { margin-top: 40px; }
  .hinge .caption { margin-top: 24px; }
  .linux .photo { padding-top: 40px; }
  .caption, .pair p { line-height: 1.77778; }
  .linux .caption { margin-top: 16px; }
  .linux .btn { margin-top: 40px; }
  .guide { margin-top: 112px; }
  .guide a { margin-top: 24px; }
  .facts { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .hardware .facts { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .dimensions .facts { margin-top: 24px; padding-bottom: 80px; }
  .hardware .btn { margin-top: 72px; }
  .durability .intro, .note { font-size: 1.875rem; line-height: 1.2; }
  .durability h2, .durability .intro { padding-inline: 0 calc(var(--column) * 2); }
  .durability .facts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .durability .facts, .note { margin-top: 88px; }
  .note { padding-right: calc(var(--column) * 4); }
  .pair { grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 24px; }
  .pair + .pair { margin-top: 80px; }
  .pair > div:first-child { grid-column: 8 / -1; padding-left: 32px; }
  .visual { grid-row: 1; grid-column: 1 / 7; }
  .pair:nth-child(even) > div:first-child { padding: 0 32px 0 0; grid-column: 1 / 6; }
  .pair:nth-child(even) .visual { grid-column: 7 / -1; }
}
@media (min-width: 1280px) {
  .feature, .details { --sheet: min(100% - 80px, 1360px); }
}
</style>
