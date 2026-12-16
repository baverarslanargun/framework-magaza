<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ model: string; feature: ModelFeature }>()
</script>

<template>
  <section class="highlights" :class="model">
    <div class="content">
      <h2 v-if="feature.title">{{ feature.title }}</h2>
      <div class="cards">
        <article v-for="(card, index) in feature.cards" :key="card.title">
          <FeaturePicture v-if="card.media" :media="card.media" class="photo" once />
          <div class="description">
            <h3>{{ card.title }}</h3>
            <p v-if="card.body.includes('ϟ')">
              {{ card.body.split('ϟ')[0] }}<a href="#fw12-battery-info-anchor" aria-label="Battery test details">ϟ</a>{{ card.body.split('ϟ')[1] }}
            </p>
            <p v-else>
              <a v-if="model === 'laptop13pro' && !index" href="#fw13pro-battery-info" aria-label="Battery test details">ϟ</a> {{ card.body }}
            </p>
          </div>
        </article>
      </div>
      <a v-if="model === 'laptop12'" class="btn outline" href="https://youtu.be/459a7YBmBOE">
        ▶︎ Meet the new Framework Laptop 12
      </a>
    </div>
  </section>
</template>

<style scoped>
.highlights { background: #f2f2f2; color: #1f1f1f; padding: 96px 0 64px; }
.content { width: min(100% - 48px, 720px); margin-inline: auto; }
h2 { font-size: 1.875rem; line-height: 1.2; margin-bottom: 32px; }
.cards { display: grid; gap: 20px; }
article { min-width: 0; overflow: hidden; border-radius: 12px; }
.photo { display: block; width: 100%; aspect-ratio: 1; }
.highlights:not(.laptop12) .photo { overflow: hidden; border-radius: 12px; }
.description { padding: 24px 0 32px; line-height: 1.75; }
h3, .highlights:not(.laptop13) p { max-width: 65ch; }
h3 { font-size: 1rem; line-height: inherit; margin-bottom: 20px; }
p a { font-weight: 500; text-decoration: underline; }
.laptop13pro { background: black; color: white; }
.laptop13 h3 { font-size: 1.5rem; line-height: 2rem; margin-bottom: 8px; }
.laptop13 .description { line-height: 1.5; }
.laptop13 h2, .laptop13 h3 { color: #141d2a; }
.laptop12 article { display: flex; flex-direction: column; justify-content: space-between; }
.laptop12 article:first-child { background: #a9b99e; }
.laptop12 article:nth-child(2) { background: #cdc6ef; }
.laptop12 article:last-child { background: #f0cac9; }
.laptop12 .description { padding-inline: 32px; }
.btn { display: flex; min-height: 41px; width: fit-content; margin: 44px auto 0; text-align: center; }
@media (min-width: 1024px) {
  .content { width: calc(100% - 48px); }
  .highlights { padding-bottom: 80px; }
  .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
  .description { line-height: 1.77778; }
  .laptop12 .description { padding-right: 64px; }
  h2 { width: calc(100% * 5 / 6 - 4px); margin-bottom: 40px; }
  h3 { margin-bottom: 1.33333rem; }
  .btn { margin-top: 56px; }
}
@media (min-width: 1280px) {
  .content { width: min(100% - 80px, 1360px); }
}
</style>
