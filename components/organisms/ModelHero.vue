<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const props = defineProps<{ model: ComputerModel; configurationLink: string }>()
const description = computed(() => props.model.description.split(/(NVIDIA® GeForce RTX™ 5070|AMD's latest Ryzen™ AI 300 Series|ϟ)/))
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
      class="picture movie" once
    />
    <picture v-else class="picture">
      <source media="(max-width: 1023px)" :srcset="model.mobile">
      <img :src="model.image" :alt="model.name" fetchpriority="high">
    </picture>
    <div class="position">
      <div class="words">
        <img v-if="model.badge" :src="model.badge" alt="Updated" width="73" height="24">
        <h1><span>{{ model.title }} <span v-if="model.accent" class="accent">{{ model.accent }}</span></span></h1>
        <p v-if="model.slug !== 'laptop12'">
          <template v-for="(part, index) in description" :key="index">
            <NuxtLink v-if="part === 'ϟ'" :to="'/' + model.slug + '#fw13pro-battery-info'" aria-label="Battery test conditions">ϟ</NuxtLink>
            <span v-else-if="index % 2" class="chip-name">{{ part }}</span>
            <template v-else>{{ part }}</template>
          </template>
        </p>
        <slot v-if="model.slug === 'keyboard'" />
        <NuxtLink v-else class="btn" :to="configurationLink">Configure now</NuxtLink>
      </div>
    </div>
    <p v-if="model.slug === 'laptop12'" class="description">{{ model.description }}</p>
  </section>
</template>

<style scoped>
@font-face { font-family: FrameworkPixel; src: url('/fonts/pixel.otf') format('opentype'); font-display: swap; }
.intro { color: #1f1f1f; }
h1 { color: #101828; }
.desktop h1, .laptop13pro h1 { color: white; }
.picture img { width: 100%; }
.words { padding: 32px var(--gutter); }
.words > img { margin-bottom: 32px; }
.words > p { margin-top: 16px; }
.words > a { margin-top: 32px; }
.desktop, .laptop13pro { background: black; color: white; }
.desktop .picture { aspect-ratio: 1280 / 962; }
.laptop13pro .picture { aspect-ratio: 1280 / 957; }
.laptop13pro .accent { display: block; color: #eb6534; }
.laptop13 { background: #d3ddc9; }
.laptop13 .accent { display: block; }
@media (max-width: 1023px) {
  .laptop13pro .words, .laptop16 .words { padding-inline: 24px; max-width: 768px; margin-inline: auto; }
  .laptop13pro .words > :is(h1, p), .laptop16 .words > :is(h1, p), .laptop13 .words > :is(h1, p) { max-width: 708px; }
  .laptop13 { display: grid; min-height: calc(100svh - var(--nav-height)); }
  .laptop13 .picture, .laptop13 .position { grid-area: 1 / 1; }
  .laptop13 .picture { position: relative; }
  .laptop13 .picture img { position: absolute; inset: 0; height: 100%; object-fit: cover; object-position: center; }
  .laptop13 .position { z-index: 1; }
  .laptop13 .words { padding: 32px 32px max(42svh, 300px); }
  .keyboard h1 { line-height: 40px; }
}
.laptop12 { display: flex; flex-direction: column; text-align: center; background: #a9b99e; }
.laptop12 .position { order: -1; }
.laptop12 .words { max-width: 768px; margin: auto; padding: 32px 24px 0; }
.laptop12 h1 { font-size: 40px; line-height: 1.25; }
.description { width: min(100% - 48px, 720px); margin-inline: auto; line-height: 28px; padding-bottom: 64px; }
.laptop16 { background: #fdbe56; margin-top: -48px; padding-top: 5.56%; }
.laptop16 h1 > span, .laptop16 .chip-name { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.laptop16 .words { padding-top: 64px; }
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
  .laptop13pro .position, .laptop16 .position, .laptop13 .position { padding: 80px; }
  .laptop13pro { grid-template-columns: minmax(0, 1fr); }
  .laptop13pro .picture { aspect-ratio: 2; min-width: 0; align-self: start; }
  .laptop13pro .position { padding-block: 78px; }
  .laptop13pro .words { grid-column: 8 / 13; }
  .laptop13 .picture { aspect-ratio: auto; height: max(540px, 100svh - 48px); }
  .desktop .picture { aspect-ratio: 16 / 9; }
  .laptop16 { margin-top: -64px; padding-top: .278%; }
  .laptop16 .movie { aspect-ratio: 16 / 9; }
  .laptop16 .words { grid-column: 1 / 7; padding-top: 28px; }
  .laptop16 .words > img { margin-bottom: 29px; }
  .laptop12 { margin-top: -64px; }
  .laptop12 h1 { font-size: 72px; line-height: 1; }
  .laptop12 .position { display: block; padding: 97px 24px 0; }
  .laptop12 .words { max-width: 100%; width: calc(100% * 5 / 6 - 4px); padding: 0; }
  .description { width: calc((100% - 48px) * 2 / 3 - 8px); padding-bottom: 80px; }
  .keyboard { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .keyboard .picture { position: relative; aspect-ratio: auto; min-height: calc(100svh - var(--nav-height)); }
  .keyboard .picture img { position: absolute; inset: 0; }
  .keyboard .position { grid-column: 2; display: block; padding: 80px 40px; }
  .keyboard .words { max-width: 512px; }
  .keyboard h1 { font-size: 3rem; line-height: 1; }
}
@media (min-width: 1024px) and (max-width: 1300px) {
  .desktop .position { padding: 48px; }
}
@media (min-width: 1280px) {
  .laptop12 .position { max-width: 1440px; width: 100%; margin-inline: auto; padding-inline: 40px; }
  .description { max-width: 896px; width: calc((100% - 80px) * 2 / 3 - 8px); }
}
</style>
