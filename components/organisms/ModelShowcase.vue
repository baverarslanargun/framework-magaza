<script setup lang="ts">
import type { Banner } from '~/types/catalog'

defineProps<{ banner: Banner }>()
</script>

<template>
  <section class="showcase" :class="{ right: banner.right, light: banner.light }">
    <ProductVideo
      v-if="banner.video"
      :src="banner.video"
      :poster="banner.image"
      :mobile-src="banner.mobileVideo"
      :mobile-poster="banner.mobile"
      :label="banner.title"
      class="media film"
    />
    <picture v-else class="media">
      <source media="(max-width: 1023px)" :srcset="banner.mobile">
      <img :src="banner.image" :alt="banner.title" loading="lazy">
    </picture>
    <div class="copy">
      <div>
        <h2>{{ banner.title }}</h2>
        <p>{{ banner.description }}</p>
        <div class="row">
          <NuxtLink class="btn" :to="'/configure/' + banner.model">Configure now</NuxtLink>
          <NuxtLink class="btn outline" :to="'/' + banner.model">Learn more</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase { position: relative; color: #17202e; }
.media { overflow: hidden; border-radius: 12px; }
.media img { width: 100%; height: 100%; object-fit: cover; }
.media img { aspect-ratio: 1; }
.light .media img { aspect-ratio: 1024 / 766; }
.film { aspect-ratio: 1; }
.copy { padding-block: 32px; }
h2 { margin-bottom: 8px; }
.row { gap: 8px; margin-top: 32px; }
@media (min-width: 1024px) {
  .showcase { display: grid; }
  .media, .copy { grid-area: 1 / 1; }
  .film { aspect-ratio: 2; width: 100%; }
  .media img { aspect-ratio: 2; }
  .light .media img { aspect-ratio: 16 / 9; }
  .light h2, .showcase:nth-child(2) h2 { max-width: 325px; }
  .light { color: white; }
  .light .media { background: black; }
  .copy { display: grid; grid-template-columns: repeat(12, 1fr); align-items: center; padding: 40px; z-index: 1; pointer-events: none; }
  .copy > div { grid-column: 1 / 6; pointer-events: auto; }
  .right .copy > div { grid-column: 8 / 13; }
}
</style>
