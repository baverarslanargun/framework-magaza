<script setup lang="ts">
import EvolutionGallery from '~/components/molecules/EvolutionGallery.vue'
import type { ComputerModel, ExploreSection } from '~/types/model'

const props = defineProps<{ model: ComputerModel; tab: string; sections: ExploreSection[] }>()
const dark = computed(() => props.model.slug === 'laptop13pro' || props.tab === 'gaming')
const parts = computed(() => '/marketplace?compatibility=' + props.model.slug)
const peak = computed(() => Math.max(1, ...props.sections.flatMap(section =>
  section.format === 'benchmark' ? section.cards?.map(card => Number(card.body)) ?? [] : [],
)))
</script>

<template>
  <div class="resources" :class="[model.slug, tab, { dark }]">
    <div class="wrap section">
      <section
        v-for="(block, index) in sections" :key="index" :class="[block.format, { lead: index === 0 }]"
      >
        <h2 v-if="block.format === 'year' && sections[index - 1]?.format !== 'year'">Previous updates</h2>
        <div class="intro" :class="{ split: block.image && !block.cards && block.body && (index > 0 || dark) }">
          <div class="stack">
            <component :is="block.format === 'year' ? 'h3' : 'h2'">{{ block.title }}</component>
            <p v-if="block.body">{{ block.body }}</p>
          </div>
          <ProductVideo
            v-if="block.image && block.video" class="film" :src="block.video" :mobile-src="block.mobileVideo"
            :poster="block.image" :label="block.title"
          />
          <img v-else-if="block.image" :src="block.image" :alt="block.title" loading="lazy">
        </div>

        <img v-if="block.chart" class="chart" :src="block.chart" alt="Desktop gaming performance" loading="lazy">
        <template v-if="block.cards?.length">
          <EvolutionGallery v-if="block.format === 'slides'" :cards="block.cards" />
          <div v-else-if="block.format === 'year'" class="changes">
            <details v-for="group in block.cards" :key="group.title" :open="model.slug === 'laptop12'">
              <summary>{{ group.title }}</summary>
              <div class="tiles">
                <div v-for="option in group.cards" :key="option.title">
                  <h4>{{ option.title }}</h4>
                  <p>{{ option.body }}</p>
                </div>
              </div>
            </details>
          </div>
          <dl v-else-if="block.format === 'table'" class="compatibility">
            <div v-for="row in block.cards" :key="row.title">
              <dt>{{ row.title }}</dt>
              <dd>{{ row.body }}</dd>
            </div>
          </dl>
          <div v-else-if="block.format === 'benchmark'" class="results">
            <div v-for="row in block.cards" :key="row.title">
              <p>{{ row.title }}</p>
              <div class="score">
                <span :style="{ width: (Number(row.body) / peak * 100) + '%' }" />
                <strong>{{ row.body }} FPS</strong>
              </div>
            </div>
          </div>
          <div v-else class="tiles">
            <article v-for="card in block.cards" :key="card.title" class="stack">
              <img v-if="card.image" :src="card.image" :alt="card.title" loading="lazy">
              <h3>{{ card.title }}</h3>
              <p>{{ card.body }}</p>
              <div v-if="card.links" class="actions">
                <NuxtLink
                  v-for="link in card.links" :key="link.href" :to="link.href" class="link"
                  :aria-label="link.label + ', ' + card.title"
                >{{ link.label }}</NuxtLink>
              </div>
            </article>
          </div>
        </template>
        <NuxtLink v-for="link in block.links" :key="link.href" :to="link.href" class="link">{{ link.label }}</NuxtLink>
      </section>
      <div class="row more">
        <NuxtLink class="btn" :to="parts">Shop {{ model.name }} parts</NuxtLink>
        <NuxtLink class="link" :to="'/' + model.slug + '?tab=downloads-and-guides'">Downloads and guides</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resources { background: var(--wash); color: #141d2a; }
.dark { background: #000; color: white; }
section { display: grid; gap: clamp(20px, 3vw, 40px); justify-items: start; margin-bottom: clamp(64px, 8vw, 128px); }
h2 { font-size: clamp(1.8rem, 3.5vw, 3.5rem); line-height: 1.12; }
.lead h2 { font-size: clamp(2.35rem, 5.2vw, 5rem); }
h3 { font-size: clamp(1.35rem, 2vw, 1.875rem); }
h4, dt { font-size: 1.15rem; font-weight: 650; }
h4 { margin-bottom: 8px; }
p, dd { white-space: pre-line; line-height: 1.65; }
.intro { display: grid; width: 100%; gap: 32px; align-items: center; }
.intro img { width: 100%; max-height: 660px; object-fit: contain; }
.film { width: 100%; max-width: 1024px; margin: auto; }
.film :deep(video) { max-height: 620px; height: auto; object-fit: contain; }
.chart { width: 100%; }
.intro p { max-width: 84ch; }
.intro:not(.split) { text-align: center; justify-items: center; }
.intro:not(.split) .stack { align-items: center; }
.tiles { display: grid; gap: 36px 28px; width: 100%; }
article { align-items: start; }
article img { width: 100%; aspect-ratio: 4/3; object-fit: contain; border-radius: 12px; }
.modules article img { background: white; }
.actions { display: grid; gap: 12px; justify-items: start; margin-top: auto; }
.changes, .compatibility, .results { width: 100%; }
.year { margin-bottom: 48px; }
.year .intro { justify-items: start; }
summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; padding: 24px 0; font-weight: 600; font-size: 1.15rem; }
summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; font-size: 1.5rem; }
details[open] summary::after { content: '−'; }
details, .compatibility > div { border-top: 1px solid #909090; }
details .tiles { padding-block: 8px 36px; }
.compatibility > div { display: grid; gap: 16px; padding-block: 24px; }
.results { display: grid; gap: 28px; }
.score { display: flex; gap: 14px; align-items: center; margin-top: 8px; }
.score span { height: 24px; background: var(--orange); }
.score strong { white-space: nowrap; }
.more { justify-content: center; gap: 24px; text-align: center; }
.more .btn { white-space: normal; }
@media (min-width: 680px) {
  .tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .compatibility > div { grid-template-columns: 1fr 2fr; gap: 48px; }
}
@media (min-width: 960px) {
  .split { grid-template-columns: 1fr 1fr; gap: 64px; }
  section:nth-child(odd) .split :is(img, .film) { order: -1; }
  .tiles:not(:has(> :nth-child(2):last-child)) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .year { grid-template-columns: 22% 1fr; }
  .year h2 { grid-column: 1 / -1; }
  .year h3 { font-size: 3rem; }
}
</style>
