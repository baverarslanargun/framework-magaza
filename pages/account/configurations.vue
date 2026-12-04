<script setup lang="ts">
import type { Configurator } from '~/types/configurator'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ middleware: 'auth', layout: 'account' })
usePageMeta('Saved configurations', 'Reopen your saved computers and check current prices.')
const auth = useAuthStore()
const api = useCatalogApi()
const toast = useToast()
const { region } = useRegion()
const removing = ref('')
const { data, status, error, refresh } = await useAsyncData('builds:' + auth.user?.uid, async () => {
  const models = new Set(auth.builds.map(build => build.model))
  return Promise.all(Array.from(models, model => api<Configurator>('/configurations/' + encodeURIComponent(model))))
}, { server: false })

const saved = computed(() => auth.builds.map(build => {
  const catalog = data.value?.find(item => item.model.slug === build.model)
  const version = catalog?.versions.find(item => item.slug === build.slug)
  return { build, product: version?.product, price: catalog && priceBuild(catalog, build)?.total }
}))

async function remove(id: string) {
  if (removing.value) return
  removing.value = id
  try {
    await auth.removeBuild(id)
    toast('Configuration removed.')
  } catch {
    toast('We couldn’t remove the configuration. Check your connection and try again.')
  } finally {
    removing.value = ''
  }
}
</script>

<template>
  <section class="stack">
    <h1>Saved configurations</h1>
    <DataStatus :pending="status === 'pending'" :error="!!error" :empty="!saved.length"
      empty-text="No saved configurations yet. Choose a computer and select Save configuration." @retry="refresh()">
      <template #empty><NuxtLink class="btn" to="/models">Explore computers</NuxtLink></template>
      <article v-for="{ build, product, price } in saved" :key="build.id">
        <img v-if="product" :src="product.images[0]" alt="">
        <div>
          <h2>{{ product?.title || build.slug }}</h2>
          <p>{{ build.choices.System }}</p>
          <p class="small muted">Saved {{ new Date(build.savedAt).toLocaleDateString('en-GB') }}</p>
          <p v-if="!price" role="status">Some options are unavailable. Choose a new configuration.</p>
          <strong v-else><PriceText :amount="price" :region="region" cents /></strong>
          <div class="row">
            <NuxtLink v-if="price" class="btn" :to="{ path: '/configure/' + build.model, query: { product: build.slug, saved: build.id } }">Open configuration</NuxtLink>
            <NuxtLink v-else class="link" to="/models">Explore computers</NuxtLink>
            <button class="link" :disabled="!!removing" :aria-label="'Remove ' + build.choices.System" @click="remove(build.id)">Remove</button>
          </div>
        </div>
      </article>
    </DataStatus>
  </section>
</template>

<style scoped>
article { display: flex; padding: 24px 0; gap: 24px; align-items: start; border-top: 1px solid var(--line); }
article > div { display: grid; gap: 8px; min-width: 0; }
h2 { font-size: 1.25rem; line-height: 28px; }
img { width: min(22%, 150px); aspect-ratio: 1; object-fit: contain; }
.row { gap: 16px; margin-top: 8px; }
@media (max-width: 599px) {
  article { flex-direction: column; gap: 12px; }
  img { width: 96px; }
}
</style>
