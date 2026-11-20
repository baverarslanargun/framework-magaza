<script setup lang="ts">
import ModelGuides from '~/components/organisms/ModelGuides.vue'
import ModelLinux from '~/components/organisms/ModelLinux.vue'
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
const selected = computed(() => {
  const slug = route.query.slug
  return typeof slug === 'string' && data.value?.model.editions.includes(slug) ? slug : undefined
})
const configurationLink = computed(() => '/configure/' + slug + (selected.value ? '?product=' + selected.value : ''))

function showTab() {
  const section = hero.value
  if (!section) return
  const bar = document.querySelector('header')?.offsetHeight ?? 0
  window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().bottom - bar })
}

function switchTab(next: string) {
  if (next === tab.value) showTab()
  else navigateTo({ path: route.path, query: { tab: next, slug: selected.value } })
}

onMounted(() => {
  if (route.query.tab) requestAnimationFrame(showTab)
})
watch(tab, showTab, { flush: 'post' })
watch(hero, (element, _, cleanup) => {
  pinned.value = false
  if (!element) return
  const observer = new IntersectionObserver(([entry]) => {
    pinned.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
  }, { rootMargin: '-64px 0px 0px' })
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
        <div ref="hero">
          <ModelHero :model="data.model" :configuration-link="configurationLink">
            <KeyboardOffer v-if="slug === 'keyboard'" v-model="quantity" :product="data.versions[0].product" />
          </ModelHero>
        </div>
        <ModelTabs :model="data.model" :active="tab" :selected="selected" @select="switchTab">
          <NuxtLink v-if="slug !== 'keyboard'" :to="configurationLink" class="btn configure" :class="{ pinned }">Configure now</NuxtLink>
          <KeyboardOffer
            v-if="slug === 'keyboard' && (pinned || tab !== 'overview')"
            v-model="quantity" compact :product="data.versions[0].product"
          />
        </ModelTabs>
        <ModelOverview v-if="tab === 'overview'" :detail="data" />
        <ModelSpecs v-else-if="tab === 'specs'" :detail="data" :configuration-link="configurationLink" />
        <ModelGuides v-else-if="tab === 'downloads-and-guides'" :groups="data.resources.guides" :slug="slug" />
        <ModelLinux v-else-if="tab === 'linux'" :systems="data.resources.linux" :model="data.model" />
        <ModelResources
          v-else :key="tab" :model="data.model" :tab="tab"
          :sections="data.explore.find(item => item.tab === tab)?.sections ?? []"
        />
        <ProductReviews
          v-if="slug === 'keyboard' && tab === 'overview'"
          id="reviews" class="wrap section" :product="data.versions[0].product"
        />
      </template>
    </DataStatus>
  </main>
</template>

<style scoped>
.configure { margin-right: 40px; flex-shrink: 0; }
@media (max-width: 1023px) {
  .configure { display: none; }
  .configure.pinned {
    display: inline-flex; position: fixed; bottom: max(16px, env(safe-area-inset-bottom));
    left: 50%; transform: translateX(-50%); margin: 0; white-space: nowrap;
    box-shadow: 0 2px 6px rgb(0 0 0 / 15%);
  }
}
</style>
