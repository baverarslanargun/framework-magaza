<script setup lang="ts">
import type { Configurator, SavedBuild, Version } from '~/types/configurator'
import { useCartStore } from '~/stores/cart'
import { useUiStore } from '~/stores/ui'
import guides from '~/data/partGuides.json'
import { questionGroups } from '~/data/questionGroups'

const props = defineProps<{ data: Configurator }>()
const route = useRoute()
const cart = useCartStore()
const ui = useUiStore()
const { region } = useRegion()
const toast = useToast()
const drafts = new Map<string, SavedBuild>()
const initial = startingVersion(props.data, String(route.query.product || ''))
const build = ref(defaultBuild(initial))
const version = computed(() => startingVersion(props.data, build.value.slug))
const product = computed(() => version.value.product)
const result = computed(() => priceBuild(props.data, build.value))
const total = computed(() => result.value?.total ?? product.value.price)
const editId = computed(() => String(route.query.edit || ''))
const editing = computed(() => cart.items.find(item => item.id === editId.value && item.configuration?.model === props.data.model.slug))
const available = computed(() => cart.remaining(product.value.sku, product.value.stock, editing.value?.id))
const canAdd = computed(() => !editId.value ? available.value > 0 : !!editing.value && available.value >= editing.value.quantity)
const showInfo = ref(false)
const panel = ref<'save' | 'compare' | undefined>(route.query.compare === '1' ? 'compare' : undefined)
const help = ref('')
const questions = computed(() => version.value.questions?.[help.value] ?? props.data.help[help.value] ?? [])
const details = ref<(typeof guides)[number]>()
const moduleGuide = computed(() => guides.find(item => build.value.choices['Input Modules']?.startsWith(item.match)))
const custom = ['Bezel', 'Keyboard', 'Touchpad', 'Side Panel', 'Color', 'Tiles', 'Input Modules']
const groups = computed(() => activeGroups(version.value, build.value.choices.Keyboard))
const sections = computed(() => [
  { title: 'Configuration', groups: groups.value.filter(group => !custom.includes(group.name)) },
  { title: 'Customization', groups: groups.value.filter(group => custom.includes(group.name)) },
].filter(section => section.groups.length))

watch(() => route.query, (query) => {
  const requested = startingVersion(props.data, String(query.product || editing.value?.slug || ''))
  if (requested.slug !== build.value.slug) {
    drafts.set(build.value.slug, build.value)
    build.value = drafts.get(requested.slug) ?? defaultBuild(requested)
  }
  panel.value = query.compare === '1' ? 'compare' : undefined
  help.value = Object.keys(questionGroups).find(name => questionGroups[name].includes(Number(query.faq))) ?? ''
  details.value = guides.find(item => item.ids.includes(Number(query.details)))
}, { immediate: true })

function updateAddress(slug: string, replace = false) {
  const query = { product: slug, edit: route.query.edit }
  return navigateTo({ path: route.path, query }, { replace })
}

watch([panel, help, details], () => {
  const { compare, faq, details: detailId } = route.query
  if (!panel.value && !help.value && !details.value && (compare || faq || detailId)) {
    updateAddress(build.value.slug, true)
  }
})

function showCard(slug: string) {
  const card = props.data.cards.find(item => item.slug === slug)
  if (!card) return
  details.value = guides.find(item => item.match === slug) ?? {
    name: card.title, image: card.images[0], ids: [], match: slug,
    description: 'This card fits one expansion slot on your ' + props.data.model.name + '. Select a quantity to add it to your system.',
  }
}

function chooseSystem(name: string) {
  build.value.choices.System = name
  panel.value = undefined
}

function select(next: Version) {
  if (next.slug !== build.value.slug) updateAddress(next.slug)
  else panel.value = undefined
}

function restore(saved: SavedBuild) {
  drafts.set(build.value.slug, build.value)
  const defaults = defaultBuild(startingVersion(props.data, saved.slug))
  build.value = { slug: saved.slug, choices: { ...defaults.choices, ...saved.choices }, extras: [...saved.extras] }
  if (saved.slug !== route.query.product) updateAddress(saved.slug, true)
  panel.value = undefined
}

watch(editing, (line) => {
  if (!line?.configuration || (route.query.product && route.query.product !== line.slug)) return
  const saved = { slug: line.slug, choices: line.configuration.choices, extras: line.configuration.extras }
  if (priceBuild(props.data, saved)) restore(saved)
}, { immediate: true })

function add() {
  const line = editing.value
  if (canAdd.value && result.value && cart.add(product.value, line?.quantity ?? 1, result.value, line?.id)) {
    ui.open('cart')
  } else {
    toast('This configuration is unavailable. Check your options and bag.')
  }
}
</script>

<template>
  <div>
    <BuildBar
      :product="product" :model="data.model.slug" :total="total" :disabled="!result || !canAdd" :editing="!!editing"
      @add="add" @show-info="showInfo = true"
    >
      <button class="save" aria-label="Save configuration" @click="panel = 'save'">
        <AppIcon name="save" :size="20" />Save<span> configuration</span>
      </button>
    </BuildBar>
    <main id="content" tabindex="-1">
      <ConfigurationGallery :key="version.slug" :images="version.gallery" :title="data.model.name" />
      <div class="options">
        <h1>{{ data.model.name }}</h1>
        <p>{{ product.title }}</p>
        <p v-if="editId && !editing" role="alert">This item isn't in your bag. <NuxtLink to="/cart">Check your bag</NuxtLink></p>
        <EditionSelector :data="data" :version="version" :region="region" @select="select" />
        <div class="row links">
          <NuxtLink class="link" :to="'/' + data.model.slug + '?tab=specs&slug=' + version.slug">View product details <AppIcon name="open_in_new" :size="18" /></NuxtLink>
          <button class="link" @click="showInfo = true">Ordering more than 1 computer? <AppIcon name="info" :size="18" /></button>
        </div>
        <section v-for="section in sections" :key="section.title">
          <div class="row heading">
            <h2>{{ section.title }}</h2>
            <AppButton v-if="section.title === 'Configuration'" variant="outline" @click="panel = 'compare'">Compare</AppButton>
          </div>
          <HardwarePicker
            v-for="group in section.groups" :key="version.slug + group.name"
            v-model="build.choices[group.name]" :group="group" :region="region"
            :has-help="!!version.questions?.[group.name] || !!data.help[group.name]" @help="help = group.name"
          >
            <button v-if="group.name === 'Input Modules' && moduleGuide" class="link" aria-haspopup="dialog"
              :aria-label="moduleGuide.name + ' details'" @click="details = moduleGuide">
              <AppIcon name="info" :size="18" /> {{ moduleGuide.name }} details
            </button>
          </HardwarePicker>
        </section>
        <BuildExtras v-model="build.extras" :data="data" :region="region" @help="help = 'Expansion Cards'" @details="showCard" />
        <section class="stack">
          <h2>Your configuration</h2>
          <ul><li v-for="line in result?.labels" :key="line">{{ line }}</li></ul>
          <strong>Est. Price <PriceText :amount="total" :region="region" cents /></strong>
          <AppButton variant="outline" @click="build = defaultBuild(version)">Reset choices</AppButton>
        </section>
      </div>
    </main>
    <BuildOptions v-if="panel" :mode="panel" :build="build" :data="data" @close="panel = undefined" @restore="restore" @select="select" @choose-system="chooseSystem" />
    <PanelShell v-if="help" title="FAQs" class="questions" wide @close="help = ''">
      <QuestionList :items="questions" />
      <template #footer><AppButton @click="help = ''">Close</AppButton></template>
    </PanelShell>
    <PanelShell v-if="details" :title="details.name" class="guide" wide @close="details = undefined">
      <img class="guide-photo" :src="details.image" :alt="details.name">
      <p>{{ details.description }}</p>
    </PanelShell>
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
.questions, .guide { --panel-width: 760px; }
.options { width: min(100% - 40px, 512px); padding: 56px 0 80px; margin-inline: auto; }
.options > p { margin: 4px 0 24px; }
.guide-photo { width: 100%; height: min(32dvh, 300px); object-fit: contain; margin-bottom: 20px; }
.links { justify-content: space-between; margin-block: 24px; }
h1 { font-size: 1.5rem; line-height: 32px; }
section:not(:first-child) { margin-top: 56px; }
h2 { margin-bottom: 24px; font-size: 1.625rem; }
.heading { justify-content: space-between; margin-bottom: 24px; }
.heading h2 { margin: 0; }
.save { display: flex; align-items: center; padding: 6px 12px; font-weight: 500; border: 1px solid; border-radius: 20px; font-size: .875rem; }
.save :deep(.icon) { margin-right: 4px; }
.save span:last-child { display: none; }
ul { padding-left: 20px; }
@media (max-width: 360px) {
  .options { padding-bottom: 132px; }
}
@media (min-width: 1024px) {
  main { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .options { padding-block: 64px 100px; width: min(100% - 80px, 512px); }
  h1 { font-size: 2.25rem; line-height: 40px; }
  h2 { font-size: 1.875rem; }
  section:not(:first-child) { margin-top: 68px; }
  .links { margin-top: 32px; }
  .save { border: 0; border-radius: 0; font-size: 1rem; text-decoration: underline; text-underline-offset: 6px; }
  .save span:last-child { display: inline; white-space: pre; }
}
</style>
