<script setup lang="ts">
import type { Configurator, Version } from '~/types/configurator'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'

const props = defineProps<{ data: Configurator }>()
const route = useRoute()
const cart = useCartStore()
const ui = useUiStore()
const { region } = useRegion()
const toast = useToast()
const initial = startingVersion(props.data, String(route.query.product || ''))
const build = ref(defaultBuild(initial))
const version = computed(() => startingVersion(props.data, build.value.slug))
const product = computed(() => version.value.product)
const result = computed(() => priceBuild(props.data, build.value))
const total = computed(() => result.value?.total ?? product.value.price)
const available = computed(() => cart.remaining(product.value.sku, product.value.stock))
const showInfo = ref(false)
const custom = ['Bezel', 'Keyboard', 'Touchpad', 'Side Panel', 'Color']
const sections = computed(() => [
  { title: 'Configuration', groups: version.value.groups.filter(group => !custom.includes(group.name)) },
  { title: 'Customization', groups: version.value.groups.filter(group => custom.includes(group.name)) },
].filter(section => section.groups.length))

function select(version: Version) {
  build.value = defaultBuild(version)
}

function add() {
  if (result.value && cart.add(product.value, 1, result.value)) {
    ui.open('cart')
  } else {
    toast('This configuration is unavailable. Check your options and bag.')
  }
}
</script>

<template>
  <div>
    <BuildBar
      :product="product" :model="data.model.slug" :total="total" :disabled="!result || !available"
      @add="add" @show-info="showInfo = true"
    />
    <main id="content" tabindex="-1">
      <ConfigurationGallery :images="version.gallery" :title="data.model.name" />
      <div class="options">
        <h1>{{ data.model.name }}</h1>
        <p>{{ product.title }}</p>
        <EditionSelector :data="data" :version="version" :region="region" @select="select" />
        <div class="row links">
          <NuxtLink class="link" :to="'/' + data.model.slug">View product details <AppIcon name="open_in_new" :size="18" /></NuxtLink>
          <button class="link" @click="showInfo = true">Ordering more than 1 computer? <AppIcon name="info" :size="18" /></button>
        </div>
        <section v-for="section in sections" :key="section.title">
          <h2>{{ section.title }}</h2>
          <HardwarePicker
            v-for="group in section.groups" :key="version.slug + group.name"
            v-model="build.choices[group.name]" :group="group" :region="region"
          />
        </section>
        <BuildExtras v-model="build.extras" :data="data" :region="region" />
        <section class="stack">
          <h2>Your configuration</h2>
          <ul><li v-for="line in result?.labels" :key="line">{{ line }}</li></ul>
          <strong>Est. Price <PriceText :amount="total" :region="region" cents /></strong>
          <AppButton variant="outline" @click="select(version)">Reset choices</AppButton>
        </section>
      </div>
    </main>
    <PanelShell v-if="showInfo" title="Ordering a computer" @close="showInfo = false">
      <div class="stack">
        <p>The estimate includes your selected components and VAT. Shipping is calculated during checkout.</p>
        <p v-if="product.status === 'preorder'">A pre-order usually reserves a place in a production batch. The deposit is part of the total price.</p>
        <p>Add one configuration at a time. Review quantities in your bag. For larger orders, visit <NuxtLink to="/framework-for-business">Framework for Business</NuxtLink>.</p>
        <p class="small muted">Demo store. No payment or deposit will be taken.</p>
      </div>
    </PanelShell>
  </div>
</template>

<style scoped>
.options { width: min(100% - 40px, 512px); padding: 56px 0 80px; margin-inline: auto; }
.options > p { margin: 4px 0 24px; }
.links { justify-content: space-between; margin-block: 24px; }
h1 { font-size: 1.5rem; }
section:not(:first-child) { margin-top: 56px; }
h2 { margin-bottom: 24px; font-size: 1.625rem; }
ul { padding-left: 20px; }
@media (min-width: 1024px) {
  main { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .options { padding-block: 60px 100px; width: min(100% - 80px, 512px); }
  h1 { font-size: 2.25rem; }
  h2 { font-size: 1.875rem; }
}
</style>
