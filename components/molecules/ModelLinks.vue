<script setup lang="ts">
import type { ModelLink } from '~/types/navigation'

defineProps<{ model: ModelLink }>()
</script>

<template>
  <div class="model-links">
    <NuxtLink :to="'/model/' + model.slug" :aria-label="model.name">
      <img :src="'/menu/' + model.slug + '.jpg'" alt="" width="200" height="200">
    </NuxtLink>
    <div class="links">
      <NuxtLink :to="'/model/' + model.slug" class="name">{{ model.name }}</NuxtLink>
      <NuxtLink :to="'/model/' + model.slug + '?sekme=ozellikler'">Teknik özellikler</NuxtLink>
      <NuxtLink :to="'/magaza?model=' + model.slug">Uyumlu parçalar</NuxtLink>
      <NuxtLink :to="'/model/' + model.slug + '?sekme=kilavuzlar'">İndirmeler ve kılavuzlar</NuxtLink>
      <NuxtLink
        class="btn"
        :to="model.slug === 'keyboard' ? '/urun/kablosuz-klavye' : '/yapilandir/' + model.slug"
      >
        {{ model.slug === 'keyboard' ? 'Ürünü incele' : 'Yapılandır' }}
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.model-links { display: flex; align-items: flex-start; gap: 32px; }
.model-links img { width: 200px; aspect-ratio: 1; object-fit: cover; border-radius: 16px; }
.links { display: grid; justify-items: start; gap: 12px; }
a { font-size: .875rem; text-decoration: none; }
a:hover:not(.btn) { text-decoration: underline; }
.name { font-size: 1.25rem; font-weight: 600; }
.btn { margin-top: 6px; font-size: 1rem; }
@media (max-width: 1023px) {
  .model-links { display: block; }
  .links { margin-top: 16px; }
}
</style>
