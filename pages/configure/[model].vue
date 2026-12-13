<script setup lang="ts">
import type { Configurator } from '~/types/configurator'

definePageMeta({
  layout: 'configuration',
  middleware(to) {
    if (to.params.model === 'laptop13' && to.query.product === 'laptop13-intel-ultra-1') {
      return navigateTo('/laptop13', { replace: true })
    }
  },
})
const route = useRoute()
const model = String(route.params.model)
const api = useCatalogApi()
const { data, status, error, refresh } = await useAsyncData(
  'config:' + model, () => api<Configurator>('/configurations/' + encodeURIComponent(model)),
)
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Configuration not found', fatal: true })
}
usePageMeta(
  () => 'Configure ' + (data.value?.model.name ?? 'your computer'),
  'Choose your system, ports and accessories. Check the estimated price before you order.',
  () => data.value?.model.image || '/favicon.png',
)
</script>

<template>
  <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
    <ComputerBuilder v-if="data" :key="String(route.query.edit || model)" :data="data" />
  </DataStatus>
</template>
