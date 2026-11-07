<script setup lang="ts">
import type { Configurator } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ data: Configurator; modelValue: string[]; region: Region }>()
const emit = defineEmits<{ 'update:modelValue': [items: string[]] }>()
const count = (slug: string) => props.modelValue.filter(value => value === slug).length
const free = computed(() => props.data.slots - props.data.cards.reduce((sum, item) => sum + count(item.slug), 0))

function setQuantity(slug: string, value: number) {
  const others = props.modelValue.filter(id => id !== slug)
  emit('update:modelValue', [...others, ...Array<string>(value).fill(slug)])
}
</script>

<template>
  <section class="stack">
    <h2>Expansion Cards</h2>
    <p aria-live="polite">Choose your ports. {{ free }} of {{ data.slots }} slots left.</p>
    <div v-for="card in data.cards" :key="card.sku" class="extra">
      <img :src="card.thumbnail || card.images[0]" alt="" loading="lazy">
      <div>
        {{ card.title }}<br>
        +<PriceText :amount="card.price" :region="region" />
      </div>
      <label>
        <span class="sr-only">{{ card.title }} quantity</span>
        <select :value="count(card.slug)" @change="setQuantity(card.slug, Number(($event.target as HTMLSelectElement).value))">
          <option v-for="n in Math.min(card.stock, free + count(card.slug)) + 1" :key="n" :value="n - 1">{{ n - 1 }}</option>
        </select>
      </label>
    </div>
    <h2>Add-ons</h2>
    <div v-for="product in data.accessories" :key="product.sku" class="extra">
      <img :src="product.thumbnail || product.images[0]" alt="" loading="lazy">
      <CheckBox :label="product.title" :model-value="!!count(product.slug)" @update:model-value="setQuantity(product.slug, Number($event))" />
      <strong>+<PriceText :amount="product.price" :region="region" /></strong>
    </div>
  </section>
</template>

<style scoped>
h2 { margin-top: 40px; }
.extra { display: grid; grid-template-columns: 64px 1fr auto; align-items: center; padding-bottom: 12px; border-bottom: 1px solid #ddd; gap: 16px; }
img { width: 64px; height: 76px; object-fit: cover; border-radius: 4px; }
select { min-width: 60px; padding: 8px; background: white; border: 1px solid #999; border-radius: 6px; }
@media (max-width: 480px) { .extra { gap: 8px; font-size: .875rem; } }
</style>
