<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section v-if="feature.format === 'ports'" class="ports">
    <h2>{{ feature.title }}</h2>
    <div class="intro">
      <h3>{{ feature.note }}</h3>
      <p>{{ feature.body }}</p>
    </div>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="ports-video" />
    <ul class="symbols">
      <li v-for="card in feature.cards" :key="card.title">
        <FeaturePicture v-if="card.media" :media="card.media" class="symbol" />
        <p>{{ card.title }}</p>
      </li>
    </ul>
  </section>
  <section v-else-if="feature.format === 'maintenance'" class="maintenance">
    <div class="pair">
      <article v-for="card in feature.cards" :key="card.title">
        <h3>{{ card.title }}</h3>
        <p v-if="card.action && card.href">
          {{ card.body.split(card.action)[0] }}<NuxtLink :to="card.href">{{ card.action }}</NuxtLink>{{ card.body.split(card.action)[1] }}
        </p>
        <p v-else>{{ card.body }}</p>
      </article>
    </div>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="photo" />
  </section>
  <section v-else class="linux">
    <h2>{{ feature.title }}</h2>
    <p class="windows">{{ feature.note }}</p>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="penguin" once />
    <FeaturePicture v-if="feature.extra" :media="feature.extra" class="logos" />
    <p class="info">
      {{ feature.body.split('Ubuntu Certified')[0] }}<a href="https://ubuntu.com/certified" target="_blank" rel="noopener noreferrer">Ubuntu Certified</a>{{ feature.body.split('Ubuntu Certified')[1] }}
    </p>
    <NuxtLink v-if="feature.href" :to="feature.href" class="btn">{{ feature.action }}</NuxtLink>
  </section>
</template>

<style scoped>
section { width: var(--sheet); margin: auto; padding-block: 64px; }
h2 { font-size: 44px; line-height: 55px; }
h3 { font-size: 24px; line-height: 32px; }
.intro { margin-block: 64px 48px; }
.intro h3 { margin-bottom: 14px; }
.intro p, .info { line-height: 28px; }
.ports-video, .photo, .penguin { border-radius: 12px; overflow: hidden; margin-inline: auto; }
.symbols {
  list-style: none; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 64px 24px; padding: 0; margin: 48px 0 32px;
}
.symbol { width: min(112px, 100%); margin-bottom: 24px; }
.maintenance { padding-top: 32px; }
.pair { display: grid; gap: 64px 24px; margin-bottom: 32px; }
article h3 { max-width: 708px; margin-bottom: 32px; }
p a { font-weight: 500; text-underline-offset: 5px; }
.linux { text-align: center; }
.windows { margin: 16px 0; font-size: 10px; line-height: 17.5px; }
.logos { margin: 16px auto; }
.info { margin-inline: auto; }
.btn { border: 1px solid white; color: white; background: #1f1f1f; margin-top: 32px; }
.btn:hover { background: white; color: black; }
@media (min-width: 1024px) {
  section { padding-block: 80px; }
  h2 { font-size: 96px; line-height: 1; }
  .intro, .logos, .info { width: calc(100% * 5 / 6 - 4px); }
  .intro { margin-block: 72px 56px; }
  .intro h3 { margin-bottom: 16px; }
  .intro p, .info { line-height: 1.77778; }
  .ports-video, .photo { width: calc(100% * 2 / 3 - 8px); }
  .symbols { margin-top: 56px; grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .windows { margin-bottom: 24px; }
  .logos { margin-block: 24px; }
  .btn { margin-top: 40px; }
}
@media (max-width: 355px) {
  h2 { font-size: 36px; line-height: 44px; }
}
</style>
