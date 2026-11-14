<script setup lang="ts">
import type { Configurator, Version } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ data: Configurator; version: Version; region: Region }>()
const emit = defineEmits<{ select: [version: Version] }>()
const diy = (item: Version) => item.slug.includes('-diy-')
const sameEdition = computed(() => props.data.versions.filter(item => diy(item) === diy(props.version)))
const other = computed(() => props.data.versions.filter(item => diy(item) !== diy(props.version)))
const editions = [
  { title: 'DIY Edition', subtitle: 'Build it yourself and bring your OS, including Linux.' },
  { title: 'Pre-built', subtitle: 'Ready to use with OS pre-installed.' },
]

function selectEdition(wantsDIY: boolean) {
  if (wantsDIY === diy(props.version)) return
  const matching = other.value.find(item => item.product.stock > 0) ?? other.value[0]
  if (matching) emit('select', matching)
}

function processor(item: Version) {
  return item.product.title.split('(').pop()?.replace(')', '')
}
</script>

<template>
  <div class="stack">
    <div v-if="data.model.slug.startsWith('laptop13')" class="pair family">
      <NuxtLink v-for="model in ['laptop13pro', 'laptop13']" :key="model" :to="'/configure/' + model" :class="{ active: model === data.model.slug }">
        {{ model === 'laptop13pro' ? 'Laptop 13 Pro' : 'Laptop 13' }}
      </NuxtLink>
    </div>
    <div v-if="other.length" class="pair" role="group" aria-label="Edition">
      <button
        v-for="(item, index) in editions" :key="item.title"
        :aria-pressed="diy(version) === (index === 0)" @click="selectEdition(index === 0)"
      >
        <strong>{{ item.title }}</strong>
        <span class="small">{{ item.subtitle }}</span>
      </button>
    </div>
    <div class="pair systems" role="group" aria-label="Processor series">
      <button v-for="item in sameEdition" :key="item.slug" :aria-pressed="item.slug === version.slug" @click="$emit('select', item)">
        <StockBadge :status="item.product.status" />
        <img :src="item.gallery[0]" alt="" width="80" height="100">
        <strong>{{ processor(item) }}</strong>
        <span>Starting at</span>
        <PriceText :amount="item.product.price" :region="region" cents />
      </button>
    </div>
  </div>
</template>

<style scoped>
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.pair > * { background: white; border-radius: 8px; border: 1px solid #bbb; padding: 17px; display: flex; flex-direction: column; justify-content: flex-start; text-decoration: none; }
.family a { font-weight: 600; }
.pair:not(.systems) > :first-child { border-radius: 8px 0 0 8px; }
.pair:not(.systems) > :last-child { border-radius: 0 8px 8px 0; }
.pair > :is([aria-pressed=true], .active) { box-shadow: inset 0 0 0 2px var(--blue); border-color: var(--blue); background: var(--paper); }
.pair > :hover { border-color: var(--blue); }
.systems { gap: 8px; }
.systems button { min-height: 252px; padding: 10px 8px 18px; text-align: center; align-items: center; gap: 8px; }
.systems img { height: 100px; object-fit: cover; }
.systems :deep(.preorder) { background: #426866; color: white; }
.systems strong + span { font-size: .75rem; }
@media (max-width: 767px) {
  .systems {
    grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: min(252px, 86%);
    overflow-x: auto; overscroll-behavior-inline: contain; scroll-snap-type: x mandatory;
    padding-block: 2px 8px;
  }
  .systems button { scroll-snap-align: start; }
  .family { grid-template-columns: auto; gap: 0; }
  .pair.family > :first-child { border-radius: 8px 8px 0 0; }
  .pair.family > :last-child { border-radius: 0 0 8px 8px; }
}
</style>
