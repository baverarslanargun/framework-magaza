<script setup lang="ts">
import type { Configurator, Version } from '~/types/configurator'
import type { Region } from '~/types/region'

const props = defineProps<{ data: Configurator; version: Version; region: Region }>()
const emit = defineEmits<{ select: [version: Version]; family: [model: string, ready: boolean] }>()
const diy = (item: Version) => item.slug.includes('-diy-')
const sameEdition = computed(() => props.data.versions.filter(item => diy(item) === diy(props.version)))
const other = computed(() => oppositeEdition(props.data.versions, props.version))
const model = computed(() => props.data.model.slug)
const editions = [
  { title: 'DIY Edition', subtitle: 'Build it yourself and bring your OS, including Linux.', colors: ['Black', 'Gray', 'Lavender', 'Bubblegum', 'Sage'] },
  { title: 'Pre-built', subtitle: 'Ready to use with OS pre-installed.', colors: ['Sage'] },
]
const family = [{ id: 'laptop13pro', name: 'Laptop 13 Pro' }, { id: 'laptop13', name: 'Laptop 13' }]
const unavailable = (id: string) => id === 'laptop13' && !diy(props.version)

function chooseEdition(wantsDIY: boolean) {
  if (other.value && wantsDIY !== diy(props.version)) emit('select', other.value)
}

function processor(item: Version) {
  return item.media?.name || item.product.title.split('(').pop()?.replace(')', '')
}
</script>

<template>
  <div class="stack versions">
    <div v-if="model.startsWith('laptop13')" class="pair" role="group" aria-label="Laptop model">
      <button
        v-for="item in family" :key="item.id" type="button"
        :disabled="unavailable(item.id)" :aria-pressed="item.id === model"
        @click="item.id !== model && emit('family', item.id, !diy(version))"
      >
        <strong>{{ item.name }}</strong>
        <span v-if="unavailable(item.id)" class="small extra">Out of stock</span>
      </button>
    </div>
    <div v-if="model.startsWith('laptop')" class="pair" :class="{ side: model.startsWith('laptop13') }" role="group" aria-label="DIY or Pre-built Selection">
      <button
        v-for="(item, index) in editions" :key="item.title" type="button"
        :aria-pressed="diy(version) === (index === 0)" :disabled="index === 1 && model === 'laptop13'"
        @click="chooseEdition(index === 0)"
      >
        <strong>{{ item.title }}</strong>
        <span class="small">{{ item.subtitle }}</span>
        <template v-if="model === 'laptop12'">
          <span class="small extra">{{ index ? 'Available in Sage.' : 'Available in multiple colors.' }}</span>
          <span class="samples"><CaseSwatch v-for="color in item.colors" :key="color" :color="color" /></span>
        </template>
        <span v-else-if="index === 1 && model === 'laptop13'" class="small extra">Out of stock</span>
      </button>
    </div>
    <div class="systems" :class="{ pro: model === 'laptop13pro' }" role="group" aria-label="Processor Generation Selection">
      <button
        v-for="item in sameEdition" :key="item.slug" type="button" :disabled="item.media?.locked"
        :aria-pressed="item.slug === version.slug" @click="emit('select', item)"
      >
        <span v-if="item.media?.badge" class="badge" :class="{ preorder: item.media.badge === 'Pre-order' }">{{ item.media.badge }}</span>
        <img :src="item.media?.thumbnail || item.gallery[0]" alt="" width="80" height="98">
        <strong>{{ processor(item) }}</strong>
        <span class="from">Starting at</span>
        <PriceText class="price" :amount="item.product.price" :region="region" cents />
        <span v-if="item.media?.previous" class="previous">was: <s><PriceText :amount="item.media.previous" :region="region" /></s></span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.pair, .systems { display: grid; grid-template-columns: minmax(0, 1fr); align-items: stretch; }
button {
  background: white; border-radius: 8px; border: 1px solid #bdbdbd;
  padding: 16px; display: flex; flex-direction: column; min-width: 0;
  color: #1f1f1f; line-height: 1.5;
}
.pair button:first-child { border-radius: 8px 8px 0 0; }
.pair button:last-child { border-radius: 0 0 8px 8px; }
button:disabled { background: #e5e5e5; color: #5a5554; opacity: 1; }
button:disabled img { opacity: .9; }
button:hover:enabled { border-color: #1f1f1f; }
button[aria-pressed=true] { border: 3px solid #1169e6; }
button[aria-pressed=true]:enabled { background: var(--paper); }
button:focus-visible { z-index: 1; outline-color: #202020; }
.small { line-height: 20px; }
.extra { margin-top: 16px; }
.samples { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.systems { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.systems button { position: relative; align-items: center; padding: 40px 10px 10px; text-align: center; min-height: 253px; }
.systems img { width: 80px; height: 98px; object-fit: cover; }
.systems strong { margin: 8px 0 4px; }
.badge { position: absolute; top: 10px; padding: 4px 8px; border-radius: 4px; color: #365755; background: #ecf5f5; font-weight: 500; font-size: .75rem; line-height: 16px; }
.badge.preorder { background: #466c6b; color: white; }
.from, .previous { font-size: .75rem; line-height: 16px; color: #5d5857; }
.price { margin-top: 6px; font-size: .875rem; line-height: 20px; font-weight: 500; }
.previous { margin-top: 2px; }
s { text-decoration-color: #ad3124; }
@media (width < 1024px) {
  .pair.side { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pair.side button:first-child { border-radius: 8px 0 0 8px; }
  .pair.side button:last-child { border-radius: 0 8px 8px 0; }
}
@media (max-width: 520px) { .systems.pro button { min-height: 277px; } }
@media (min-width: 768px) {
  .systems button { padding-inline: 14px; }
}
@media (min-width: 1024px) {
  .pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pair button:first-child { border-radius: 8px 0 0 8px; }
  .pair button:last-child { border-radius: 0 8px 8px 0; }
}
</style>
