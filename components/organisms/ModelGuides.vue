<script setup lang="ts">
import type { GuideGroup } from '~/types/model'

defineProps<{ groups: GuideGroup[]; slug: string }>()
</script>

<template>
  <div class="handbook" :class="slug">
    <SectionTitle text="Downloads and Guides" :dark="['desktop', 'laptop13pro'].includes(slug)" />
    <div class="wrap section">
      <section v-for="group in groups" :key="group.title">
        <h2>{{ group.title }}</h2>
        <div class="cards">
          <article v-for="card in group.cards" :key="card.title" :class="{ illustrated: card.image }">
            <img v-if="card.image" :src="card.image" width="128" height="128" alt="" loading="lazy">
            <h3>{{ card.title }}</h3>
            <p>{{ card.body }}</p>
            <div v-if="card.links.length" class="actions">
              <NuxtLink
                v-for="link in card.links" :key="link.href" :to="link.href"
                :external="link.href.startsWith('https:')" :target="link.href.startsWith('https:') ? '_blank' : undefined"
                :class="card.links.length === 1 ? 'btn' : 'link'"
                :aria-label="link.label + ', ' + card.title"
              >{{ link.label }}</NuxtLink>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.handbook { background: var(--wash); }
section + section { margin-top: clamp(48px, 6vw, 96px); }
h2 { margin-bottom: 32px; max-width: 740px; font-size: clamp(2rem, 3.5vw, 3.25rem); }
.cards { display: grid; gap: 24px; }
article { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 24px; background: white; border-radius: 12px; }
img { border-radius: 8px; object-fit: cover; }
p { white-space: pre-line; line-height: 1.6; }
.actions { display: grid; justify-items: start; gap: 14px; margin-top: auto; padding-top: 16px; }
.actions a { white-space: normal; overflow-wrap: anywhere; line-height: 1.4; }
.actions .btn { justify-self: end; text-align: center; }
.keyboard section:first-child img { width: 100%; height: auto; object-fit: contain; }
@media (min-width: 900px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  article { padding: 32px; }
  .illustrated { min-height: 280px; }
  .illustrated img { position: absolute; right: 32px; top: 32px; }
  .illustrated :is(h3, p) { max-width: calc(100% - 150px); }
  .illustrated p { margin-bottom: 42px; }
  .keyboard section:first-child article { grid-column: span 2; display: grid; grid-template-columns: 1fr 1fr; }
  .keyboard section:first-child img { position: static; grid-row: span 2; }
  .keyboard section:first-child :is(h3, p) { max-width: none; }
}
</style>
