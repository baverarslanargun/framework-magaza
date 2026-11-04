<script setup lang="ts">
import type { ComputerModel } from '~/types/model'
import type { Product } from '~/types/catalog'

defineProps<{ model: ComputerModel; product: Product }>()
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
        <p>{{ model.description }}</p>
        <KeyboardOffer v-if="model.slug === 'keyboard'" :product="product" />
        <NuxtLink v-else class="btn" :to="'/configure/' + model.slug">Configure now</NuxtLink>
      </div>
    </div>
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
.laptop13 .picture { aspect-ratio: 1; }
.laptop12 { display: flex; flex-direction: column-reverse; text-align: center; background: #a9ba9e; }
.laptop12 .words { max-width: 1024px; margin: auto; }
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
  .laptop13 .picture { aspect-ratio: 3787 / 2367; }
  .desktop .picture, .movie { aspect-ratio: 16 / 9; }
  .laptop16 .words { grid-column: 1 / 7; }
  .laptop16 .words { padding-top: 0; }
  .laptop12 h1 { font-size: clamp(3rem, 5vw, 4.5rem); line-height: 1.06; }
  .laptop12 .position { display: block; padding: 96px 40px 48px; }
  .laptop12 p { max-width: 720px; margin: 24px auto 0; }
  .keyboard { grid-template-columns: 1fr 1fr; }
  .keyboard .picture { aspect-ratio: 2 / 3; }
  .keyboard .position { grid-column: 2; display: block; padding: 80px 40px; }
  .keyboard .words { max-width: 512px; }
  .keyboard h1 { font-size: 3rem; line-height: 1; }
}
@media (min-width: 1024px) and (max-width: 1300px) {
  .position { padding: 48px; }
}
</style>
