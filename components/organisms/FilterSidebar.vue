<script setup lang="ts">
import type { ProductQuery } from '~/types/api'
import { useCatalogStore } from '~/stores/catalog'

const props = defineProps<{ filters: ProductQuery; counts: Record<string, number> }>()
const emit = defineEmits<{ apply: [value: ProductQuery] }>()
const catalog = useCatalogStore()
const sortGroup = useId()
const categories = computed(() => [{ name: 'View all', slug: '' }, ...catalog.categories])
const sortOptions = [
  ['', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['newest', 'Newest'],
]
const models = [
  ['laptop13', 'Laptop 13'], ['laptop12', 'Laptop 12'], ['laptop16', 'Laptop 16'],
  ['desktop', 'Desktop'], ['laptop13pro', 'Laptop 13 Pro'], ['keyboard', 'Wireless Touchpad Keyboard'],
]
const availability = [
  ['available', 'In stock'], ['preorder', 'Pre-order'], ['coming-soon', 'Coming soon'], ['sold-out', 'Out of stock'],
]

function change(key: keyof ProductQuery, value: string) {
  emit('apply', { ...props.filters, page: 1, [key]: value })
}

function toggle(key: 'brand' | 'compatibility' | 'status', value: string) {
  change(key, toggleValue(props.filters[key], value))
}
</script>

<template>
  <div class="filters">
    <section class="categories">
      <h2>Categories</h2>
      <button
        v-for="category in categories"
        :key="category.slug"
        :aria-pressed="(filters.category || '') === category.slug"
        @click="change('category', category.slug)"
      >
        {{ category.name }} <span>({{ counts[category.slug || 'all'] || 0 }})</span>
      </button>
    </section>
    <FilterGroup title="Sort by" expanded>
      <RadioChoice
        v-for="[key, label] in sortOptions"
        :key="key"
        :name="sortGroup"
        :label="label"
        :value="key"
        :model-value="filters.sort || ''"
        @update:model-value="change('sort', $event)"
      />
    </FilterGroup>
    <FilterGroup title="Outlet" :expanded="!!filters.campaign">
      <CheckBox
        label="Outlet products"
        :model-value="filters.campaign === 'outlet'"
        @update:model-value="change('campaign', $event ? 'outlet' : '')"
      />
      <CheckBox
        label="On sale"
        :model-value="filters.campaign === 'sale'"
        @update:model-value="change('campaign', $event ? 'sale' : '')"
      />
    </FilterGroup>
    <FilterGroup title="Compatible with" :expanded="!!filters.compatibility">
      <CheckBox
        v-for="[slug, label] in models"
        :key="slug"
        :label="label"
        :model-value="!!filters.compatibility?.split(',').includes(slug)"
        @update:model-value="toggle('compatibility', slug)"
      />
    </FilterGroup>
    <FilterGroup title="Brands" :expanded="!!filters.brand">
      <CheckBox
        v-for="brand in catalog.brands"
        :key="brand.slug"
        :label="brand.name"
        :model-value="!!filters.brand?.split(',').includes(brand.slug)"
        @update:model-value="toggle('brand', brand.slug)"
      />
    </FilterGroup>
    <FilterGroup title="Availability" :expanded="!!filters.status">
      <CheckBox
        v-for="[slug, label] in availability"
        :key="slug"
        :label="label"
        :model-value="!!filters.status?.split(',').includes(slug)"
        @update:model-value="toggle('status', slug)"
      />
    </FilterGroup>
  </div>
</template>

<style scoped>
.filters { font-size: .875rem; }
.categories { border-block: 1px solid var(--line); padding-block: 32px; }
h2 { font-size: .875rem; font-weight: 500; line-height: 20px; margin-bottom: 8px; }
button { position: relative; display: flex; align-items: center; justify-content: space-between; width: 100%; padding-left: 12px; min-height: 36px; }
button[aria-pressed="true"]::before { content: ''; position: absolute; width: 6px; height: 20px; background: #e46432; left: 0; }
button:hover { text-decoration: underline; }
button span { font-size: .75rem; color: var(--quiet); }
@media (max-width: 1023px) {
  .categories { border-top: 0; padding-block: 8px 20px; }
  button { min-height: 44px; }
}
</style>
