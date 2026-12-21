<script setup lang="ts">
import type { Product } from '~/types/catalog'
import type { Region } from '~/types/region'

defineProps<{ product: Product; href: string; region: Region; saved?: boolean; eager?: boolean }>()
defineEmits<{ open: [href: string]; preview: [slug: string]; favorite: [sku: string] }>()
</script>

<template>
  <article class="card">
    <AppLink :href="href" @open="$emit('open', $event)">
      <div class="photo">
        <picture>
          <source v-if="product.thumbnail" media="(max-width: 500px) and (max-resolution: 1dppx)" :srcset="product.thumbnail">
          <img :src="product.images[0]" width="1056" height="1290" :loading="eager ? 'eager' : 'lazy'" alt="">
        </picture>
        <img v-if="product.images[1]" class="back" :src="product.images[1]" alt="" loading="lazy">
        <StockBadge v-if="product.status !== 'available'" :status="product.status" class="stock" />
      </div>
      <h3>{{ product.title }}</h3>
      <p v-if="product.price">
        <span v-if="product.model">Starting at </span>
        <s v-if="product.previousPrice"><PriceText :amount="product.previousPrice" :region="region" /></s>
        <PriceText :amount="product.price" :region="region" />
      </p>
    </AppLink>
    <FavoriteButton class="favorite" :title="product.title" :saved="!!saved" compact @toggle="$emit('favorite', product.sku)" />
    <button class="quick" :aria-label="'Quick view ' + product.title" @click="$emit('preview', product.slug)">
      <AppIcon name="visibility" :size="18" /><span>Quick view</span>
    </button>
  </article>
</template>

<style scoped>
.card { min-width: 0; position: relative; margin-block: 9px; container-type: inline-size; }
a { display: block; text-decoration: none; }
.photo { position: relative; width: 100%; aspect-ratio: 1056 / 1290; border-radius: 8px; overflow: hidden; background: white; }
.photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.back { opacity: 0; transition: opacity .16s; }
.stock { position: absolute; left: 12px; top: 12px; }
.favorite { position: absolute; top: 8px; right: 8px; }
h3 { font-size: .875rem; line-height: 1.45; margin-top: 16px; margin-bottom: 4px; }
p { font-size: .875rem; }
s { color: var(--error); margin-right: 6px; }
.quick {
  position: absolute; top: 8px; right: 52px;
  min-height: 36px; min-width: 36px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  padding: 8px 12px;
  background: white; color: var(--ink);
  border-radius: 20px; font-size: .8125rem; font-weight: 500;
}
@media (hover: hover) {
  .quick, .favorite[aria-pressed=false] { opacity: 0; }
  .card:hover .quick, .card:focus-within .quick, .card:hover .back,
  .card:hover .favorite, .card:focus-within .favorite { opacity: 1; }
  a:hover h3 { text-decoration: underline; }
}
@container (max-width: 270px) {
  .stock { top: 8px; left: 8px; }
  .quick { right: 8px; padding: 7px; top: calc(122cqw - 48px); }
  .quick span:last-child { display: none; }
}
@container (max-width: 159px) {
  .stock { max-width: calc(100% - 58px); font-size: .6875rem; }
}
@media (pointer: coarse) {
  .quick, .favorite { min-width: 40px; min-height: 40px; }
}
@media (max-width: 767px) {
  h3 { margin-top: 16px; margin-bottom: 0; }
  h3, p { font-size: .75rem; line-height: 16px; }
}
</style>
