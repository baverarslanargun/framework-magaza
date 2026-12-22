<script setup lang="ts">
import type { ProductDetail } from '~/types/api'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps<{ detail: ProductDetail; compact?: boolean }>()
const cart = useCartStore()
const ui = useUiStore()
const favorites = useFavoritesStore()
const { region } = useRegion()
const router = useRouter()
const chosen = ref(props.detail.product.slug)
const product = computed(() => props.detail.variants.find(item => item.slug === chosen.value) || props.detail.product)
const title = computed(() => props.detail.title ?? product.value.title.split(' - ')[0])
const taxOpen = ref(false)
const quantity = ref(1)
const available = computed(() => cart.remaining(product.value.sku, product.value.stock))
const choices = computed(() => props.detail.variants.map(item => ({
  value: item.slug,
  label: (props.detail.options?.[item.sku] || item.title.replace(title.value + ' - ', '')) + (item.price ? ' ' + formatPrice(item.price, region.value, true) : ''),
})))

function choose(slug: string) {
  quantity.value = 1
  chosen.value = slug
  if (!props.compact) router.replace({ path: '/products/' + product.value.group, query: { v: product.value.sku } })
}

function add() {
  if (cart.add(product.value, quantity.value)) ui.open('cart')
}
</script>

<template>
  <div class="detail" :class="{ compact }">
    <ProductGallery :key="product.sku" :images="product.images" :title="product.title" :compact="compact" />
    <div class="info">
      <component :is="compact ? 'h3' : 'h1'">{{ title }}</component>
      <p class="description">{{ detail.description }}</p>
      <ChoiceSelect
        v-if="choices.length > 1"
        label="Select Configuration"
        :model-value="product.slug"
        :options="choices"
        @update:model-value="choose"
      />
      <div class="buy stack">
        <div class="cost">
          <QuantitySelector
            v-if="!product.model && available"
            v-model="quantity"
            :max="available"
            label="Quantity"
          />
          <StockBadge v-else :status="product.status" />
          <div>
            <button class="tax" aria-label="Tax information" @click="taxOpen = true"><AppIcon name="info" :size="18" /></button>
            <span class="small">{{ product.model ? 'Starting at' : 'Est. total' }}</span>
            <ProductPrice
              :price="product.price * quantity"
              :original="product.previousPrice && product.previousPrice * quantity"
              :region="region"
            />
          </div>
        </div>
        <NuxtLink v-if="detail.factoryKit" class="btn" :to="productPath(product)">View kit options</NuxtLink>
        <NuxtLink v-else-if="product.model" class="btn" :to="{ path: '/configure/' + product.model, query: { product: product.slug } }">
          {{ product.stock ? 'Configure now' : 'See configurations' }}
        </NuxtLink>
        <AppButton v-else :disabled="!available || quantity > available" @click="add">
          {{ available ? (product.status === 'preorder' ? 'Add pre-order to bag' : 'Add to bag') : product.stock ? 'All available units in bag' : 'Unavailable' }}
        </AppButton>
        <FavoriteButton :title="product.title" :saved="favorites.skus.includes(product.sku)" @toggle="favorites.toggle(product.sku)" />
        <div class="delivery">
          <AppIcon name="local_shipping" :size="19" />
          <span>{{ product.stock ? 'Estimated shipping and delivery options appear at checkout.' : 'This option is out of stock. Check the product page for availability.' }}</span>
        </div>
      </div>
      <PanelShell v-if="taxOpen" title="Tax information" @close="taxOpen = false">
        <p>These are sample prices. The order summary includes your selected options and shipping. No payment or tax is collected.</p>
      </PanelShell>
      <NuxtLink v-if="compact && !detail.factoryKit" :to="productPath(product)" class="link">View product details</NuxtLink>
      <div v-else-if="!compact" class="links">
        <NuxtLink to="/returns"><AppIcon name="inventory_2" />30-day return guarantee</NuxtLink>
        <NuxtLink :to="'/brands/' + detail.brand.slug"><AppIcon name="storefront" />Shop {{ detail.brand.name }}</NuxtLink>
        <NuxtLink to="/guides"><AppIcon name="build" />Setup and repair guides</NuxtLink>
        <div v-if="product.compatibility.length">
          <strong>Compatible with</strong>
          <div class="row">
            <NuxtLink v-for="slug in product.compatibility" :key="slug" :to="'/' + slug">{{ slug.replace('laptop', 'Laptop ').replace('pro', ' Pro') }}</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail { display: grid; grid-template-columns: minmax(0, 59%) minmax(0, 1fr); align-items: start; gap: clamp(24px, 4vw, 52px); }
.info { min-width: 0; }
h1 { font-size: 2.25rem; line-height: 40px; }
.tax { float: right; width: 26px; height: 40px; text-align: center; margin-left: 4px; }
.info :deep(select) { background: white; border-radius: 8px; min-height: 37px; }
@media (min-width: 1024px) {
  .detail:not(.compact) .cost :deep([role=group] button) { width: 48px; height: 48px; }
  .detail:not(.compact) .cost :deep(output) { min-width: 48px; }
}
.description { margin: 12px 0 24px; font-size: 1.125rem; line-height: 1.75; }
.buy { background: white; padding: 24px; border-radius: 8px; margin-block: 40px 32px; }
.cost { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.delivery { display: flex; align-items: center; gap: 12px; font-size: .8125rem; }
.links { display: grid; gap: 16px; font-size: .875rem; }
.links a { display: inline-flex; gap: 12px; align-items: center; }
.links .row { margin-top: 8px; }
.compact { grid-template-columns: minmax(0, 42%) 1fr; gap: 24px; }
.compact .description { font-size: .875rem; margin-bottom: 12px; }
.compact .buy { margin: 16px 0; background: var(--wash); padding: 16px; }
@media (max-width: 767px) {
  .detail { grid-template-columns: minmax(0, 1fr); }
  h1 { font-size: 1.5rem; line-height: 32px; }
  .description { font-size: 1rem; }
  .buy { margin-block: 40px 24px; padding: 24px; }
}
</style>
