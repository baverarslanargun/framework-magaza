<script setup lang="ts">
import type { ComputerModel } from '~/types/model'
defineProps<{ model: ComputerModel }>()
</script>

<template>
  <section class="wrap section feature">
    <img :src="model.feature" :alt="model.name" loading="lazy">
    <div class="stack">
      <h2>{{ model.headline }}</h2>
      <p>{{ model.intro }}</p>
      <NuxtLink class="link" :to="'/marketplace?compatibility=' + model.slug">Shop compatible parts</NuxtLink>
    </div>
  </section>
  <section class="wrap section feature">
    <div class="stack">
      <h2>{{ model.upgradeTitle }}</h2>
      <p>{{ model.upgradeText }}</p>
      <NuxtLink class="link" :to="'/guides?model=' + model.slug">Browse guides</NuxtLink>
    </div>
    <ProductVideo v-if="model.film" :src="model.film" :poster="model.upgrade" :label="model.name + ' details'" />
    <img v-else :src="model.upgrade" :alt="model.upgradeTitle" loading="lazy">
  </section>
  <div class="wrap section row">
    <NuxtLink class="btn outline" to="/models">Explore all models</NuxtLink>
    <NuxtLink v-if="model.slug !== 'keyboard'" class="btn" :to="'/configure/' + model.slug">Configure now</NuxtLink>
  </div>
</template>

<style scoped>
.feature { display: grid; gap: 32px; align-items: center; }
.feature + .feature { padding-top: 0; }
.feature > img, .feature > .video { width: 100%; max-height: 620px; border-radius: 12px; overflow: hidden; object-fit: cover; }
.video { aspect-ratio: 1; }
.row { justify-content: center; border-top: 1px solid var(--line); }
@media (min-width: 900px) {
  .feature { grid-template-columns: 1fr 1fr; gap: 7%; }
  h2 { font-size: clamp(2.25rem, 4vw, 4.5rem); line-height: 1.05; }
  p { font-size: 1.25rem; }
}
@media (max-width: 899px) { .feature > .stack { order: 1; } }
</style>
