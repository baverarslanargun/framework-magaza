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
        <ModelHero :model="data.model" :product="data.versions[0].product" />
        <ModelOverview :model="data.model" />
      </template>
    </DataStatus>
  </main>
</template>
