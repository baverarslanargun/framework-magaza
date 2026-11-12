<script setup lang="ts">
import type { ModelDetail } from '~/types/model'

const api = useCatalogApi()
const route = useRoute()
const slug = String(route.params.model)
const quantity = ref(1)
const hero = ref<HTMLElement>()
const pinned = ref(false)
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
watch(hero, (element, _, cleanup) => {
  pinned.value = false
  if (!element) return
  const observer = new IntersectionObserver(([entry]) => {
    pinned.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
  }, { rootMargin: '-48px 0px 0px' })
  observer.observe(element)
  cleanup(() => observer.disconnect())
})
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
        <div v-if="tab === 'overview'" ref="hero">
          <ModelHero :model="data.model">
            <KeyboardOffer v-if="slug === 'keyboard'" v-model="quantity" :product="data.versions[0].product" />
          </ModelHero>
        </div>
        <ModelTabs :model="data.model" :active="tab" :pinned="pinned">
          <KeyboardOffer
            v-if="slug === 'keyboard' && (pinned || tab !== 'overview')"
            v-model="quantity" compact :product="data.versions[0].product"
          />
        </ModelTabs>
        <ModelOverview v-if="tab === 'overview'" :detail="data" />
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
