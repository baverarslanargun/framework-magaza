<script setup lang="ts">
import type { ModelDetail } from '~/types/model'

const api = useCatalogApi()
const route = useRoute()
const slug = String(route.params.model)
const { data, error, status, refresh } = await useAsyncData(
  'model:' + slug, () => api<ModelDetail>('/models/' + encodeURIComponent(slug)),
)
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Model not found', fatal: true })
}
const tab = computed(() => {
  const name = String(route.query.tab || '')
  return data.value?.model.tabs.includes(name) ? name : 'overview'
})
watch(tab, () => window.scrollTo(0, 0), { flush: 'post' })
usePageMeta(
  () => data.value?.model.name || 'Framework models',
  () => data.value?.model.description || 'Explore Framework computers and accessories.',
  () => data.value?.model.image || '/favicon.png',
)
</script>

<template>
  <main>
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
      <template v-if="data">
        <ModelHero v-if="tab === 'overview'" :model="data.model" :product="data.versions[0].product" />
        <ModelTabs :model="data.model" :active="tab" />
        <ModelOverview v-if="tab === 'overview'" :model="data.model" />
        <ModelSpecs v-else-if="tab === 'specs'" :detail="data" />
        <ModelResources v-else :model="data.model" :tab="tab" />
        <ProductReviews
          v-if="slug === 'keyboard' && tab === 'overview'"
          id="reviews" class="wrap section" :product="data.versions[0].product"
        />
      </template>
    </DataStatus>
  </main>
</template>
