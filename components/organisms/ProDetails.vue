<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
</script>

<template>
  <section v-if="feature.format === 'profile'" class="sheet profile">
    <h2>{{ feature.title }}</h2>
    <p>{{ feature.body }}</p>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="view" />
    <FeaturePicture v-if="feature.extra" :media="feature.extra" class="drawing" />
    <ProFigures v-if="feature.cards" :cards="feature.cards" />
  </section>
  <section v-else-if="feature.format === 'source'" class="sheet source">
    <h2>{{ feature.title }}</h2>
    <p v-if="feature.action">
      {{ feature.body.split(feature.action)[0] }}<a :href="feature.href" target="_blank" rel="noopener noreferrer">{{ feature.action }}</a>{{ feature.body.split(feature.action)[1] }}
    </p>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="view" once />
  </section>
  <section v-else-if="feature.format === 'privacy'" class="sheet privacy">
    <h2>{{ feature.title }}</h2>
    <FeaturePicture v-if="feature.media" :media="feature.media" class="view" />
    <div class="columns">
      <article v-for="card in feature.cards" :key="card.title">
        <h3>{{ card.title }}</h3>
        <p>{{ card.body }}</p>
      </article>
    </div>
  </section>
  <section v-else class="feature" :class="feature.format">
    <h2 v-if="feature.accent" class="sheet">{{ feature.accent }}</h2>
    <div class="sheet intro">
      <h3>{{ feature.title }}</h3>
      <p>{{ feature.body }}</p>
    </div>
    <FeaturePicture v-if="feature.media" class="picture" :media="feature.media" :once="feature.format !== 'keys'" />
  </section>
</template>

<style scoped>
section { padding-block: 64px; }
.sheet { width: var(--sheet); margin: auto; }
h2 { font-size: 44px; line-height: 55px; }
h3 { font-size: 24px; line-height: 32px; }
p { line-height: 28px; }
a { font-weight: 500; text-underline-offset: 5px; }
.feature:not(.screen) { padding-top: 48px; }
.feature h2 { margin-bottom: 80px; }
.intro h3 { margin-bottom: 14px; }
.view, .keys .picture, .touchpad .picture { overflow: hidden; border-radius: 12px; }
.keys .picture, .touchpad .picture { width: var(--sheet); margin: 16px auto 0; }
.speakers .picture { margin-top: 12px; }
.profile p { margin: 16px 0 48px; }
.drawing { margin-top: 16px; }
.source p { margin: 20px 0 48px; }
.privacy .view { margin: 32px 0 16px; }
.columns { display: grid; column-gap: 24px; }
article { padding-block: 40px; border-top: 1px solid #c2bebc; }
article h3 { max-width: 708px; margin-bottom: 32px; }
article p { line-height: 24px; }
@media (min-width: 1024px) {
  section { padding-block: 80px; }
  h2 { font-size: 96px; line-height: 1; }
  .feature:not(.screen) { padding-top: 56px; }
  .feature h2 { margin-bottom: 96px; }
  .intro > *, .profile h2, .profile p { width: calc(100% * 5 / 6 - 4px); }
  .intro h3 { margin-bottom: 16px; }
  .intro p { line-height: 1.77778; }
  .keys .picture, .touchpad .picture { margin-top: 24px; }
  .speakers .picture { margin-top: 16px; }
  .profile p, .source p { margin-bottom: 56px; }
  .drawing { margin-top: 24px; }
  .privacy .view { margin: 40px 0 24px; }
  .columns { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 355px) {
  h2 { font-size: 36px; line-height: 44px; }
}
</style>
