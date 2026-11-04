<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import type { ProductDetail } from '~/types/api'

const ui = useUiStore()
const api = useCatalogApi()
const { data, error, status, refresh } = useLazyAsyncData(
  'preview:' + ui.previewSlug, () => api<ProductDetail>('/products/' + ui.previewSlug),
)
</script>

<template>
  <PanelShell title="Quick view" wide @close="ui.close">
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!data" @retry="refresh()">
      <ProductDetails v-if="data" :detail="data" compact />
    </DataStatus>
  </PanelShell>
</template>
