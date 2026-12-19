<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ model: string; feature: ModelFeature }>()
</script>

<template>
  <section class="editions" :class="model">
    <div class="summary">
      <h2 v-if="model === 'laptop16'"><span>The choice</span> is yours <span>🙂</span></h2>
      <h2 v-else>{{ feature.title }}</h2>
      <p>{{ feature.body }}</p>
    </div>
    <div class="options">
      <article v-for="card in feature.cards" :key="card.title">
        <NuxtLink v-if="card.media && card.href" class="photo" :to="card.href" :aria-label="'Configure ' + card.title">
          <FeaturePicture :media="card.media" />
          <span v-if="card.badge" class="platform">{{ card.badge }}</span>
        </NuxtLink>
        <div class="details">
          <div>
            <h3>{{ card.title }}</h3>
            <p>{{ card.body }}</p>
          </div>
          <NuxtLink v-if="card.href" :to="card.href" class="btn">{{ card.action }}</NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.editions { background: #f2f2f2; color: #1f1f1f; padding: 64px 0 48px; }
.summary, .options { width: min(100% - 48px, 720px); margin-inline: auto; }
.summary { margin-bottom: 16px; }
h2 { font-size: 30px; line-height: 36px; margin-bottom: 16px; color: #101828; }
.laptop13 .summary { margin-bottom: 48px; }
.laptop13 .summary > * { max-width: 708px; }
.laptop13 h2 { margin-bottom: 4px; }
.laptop12 h2 { font-size: 36px; line-height: 40px; }
.laptop13pro { background: black; color: white; }
.laptop13pro h2 { color: white; font-size: 44px; line-height: 55px; }
.summary p { line-height: 28px; }
.options { display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px 24px; }
article { position: relative; }
.photo { display: block; position: relative; border-radius: 12px; overflow: hidden; }
.photo:focus-visible { outline-offset: 3px; }
.photo :deep(img) { transition: transform .3s ease; object-fit: cover; }
.photo:hover :deep(img) { transform: scale(1.03); }
.platform {
  position: absolute; top: 16px; left: 12px; padding: 8px 12px; border-radius: 4px;
  max-width: calc(100% - 24px); background: #eaf5f5; color: #496e6e;
  font-size: .875rem; line-height: 20px; font-weight: 500;
}
.details { padding-top: 16px; }
h3 { font-size: 24px; line-height: 32px; }
.laptop16 h3 { font-size: 20px; line-height: 28px; }
.laptop16 h2 span { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.laptop16 article + article h3 { font-size: 16px; }
.details p { margin-top: 2px; max-width: 638px; font-size: .875rem; line-height: 20px; font-weight: 500; }
.details a { margin-top: 20px; }
@media (min-width: 1024px) {
  .editions { padding-block: 96px 56px; }
  .summary, .options { width: min(100% - 48px, 1360px); }
  .summary { margin-bottom: 24px; }
  .laptop12 h2 { font-size: 60px; line-height: 1; }
  .laptop13pro { padding-top: 80px; }
  .laptop13pro h2 { font-size: 96px; line-height: 1; }
  .laptop13pro .summary > * { width: calc(100% * 5 / 6 - 4px); }
  .laptop12 .summary > * { width: calc(100% * 11 / 12 - 2px); }
  .laptop13 h2 { margin-bottom: 8px; }
  .laptop16 .summary > * { width: calc(100% * 7 / 12 - 10px); }
  .laptop16 .summary p, .laptop13 .summary p { line-height: 1.778; }
  .options { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .photo, .photo :deep(picture), .photo :deep(img) { height: 100%; }
  .details {
    position: absolute; inset: 0; display: flex; padding: 32px; gap: 32px;
    align-items: flex-end; justify-content: space-between; color: #f3f2f2;
    border-radius: 12px;
    background: linear-gradient(transparent 70%, rgb(0 0 0 / 50%));
  }
  .details a { margin: 0; flex: none; }
}
@media (min-width: 1280px) {
  .summary, .options { width: min(100% - 80px, 1360px); }
  .platform { top: 32px; left: 32px; }
}
</style>
