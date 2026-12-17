<script setup lang="ts">
import type { CartItem, Configuration } from '~/types/cart'
import type { Version } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ item: CartItem; config: Configuration; version?: Version; region: Region; review?: string }>()
defineEmits<{ remove: [] }>()
const expanded = ref(true)
const detailsId = useId()
const receipt = computed(() => props.version?.kit ? laptopReceipt(props.version, props.config) : undefined)
const name = computed(() => receipt.value?.title || props.config.choices.System || props.item.title)
</script>

<template>
  <div class="computer">
    <slot name="photo" />
    <div>
      <div v-if="item.preorder" class="status"><span>Pre-order</span></div>
      <div class="price">
        <h2>{{ name }}</h2>
        <strong><PriceText :amount="item.price * item.quantity" :region="region" cents /></strong>
      </div>
      <p v-if="receipt?.features.length" class="features">
        <span v-for="line in receipt.features" :key="line">{{ line }}</span>
      </p>
      <div class="actions">
        <slot name="quantity" />
        <slot v-if="review" name="edit" />
        <button class="remove" :aria-label="'Remove ' + name" @click="$emit('remove')">Remove</button>
      </div>
      <p v-if="review" class="review" role="status">{{ review }}</p>
      <div class="detail-title">
        <button class="details" :aria-expanded="expanded" :aria-controls="detailsId" @click="expanded = !expanded">
          {{ expanded ? 'Hide' : 'Show' }} product details
          <AppIcon :name="expanded ? 'remove' : 'add'" :size="24" />
        </button>
      </div>
      <div v-show="expanded" :id="detailsId" class="breakdown">
        <template v-if="receipt && !review">
          <div v-for="section in receipt.sections" :key="section.title">
            <div class="line">
              <strong>{{ section.title }}</strong>
              <PriceText v-if="section.amount" :amount="section.amount" :region="region" cents />
            </div>
            <div v-for="row in section.rows" :key="row.text" class="line">
              <span>{{ row.text }}</span>
              <span v-if="row.amount === 0">Included</span>
              <PriceText v-else-if="row.amount" :amount="row.amount" :region="region" cents />
            </div>
          </div>
          <div>
            <strong>Warranty</strong>
            <div class="line"><span>2 Year</span><span>Included</span></div>
          </div>
        </template>
        <div v-else>
          <strong>Configuration</strong>
          <p v-for="line in config.labels" :key="line">{{ line }}</p>
        </div>
        <strong class="line">Product Price <PriceText :amount="item.price" :region="region" cents /></strong>
        <slot v-if="!review" name="edit" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.computer { display: grid; grid-template-columns: calc((100% - 72px) / 4) minmax(0, 1fr); gap: 24px; }
.status { height: 50px; }
.status span { font-size: .75rem; display: inline-block; line-height: 16px; background: #eaf5f6; color: #476766; font-weight: 600; padding: 4px 8px; border-radius: 4px; }
.price h2, .features { font-size: .875rem; line-height: 20px; }
.price strong { display: block; margin-top: 8px; }
.features { margin-top: 8px; }
.features span { display: block; }
.actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; margin-top: 8px; }
.remove { text-decoration: underline; text-underline-offset: 6px; position: relative; }
.remove::after { position: absolute; content: ''; inset: -8px; }
.details, .line { display: flex; justify-content: space-between; gap: 12px; }
.review { margin-top: 12px; font-size: .875rem; line-height: 1.5; color: #854812; }
.detail-title { border-top: 1px solid #e6e5e4; padding-top: 16px; margin-top: 24px; }
.details { align-items: center; width: 100%; min-height: 34px; font-weight: 600; }
.breakdown { display: grid; gap: 20px; padding-top: 20px; overflow-wrap: anywhere; }
.breakdown > :last-child { margin-block: -4px 0; }
.line + .line, strong + .line { margin-top: 8px; }
.line > :nth-child(2) { white-space: nowrap; }
@media (width < 1024px) {
  .details { min-height: 44px; margin-block: -5px; }
  .remove { min-height: 44px; margin-block: -10px; }
  .remove::after { inset-block: 0; }
}
@media (max-width: 359px) {
  .computer { grid-template-columns: 52px minmax(0, 1fr); gap: 14px; }
  .line { flex-wrap: wrap; gap: 2px 6px; }
}
@media (min-width: 1024px) {
  .computer { grid-template-columns: calc((100% - 96px) / 5) minmax(0, 1fr); }
  .price { display: flex; justify-content: space-between; gap: 16px; }
  .price strong { margin-top: 0; }
  .actions { margin-top: 24px; }
  .details { font-size: .875rem; line-height: 20px; }
  .breakdown > :last-child { margin: 0; }
  .breakdown { font-size: .875rem; line-height: 20px; }
}
</style>
