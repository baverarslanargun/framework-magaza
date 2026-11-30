<script setup lang="ts">
import type { Configurator, Version } from '~/types/configurator'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const auth = useAuthStore()
const api = useCatalogApi()
const models = computed(() => [...new Set(cart.items.flatMap(row => row.configuration ? [row.configuration.model] : []))])
const versions = shallowRef<Version[]>(models.value.flatMap(name => {
  const { data } = useNuxtData<Configurator>('config:' + name)
  return data.value?.versions ?? []
}))
const loading = ref(new Set<string>())

async function loadModel(name: string) {
  if (loading.value.has(name) || versions.value.some(version => version.product.model === name)) return
  loading.value.add(name)
  try {
    const data = await api<Configurator>('/configurations/' + encodeURIComponent(name))
    versions.value = [...versions.value, ...data.versions]
  } catch {
    // Bağlantı kesilirse sepette saklanan seçenekleri ve son fiyatı göster.
  } finally {
    loading.value.delete(name)
  }
}

watch(models, names => names.forEach(loadModel), { immediate: true })
useSeoMeta({ title: 'Shopping bag', robots: 'noindex' })
</script>

<template>
  <main v-if="!cart.ready" class="store-form"><LoadingBlock label="Loading your bag" /></main>
  <main v-else-if="!cart.count" class="store-form empty">
    <div>
      <h1>Your Bag</h1>
      <p v-if="!auth.signedIn"><NuxtLink to="/login?next=/cart">Sign in</NuxtLink> to restore any saved items, otherwise continue shopping.</p>
      <p v-else>Your bag is empty.</p>
      <NuxtLink class="btn outline" to="/marketplace">Continue Shopping</NuxtLink>
    </div>
  </main>
  <main v-else class="bag">
    <div>
      <h1>Your Bag</h1>
      <LoadingBlock v-if="loading.size" label="Loading product details" />
      <BagItems v-else :versions="versions" />
    </div>
    <BagSummary :versions="versions" />
  </main>
</template>

<style scoped>
h1 { font-size: 1.25rem; line-height: 28px; padding-bottom: 16px; }
.empty h1 { border-bottom: 1px solid; }
.empty p { margin-block: 24px; }
.bag { display: grid; gap: 16px; margin-inline: auto; padding: 64px 24px; min-height: 65vh; }
.bag > div { min-width: 0; }
@media (min-width: 640px) { .bag { max-width: 640px; } }
@media (min-width: 768px) { .bag { max-width: 768px; } }
@media (min-width: 1024px) {
  h1 { font-size: 1.5rem; line-height: 32px; }
  .bag { max-width: 1024px; padding-block: 96px; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0; }
  .bag > div { grid-column: 2 / 7; }
  .bag > :deep(aside) { grid-column: 8 / 12; }
}
@media (min-width: 1280px) { .bag { max-width: 1280px; } }
@media (min-width: 1440px) { .bag { max-width: 1440px; padding-inline: 40px; } }
</style>
