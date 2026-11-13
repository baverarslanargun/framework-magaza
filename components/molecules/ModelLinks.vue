<script setup lang="ts">
import type { ModelLink } from '~/types/navigation'

defineProps<{ model: ModelLink }>()
</script>

<template>
  <div class="model-links">
    <NuxtLink :to="'/' + model.slug" class="name">
      <img :src="'/menu/' + model.slug + '.jpg'" alt="" width="200" height="200">
      <span>{{ model.name }}</span>
    </NuxtLink>
    <div class="links">
      <NuxtLink :to="'/' + model.slug + '?tab=specs'">Specs</NuxtLink>
      <NuxtLink :to="'/marketplace?compatibility=' + model.slug">Shop parts</NuxtLink>
      <NuxtLink :to="'/' + model.slug + '?tab=downloads-and-guides'">Downloads and guides</NuxtLink>
      <NuxtLink
        class="action"
        :to="model.slug === 'keyboard' ? '/keyboard' : '/configure/' + model.slug"
      >
        {{ model.slug === 'keyboard' ? 'Shop now' : 'Configure now' }}
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.model-links { position: relative; min-height: 200px; padding-left: 232px; }
.model-links img { position: absolute; top: 0; left: 0; width: 200px; aspect-ratio: 1; object-fit: cover; border-radius: 16px; }
.links { display: grid; justify-items: start; gap: 12px; margin-top: 12px; }
a { font-size: .875rem; text-decoration: none; }
a:hover { text-decoration: underline; }
.name { font-size: 1.25rem; font-weight: 600; }
.action { margin-top: 6px; font-size: 1rem; font-weight: 600; }
@media (max-width: 1023px) {
  .model-links { padding: 0; }
  .model-links img { position: static; margin-bottom: 16px; }
  .links { gap: 0; }
  .name { font-size: 1.125rem; }
  .links a { font-size: 1rem; }
  .action { margin: 0; }
  .links a { display: flex; align-items: center; min-height: 44px; }
}
</style>
