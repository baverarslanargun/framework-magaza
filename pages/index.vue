<script setup lang="ts">
import type { Banner } from '~/types/catalog'

usePageMeta(
  'Modular laptops and desktop computers',
  'Build, upgrade and repair your Framework computer. Explore laptops, desktops, keyboards and spare parts.',
  '/home/keyboard.avif',
)
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData('banners', () => api<Banner[]>('/banners'))
</script>

<template>
  <main>
    <HomeHero />
    <div class="wrap models">
      <DataStatus
        :pending="status === 'pending'"
        :error="!!error"
        :empty="!data?.length"
        empty-text="No models are on display right now."
        @retry="refresh()"
      >
        <ModelShowcase v-for="banner in data" :key="banner.model" :banner="banner" />
      </DataStatus>
    </div>
    <HomeCommunity />
  </main>
</template>

<style scoped>
.models { display: grid; gap: 16px; margin-bottom: 64px; }
@media (min-width: 1024px) {
  .models { gap: 24px; margin-bottom: 80px; }
}
</style>
