<script setup lang="ts">
import type { ModelMenu } from '~/types/navigation'

defineProps<{ model: ModelMenu }>()
defineEmits<{ open: [href: string] }>()
</script>

<template>
  <div class="model-links">
    <AppLink :href="model.overview" @open="$emit('open', $event)" class="photo" :aria-label="'Framework ' + model.name">
      <img :src="'/menu/' + model.slug + '.jpg'" alt="" width="200" height="200">
    </AppLink>
    <AppLink :href="model.overview" @open="$emit('open', $event)" class="name" :aria-label="'Learn more about ' + model.name">{{ model.name }}</AppLink>
    <div class="links">
      <AppLink v-for="link in model.links" :key="link.to" :href="link.to" @open="$emit('open', $event)">
        {{ link.title }}
      </AppLink>
      <AppLink class="action" :href="model.action.to" @open="$emit('open', $event)">{{ model.action.title }}</AppLink>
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
@media (width < 1280px) {
  .model-links { padding: 0; }
  .photo { display: block; margin-bottom: 20px; }
  .model-links:only-child .photo { margin-bottom: 36px; }
  .model-links img { position: static; height: auto; }
  .name { font-size: 1.125rem; line-height: 24px; display: block; }
  .links { gap: 16px; justify-items: stretch; margin-top: 16px; }
  .links a { font: inherit; position: relative; }
  .links a::after { content: ''; position: absolute; inset: -8px 0; }
  .links .action { margin: 0; font-weight: 600; }
}
</style>
