<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

defineProps<{ model: ComputerModel; configurationLink: string }>()
</script>

<template>
  <section class="intro" :class="model.slug">
    <ProductVideo
      v-if="model.video"
      :src="model.video"
      :mobile-src="model.mobileVideo"
      :poster="model.image"
      :mobile-poster="model.mobile"
      :label="model.name"
      class="picture movie"
    />
    <picture v-else class="picture">
      <source media="(max-width: 1023px)" :srcset="model.mobile">
      <img :src="model.image" :alt="model.name" fetchpriority="high">
    </picture>
    <div class="position">
      <div class="words">
        <img v-if="model.badge" :src="model.badge" alt="Updated" width="73" height="24">
        <h1>{{ model.title }} <span v-if="model.accent">{{ model.accent }}</span></h1>
        <p v-if="model.slug !== 'laptop12'">{{ model.description }}</p>
        <slot v-if="model.slug === 'keyboard'" />
        <NuxtLink v-else class="btn" :to="configurationLink">Configure now</NuxtLink>
      </div>
    </div>
    <p v-if="model.slug === 'laptop12'" class="description">{{ model.description }}</p>
  </section>
</template>

<style scoped>
@font-face { font-family: FrameworkPixel; src: url('/fonts/pixel.otf') format('opentype'); font-display: swap; }
.intro { color: #141d2a; }
.picture img { width: 100%; }
.words { padding: 32px var(--gutter); }
.words > img { margin-bottom: 32px; }
.words > p { margin-top: 16px; }
.words > a { margin-top: 32px; }
.desktop, .laptop13pro { background: black; color: white; }
.desktop .picture { aspect-ratio: 1280 / 962; }
.laptop13pro .picture { aspect-ratio: 1280 / 957; }
.laptop13pro span { display: block; color: #ff7145; }
.laptop13 { background: #d3ddc9; }
.laptop13 h1 span { display: block; }
@media (max-width: 1023px) {
  .laptop13 { display: grid; min-height: calc(100svh - var(--nav-height)); }
  .laptop13 .picture, .laptop13 .position { grid-area: 1 / 1; }
  .laptop13 .picture { position: relative; }
  .laptop13 .picture img { position: absolute; inset: 0; height: 100%; object-fit: cover; object-position: center bottom; }
  .laptop13 .position { z-index: 1; }
  .laptop13 .words { padding: 32px 32px max(42svh, 300px); }
  .keyboard h1 { line-height: 40px; }
}
.laptop12 { display: flex; flex-direction: column; text-align: center; background: #a9ba9e; }
.laptop12 .position { order: -1; }
.laptop12 .words { max-width: 1120px; margin: auto; padding-bottom: 0; }
.laptop12 h1 { font-size: 40px; line-height: 1.25; }
.description { width: min(100% - var(--gutter) * 2, 896px); margin-inline: auto; line-height: 28px; padding-bottom: 64px; }
.laptop12 .picture { aspect-ratio: 3; }
.laptop16 { background: #fcbe52; }
.laptop16 h1 { font-family: FrameworkPixel, monospace; font-weight: 400; line-height: 1.28; }
.laptop16 .words { padding-top: 37px; }
.movie { aspect-ratio: 512 / 325; }
.keyboard .picture { aspect-ratio: 1024 / 683; }
.keyboard .words { margin: auto; max-width: 560px; }
.keyboard p { line-height: 1.75; }
@media (min-width: 1024px) {
  .intro:not(.laptop12) { display: grid; }
  .picture, .position { grid-area: 1 / 1; }
  .picture { width: 100%; }
  .picture img { height: 100%; object-fit: cover; }
  .position { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: center; z-index: 1; padding: 64px 80px; pointer-events: none; }
  .words { padding: 0; grid-column: 1 / 6; pointer-events: auto; }
  .laptop13pro .picture { aspect-ratio: 2; }
  .laptop13pro .words { grid-column: 8 / 13; }
  .laptop13 .picture { aspect-ratio: auto; height: clamp(530px, 100svh - var(--nav-height), 56vw); }
  .laptop13 .picture img { object-position: 80% center; }
  .laptop13 .words { max-width: 33vw; }
  .desktop .picture { aspect-ratio: 16 / 9; }
  .movie { aspect-ratio: 1.92; }
  .laptop16 .position { padding-bottom: 96px; }
  .laptop16 .movie { width: 86%; justify-self: end; align-self: center; }
  .laptop16 .words { grid-column: 1 / 6; max-width: 35vw; padding-top: 0; }
  .laptop16 .position { min-height: 52vw; }
  .laptop16 h1 { font-size: clamp(1.8rem, 2.7vw, 2.4rem); }
  .laptop12 h1 { font-size: clamp(3rem, 5vw, 4.5rem); line-height: 1; }
  .laptop12 .position { display: block; padding: 33px 40px 0; }
  .description { padding-bottom: 80px; }
  .keyboard { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .keyboard .picture { position: relative; aspect-ratio: auto; min-height: calc(100svh - var(--nav-height)); }
  .keyboard .picture img { position: absolute; inset: 0; }
  .keyboard .position { grid-column: 2; display: block; padding: 80px 40px; }
  .keyboard .words { max-width: 512px; }
  .keyboard h1 { font-size: 3rem; line-height: 1; }
}
@media (min-width: 1024px) and (max-width: 1300px) {
  .position { padding: 48px; }
}
</style>
