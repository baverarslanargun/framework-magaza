<script setup lang="ts">
import type { ListingView, ProductQuery } from '~/types/api'
import { useUiStore } from '~/stores/ui'
import { useCatalogStore } from '~/stores/catalog'

const props = defineProps<{ view: ListingView }>()
defineEmits<{ retry: [] }>()
const router = useRouter()
const ui = useUiStore()
const catalog = useCatalogStore()
const draft = ref<ProductQuery>({})
const searchOpen = ref(false)
const mobileBar = ref<HTMLElement>()
const tags = [
  ['best-sellers', 'Best Sellers'], ['bundles', 'Bundles'], ['new', "What's New"],
  ['amd', 'AMD'], ['intel', 'Intel®'], ['preorder', 'Pre-order now'],
]
const filtered = computed(() => Object.entries(props.view.filters).some(([key, value]) => key !== 'page' && value))
const groups = computed(() => {
  const { filters, result, kind, title } = props.view
  if (!result) return []
  if (kind !== 'marketplace' || filters.sort || filters.tag) {
    return [{ name: title, count: result.total, items: result.items }]
  }
  return catalog.categories.map(category => ({
    name: category.name,
    count: result.counts[category.slug],
    items: result.items.filter(item => item.categories[0] === category.slug),
  })).filter(group => group.items.length)
})

function apply(filters: ProductQuery) {
  ui.close()
  router.push(listingLocation(filters, props.view.kind))
}

function showFilters() {
  draft.value = { ...props.view.filters }
  ui.open('filters')
}

async function openSearch() {
  searchOpen.value = true
  await nextTick()
  mobileBar.value?.querySelector('input')?.focus()
}

async function cancelSearch() {
  searchOpen.value = false
  await nextTick()
  mobileBar.value?.querySelector<HTMLButtonElement>('.search-toggle')?.focus()
}

function search(q: string) {
  searchOpen.value = false
  apply({ ...props.view.filters, page: 1, q })
}
</script>

<template>
  <main class="market">
    <div class="wrap layout">
      <h1 class="sr-only">{{ view.title }}</h1>
      <aside class="desktop">
        <ProductSearch :initial="view.filters.q" @search="search" />
        <a class="skip-link" href="#product-list">Skip to product list</a>
        <div class="summary">
          <span>{{ view.result?.total || 0 }} results</span>
          <button v-if="filtered" class="link" @click="apply({})">Clear filters</button>
        </div>
        <FilterSidebar :filters="view.filters" :counts="view.result?.counts || {}" @apply="apply" />
      </aside>

      <div ref="mobileBar" class="mobile">
        <template v-if="searchOpen">
          <ProductSearch :initial="view.filters.q" @search="search" @cancel="cancelSearch" />
          <button class="link" @click="cancelSearch">Cancel</button>
        </template>
        <template v-else>
          <button class="filter-toggle" @click="showFilters">Filter <AppIcon name="filter_list" :size="18" /></button>
          <button v-if="filtered" class="link" @click="apply({})">Clear filters</button>
          <IconButton class="search-toggle" icon="search" label="Open search" :size="20" @click="openSearch" />
        </template>
      </div>

      <div id="product-list" class="results" tabindex="-1">
        <div class="tags">
          <TagButton
            v-for="[key, label] in tags"
            :key="key"
            :label="label"
            :selected="view.filters.tag === key"
            @select="apply({ ...view.filters, tag: view.filters.tag === key ? '' : key, page: 1 })"
          />
        </div>
        <p v-if="view.kind === 'campaign'" class="campaign">{{ view.description }}</p>
        <DataStatus :pending="view.pending" :error="view.failed" :empty="!view.result?.items.length" @retry="$emit('retry')">
          <template #empty>
            <AppButton variant="outline" @click="apply({})">Clear filters</AppButton>
          </template>
          <section v-for="group in groups" :key="group.name">
            <h2>{{ group.name }} <sup>/ {{ group.count }} {{ group.count === 1 ? 'item' : 'items' }}</sup></h2>
            <ProductGrid :items="group.items" />
          </section>
          <PageNumbers
            v-if="view.result"
            :page="view.result.page"
            :pages="view.result.pages"
            @select="apply({ ...view.filters, page: $event })"
          />
        </DataStatus>
      </div>
    </div>
    <PanelShell v-if="ui.panel === 'filters'" title="Filter" side="left" @close="ui.close">
      <FilterSidebar :filters="draft" :counts="view.result?.counts || {}" @apply="draft = $event" />
      <template #footer>
        <div class="filter-actions">
          <button class="link" @click="draft = {}">Clear filters</button>
          <AppButton @click="apply(draft)">Apply</AppButton>
        </div>
      </template>
    </PanelShell>
  </main>
</template>

<style scoped>
.market { background: var(--wash); min-height: 90vh; padding: 64px 0 80px; }
.layout { display: grid; grid-template-columns: minmax(210px, 20.84%) minmax(0, 1fr); gap: 4.7%; }
.desktop { align-self: start; position: sticky; top: calc(var(--nav-height) + 32px); max-height: calc(100dvh - var(--nav-height) - 48px); overflow: auto; scrollbar-width: thin; }
.results { min-width: 0; }
.summary, .filter-actions { display: flex; align-items: center; justify-content: space-between; }
.summary { font-size: .75rem; color: var(--quiet); margin-block: 32px; }
.mobile { display: none; }
.tags { display: flex; gap: 16px; flex-wrap: wrap; }
.campaign { margin-top: 24px; }
section { margin-top: 40px; }
section + section { padding-top: 40px; border-top: 1px solid var(--ink); }
h2 { line-height: 36px; margin-bottom: 24px; }
sup { font-size: .75rem; font-weight: 500; vertical-align: top; line-height: 20px; }
@media (max-width: 1280px) {
  .layout { gap: 28px; }
  .tags { gap: 8px; }
}
@media (max-width: 1023px) {
  .market { padding-top: 0; }
  .layout { display: block; }
  .desktop { display: none; }
  .mobile {
    position: sticky; top: var(--nav-height); z-index: 10;
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    background: var(--wash); padding: 24px 0; font-size: .875rem;
  }
  .mobile .search { flex: 1; min-width: 0; }
  .filter-toggle, .mobile .search-toggle { border: 1px solid var(--ink); height: 32px; }
  .filter-toggle { display: flex; align-items: center; gap: 8px; border-radius: 20px; padding-inline: 12px; font-weight: 500; }
  .mobile .search-toggle { width: 32px; }
  .tags { margin-top: 4px; }
  section { margin-top: 29px; }
  section + section { padding-top: 28px; }
  h2 { font-size: 1.25rem; line-height: 28px; margin-bottom: 24px; }
  sup { font-size: .625rem; line-height: 18px; }
}
</style>
