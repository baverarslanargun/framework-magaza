<script setup lang="ts">
import type { PortOption } from '~/types/model'

const props = defineProps<{ options: PortOption[] }>()
const { region } = useRegion()
const index = ref(0)
const product = computed(() => props.options[index.value]?.product)
</script>

<template>
  <div v-if="product" class="stack">
    <PortPicker :options="options" :selected="index" @select="index = $event" />
    <div class="choice" aria-live="polite">
      <img :key="product.sku" :src="product.thumbnail || product.images[0]" width="100" height="100" alt="" loading="lazy">
      <div>
        <h3>{{ product.title }}</h3>
        <PriceText :amount="product.price" :region="region" /><br>
        <NuxtLink class="link" :to="'/products/' + product.slug">View Expansion Card</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.choice { display: flex; gap: 16px; align-items: center; min-height: 116px; }
.choice img { width: min(96px, 28%); height: auto; aspect-ratio: 1; object-fit: contain; background: white; border-radius: 8px; }
.choice h3 { font-size: 1rem; }
</style>
