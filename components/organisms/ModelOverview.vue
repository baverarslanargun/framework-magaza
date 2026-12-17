<script setup lang="ts">
import ModelNewsletter from './ModelNewsletter.vue'
import StoryShowcase from './StoryShowcase.vue'
import StoryColumns from './StoryColumns.vue'
import CommunityProjects from './CommunityProjects.vue'
import Laptop13Banner from './Laptop13Banner.vue'
import Laptop16Story from './Laptop16Story.vue'
import Laptop12Story from './Laptop12Story.vue'
import type { ModelDetail } from '~/types/model'

defineProps<{ detail: ModelDetail }>()
</script>

<template>
  <div class="overview" :class="detail.model.slug">
    <template v-for="(feature, index) in detail.features" :key="index">
      <ModelHighlights
        v-if="index === 0 && detail.model.slug.startsWith('laptop')"
        :model="detail.model.slug" :feature="feature"
      />
      <ModelEditions
        v-else-if="feature.format === 'editions' && detail.model.slug.startsWith('laptop')"
        :model="detail.model.slug" :feature="feature"
      />
      <ModelOffer
        v-else-if="feature.format === 'business' || feature.format === 'repair'"
        :model="detail.model.slug" :feature="feature"
      />
      <ModelNewsletter v-else-if="feature.format === 'newsletter'" :model="detail.model.slug" :feature="feature" />
      <CommunityProjects v-else-if="feature.format === 'community'" :feature="feature" />
      <StoryColumns v-else-if="feature.format === 'columns'" :feature="feature" :model="detail.model.slug" />
      <StoryShowcase v-else-if="feature.format === 'showcase'" :feature="feature" />
      <Laptop13Banner v-else-if="detail.model.slug === 'laptop13'" :feature="feature" />
      <Laptop16Story v-else-if="detail.model.slug === 'laptop16'" :feature="feature" />
      <Laptop12Story v-else-if="detail.model.slug === 'laptop12'" :feature="feature" />
      <section v-else class="section" :class="[feature.format, { dark: feature.dark }]">
        <div class="wrap story">
          <h2 v-if="feature.title">{{ feature.title }} <span v-if="feature.accent">{{ feature.accent }}</span></h2>
          <FeaturePicture v-if="feature.media" class="hero" :media="feature.media" />
          <p v-if="feature.body">{{ feature.body }}</p>
          <ExpansionPreview v-if="feature.format === 'ports'" :options="detail.ports" />
          <div v-if="feature.cards" class="cards" :class="'count-' + feature.cards.length">
            <article v-for="card in feature.cards" :key="card.title">
              <FeaturePicture v-if="card.media" :media="card.media" />
              <h3>{{ card.title }}</h3>
              <p v-if="card.body">{{ card.body }}</p>
              <NuxtLink v-if="card.href" :class="feature.format === 'press' ? 'link' : 'btn'" :to="card.href">{{ card.action }}</NuxtLink>
            </article>
          </div>
          <NuxtLink v-if="feature.href" class="btn outline" :to="feature.href">{{ feature.action }}</NuxtLink>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.overview { background: var(--wash); color: #141d2a; }
.overview:is(.laptop13, .laptop16, .laptop13pro) {
  --sheet: min(100% - 48px, 720px);
  background: #f2f2f2; color: #1f1f1f;
}
.overview.laptop13pro { background: #000; color: white; }
@media (min-width: 1024px) { .overview:is(.laptop13, .laptop16, .laptop13pro) { --sheet: calc(100% - 48px); } }
@media (min-width: 1280px) { .overview:is(.laptop13, .laptop16, .laptop13pro) { --sheet: min(100% - 80px, 1360px); } }
.dark { background: #000; color: white; }
.story { display: grid; justify-items: center; gap: 28px; text-align: center; }
h2 { max-width: 20ch; font-size: clamp(2.25rem, 5.5vw, 5.75rem); line-height: 1.1; }
h2 span { color: #bf441b; }
.story > p { max-width: 68ch; line-height: 1.75; }
.hero { width: 100%; max-width: 1140px; }
.hero :deep(img) { max-height: 780px; object-fit: contain; }
.hero.clip { max-width: 100%; }
.cards { display: grid; gap: 36px 24px; width: 100%; text-align: left; }
article { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; gap: 12px; }
article p { color: var(--quiet); line-height: 1.6; }
.dark article p { color: #d3d3d3; }
article > picture, article > .clip { width: 100%; margin-bottom: 12px; border-radius: 12px; overflow: hidden; }
article h3 { font-size: clamp(1.25rem, 1.6vw, 1.5rem); line-height: 1.15; }
.gallery article :deep(img) { aspect-ratio: 1; object-fit: cover; }
.editions .cards { max-width: 1040px; }
.editions article { align-items: center; text-align: center; }
.editions article p { margin-bottom: 12px; max-width: 42ch; }
.editions article a { margin-top: auto; }
.numbers .cards { text-align: center; }
.numbers article { align-items: center; gap: 4px; }
.numbers h3 { font-size: clamp(1.75rem, 3.2vw, 3rem); }
.numbers.dark h3 { color: var(--orange); }
.numbers .hero.clip { max-width: 320px; }
.numbers .count-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.uses article { border-top: 1px solid var(--line); padding-top: 20px; }
.uses h3 { font-size: 1rem; }
.laptop13pro .press { background: black; color: white; }
.laptop13pro .press article p { color: #eee; }
.press { padding-block: 32px; }
.press .cards { justify-content: center; }
.press .count-1 { max-width: 680px; grid-template-columns: 1fr; }
.press article { align-items: center; text-align: center; }
.press article > picture { max-width: 136px; margin: 0; border-radius: 0; }
.press article :deep(img) { height: 48px; object-fit: contain; filter: brightness(0) invert(1); }
.press article h3 { order: 1; font-size: 1rem; }
.press article a { order: 2; }
.press article p { font-size: 1.1rem; margin: auto 0; }
.keyboard .wrap { max-width: 1140px; }
.keyboard .story > h2 { font-size: 1.875rem; max-width: 100%; }
.laptop13pro .story > h2 { max-width: 21ch; }
.split .story, .reverse .story, .ports .story { text-align: left; justify-items: start; }
.split h2, .reverse h2, .ports h2 { font-size: clamp(2rem, 4vw, 4rem); }
.ports .hero, .split .hero, .reverse .hero { border-radius: 12px; overflow: hidden; }
@media (min-width: 640px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .count-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 900px) {
  .story { gap: 44px; }
  .count-5, .count-6, .count-7 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .numbers .count-4, .uses .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .split .story, .reverse .story, .ports .story {
    grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 6%; align-content: center;
  }
  .split .hero, .ports .hero, .reverse .hero { grid-area: 1 / 1 / 5; align-self: center; }
  .reverse .hero { grid-column: 2; }
  .split h2, .ports h2, .reverse h2 { align-self: end; }
  .split .story > .btn, .reverse .story > .btn { align-self: start; }
  .dark .story > p { max-width: 1120px; line-height: 1.75; }
}
@media (max-width: 460px) {
  .numbers h3 { font-size: 1.5rem; }
  .numbers .cards { gap: 24px 8px; }
  .numbers p { font-size: .875rem; }
}
</style>
