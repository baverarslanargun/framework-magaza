<script setup lang="ts">
import type { BundlePart, Configurator, SavedBuild, Version } from '~/types/configurator'
import { useCartStore } from '~/stores/cart'
import guides from '~/data/partGuides.json'
import { questionGroups } from '~/data/questionGroups'

const props = defineProps<{ data: Configurator }>()
const route = useRoute()
const cart = useCartStore()
const { region } = useRegion()
const toast = useToast()
const router = useRouter()
const drafts = new Map<number, SavedBuild>()
let entry = 0
const visit = ref(0)
// SSR sırasında seçilen bir radyo düğmesi Vue bağlanırken ilk değerine dönebilir.
const interactive = ref(false)
onMounted(() => { interactive.value = true })
const initial = startingVersion(props.data, String(route.query.product || ''))
const build = ref(defaultBuild(initial))
const version = computed(() => startingVersion(props.data, build.value.slug))
const product = computed(() => version.value.product)
const result = computed(() => priceBuild(props.data, build.value))
const quote = computed(() => version.value.kit ? laptopQuote(version.value, build.value) : undefined)
const total = computed(() => quote.value?.total ?? result.value?.total ?? product.value.price)
const laptop = ref<{ validate: (go?: boolean) => void; selectSystem: (label: string) => void; initialSteps: () => void }>()
const pane = ref<HTMLElement>()
const preview = ref('')
const sectionName = ref('')
const notify = ref('')
const warning = ref<ReturnType<typeof buildWarning>>()
const previousFocus = ref<HTMLElement>()
const editId = computed(() => String(route.query.edit || ''))
const editing = computed(() => cart.items.find(item => item.id === editId.value && item.configuration?.model === props.data.model.slug))
const available = computed(() => cart.remaining(product.value.sku, product.value.stock, editing.value?.id))
const review = computed(() => {
  const item = editing.value
  return item?.slug === version.value.slug ? reviewLaptop(version.value, item) : ''
})
const canAdd = computed(() => !editId.value ? available.value > 0 : !!editing.value && available.value >= editing.value.quantity)
const showInfo = ref(false)
const { save: saveToAccount, saving, previous } = useSavedConfiguration(props.data, restore)
const panel = ref<'compare' | undefined>(route.query.compare === '1' ? 'compare' : undefined)
const help = ref('')
const questions = computed(() => version.value.questions?.[help.value] ?? props.data.help[help.value] ?? [])
const details = ref<(typeof guides)[number]>()
const custom = ['Side Panel', 'Color', 'Tiles']
const groups = computed(() => version.value.groups)
const sections = computed(() => [
  { title: 'Configuration', groups: groups.value.filter(group => !custom.includes(group.name)) },
  { title: 'Customization', groups: groups.value.filter(group => custom.includes(group.name)) },
].filter(section => section.groups.length))

function openEdition(next: Version, draft?: SavedBuild) {
  pane.value?.scrollTo({ top: 0 })
  if (import.meta.client) window.scrollTo({ top: 0 })
  preview.value = ''
  sectionName.value = ''
  warning.value = undefined
  build.value = draft?.slug === next.slug ? draft : defaultBuild(next)
  visit.value++
}

watch(() => route.query, (query) => {
  const position = Number(router.options.history.state.position ?? 0)
  const requested = startingVersion(props.data, String(query.product || editing.value?.slug || ''))
  if (requested.slug !== build.value.slug) {
    drafts.set(entry, build.value)
    openEdition(requested, drafts.get(position))
  }
  entry = position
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

function showPart(part: BundlePart) {
  details.value = guides.find(guide => part.items.some(item => item.slug === guide.match)
    || part.name.startsWith(guide.match) || guide.match === '2 × ' + part.name + ' Spacer'
    || (guide.match === '2 × LED Matrix' && part.name.startsWith('LED Matrix')))
}

function showPreview(name: string, image?: string) {
  if (name === sectionName.value && image === undefined) return
  sectionName.value = name
  preview.value = image ?? ''
}

function chooseSystem(name: string) {
  if (laptop.value) laptop.value.selectSystem(name)
  else build.value.choices.System = name
  panel.value = undefined
}

function switchFamily(model: string, ready: boolean) {
  const product = ready && model === 'laptop13pro' ? 'laptop13pro-amd-ai300' : undefined
  return navigateTo({ path: '/configure/' + model, query: { product } })
}

function select(next: Version) {
  panel.value = undefined
  // Kartla açılan sürüm temiz başlar, Geri ve İleri ise o sayfanın seçimlerini korur.
  if (next.slug !== build.value.slug) {
    drafts.delete(entry + 1)
    return updateAddress(next.slug)
  }
  if (next.kit && !editing.value) openEdition(next)
}

function restore(saved: SavedBuild) {
  const defaults = defaultBuild(startingVersion(props.data, saved.slug))
  build.value = { slug: saved.slug, choices: { ...defaults.choices, ...saved.choices }, extras: [...saved.extras] }
  nextTick(() => laptop.value?.initialSteps())
  if (!route.query.resume && (saved.slug !== route.query.product || route.query.draft)) updateAddress(saved.slug, true)
  panel.value = undefined
}

watch(editing, (line) => {
  if (!line?.configuration || (route.query.product && route.query.product !== line.slug)) return
  const saved = { slug: line.slug, choices: line.configuration.choices, extras: line.configuration.extras }
  if (priceBuild(props.data, saved)) return restore(saved)
  const original = props.data.versions.find(item => item.slug === line.slug)
  if (original?.kit) restore(recoverLaptop(original, saved))
}, { immediate: true })

function saveReminder() {
  try {
    localStorage.setItem('restock:' + version.value.slug, notify.value)
    notify.value = ''
    toast('Reminder saved on this device.')
  } catch {
    toast('Allow storage and try saving the reminder again.')
  }
}

watch(build, () => { warning.value = undefined })

function validate() {
  if (result.value) return true
  const active = document.activeElement
  previousFocus.value = active instanceof HTMLElement ? active : undefined
  laptop.value?.validate()
  warning.value = buildWarning(quote.value)
  return false
}

function closeWarning(go = false) {
  warning.value = undefined
  if (go) laptop.value?.validate(true)
  else previousFocus.value?.focus({ preventScroll: true })
}

function save() {
  if (validate()) return saveToAccount(build.value)
}

function add() {
  if (!validate()) return
  const line = editing.value
  const preorder = result.value?.preorder ?? product.value.status === 'preorder'
  if (computerSlots(cart.items, preorder, line?.id) < (line?.quantity ?? 1)) {
    toast(preorder ? 'Each pre-order covers one computer. Set the quantity to one in your bag and try again.'
      : 'You can order up to five computers at a time. Review your bag to make space.')
    return
  }
  if (canAdd.value && result.value && cart.add(product.value, line?.quantity ?? 1, result.value, line?.id)) {
    return navigateTo('/cart')
  } else {
    toast('This configuration is unavailable. Check your options and bag.')
  }
}
</script>

<template>
  <div :inert="!interactive" :aria-busy="!interactive" :class="{ wide: data.model.slug === 'laptop16' }"
    :data-color="version.kit && version.slug.includes('-diy-') ? build.choices.Color : undefined">
    <BuildBar
      :product="product" :model="data.model.slug" :total="total" :dispatch="quote?.dispatch" :disabled="!canAdd" :editing="!!editing"
      @add="add"
    >
      <button class="save" :disabled="saving" :aria-busy="saving" aria-label="Save configuration" @click="save">
        <AppIcon name="save" :size="20" />Save<span> configuration</span>
      </button>
    </BuildBar>
    <BuildWarning v-if="warning" :message="warning.message" :section="warning.section"
      @close="closeWarning()" @go="closeWarning(true)" />
    <main id="content" tabindex="-1">
      <ConfigurationGallery :key="version.slug + visit" :images="version.gallery" :group="sectionName" :preview="preview" :title="data.model.name"
        :compact="['laptop12', 'laptop13', 'laptop13pro'].includes(data.model.slug)" :slides="version.media?.slides"
        :color="build.choices.Color || version.media?.initialColor"
      />
      <div ref="pane" class="option-pane">
        <div class="options">
          <h1>{{ data.model.name }}</h1>
          <p>{{ version.media?.title || product.title }}</p>
          <p v-if="editId && cart.ready && !editing" role="alert">This item isn't in your bag. <NuxtLink to="/cart">Check your bag</NuxtLink></p>
          <div v-if="review && editing" class="review" role="status">
            <p>{{ review }}</p>
            <p>Saved price <PriceText :amount="editing.price" :region="region" cents />. Your bag stays the same until you update it.</p>
            <NuxtLink class="link" to="/cart">Return to bag</NuxtLink>
          </div>
          <button v-if="previous" class="link previous" @click="restore(previous)">Load configuration saved on this device</button>
          <EditionSelector :data="data" :version="version" :region="region" @select="select" @family="switchFamily" />
          <div class="row links">
            <NuxtLink class="link" target="_blank" :to="'/' + data.model.slug + '?tab=specs&slug=' + version.slug">View product details <AppIcon name="open_in_new" :size="20" /></NuxtLink>
            <button class="link" @click="showInfo = true">Ordering more than 1 computer? <AppIcon name="info" :size="22" /></button>
          </div>
          <template v-if="version.kit && quote">
            <LaptopForm
              :key="version.slug + visit" ref="laptop" :kit="version.kit" :version="version" :build="build"
              @update="build = $event" @help="help = $event" @details="showPart" @preview="showPreview"
              @notify="notify = $event" @compare="panel = 'compare'"
            />
            <AppButton class="purchase" :disabled="!canAdd" @click="add">
              {{ !canAdd ? 'Out of stock' : editing ? 'Update Bag' : quote.dispatch ? 'Add pre-order to Bag' : 'Add to Bag' }}
            </AppButton>
            <ul class="benefits">
              <li v-if="quote.dispatch">
                <AppIcon name="monetization_on" /> Cancel your pre-order any time before shipment for a full refund
              </li>
              <li v-else><AppIcon name="local_shipping" /> <span>Ships within 5 business days<span v-if="region.currency === 'EUR'"> - Deliveries to Europe may take up to 7 days longer due to freight delays.</span></span></li>
              <li><AppIcon name="verified_user" /> <NuxtLink to="/warranty">Limited warranty</NuxtLink></li>
              <li v-if="region.currency === 'EUR'"><AppIcon name="privacy_tip" /> <NuxtLink to="/your-europe-guarantee-rights">Your EU guarantee rights</NuxtLink></li>
              <li><AppIcon name="laptop_chromebook" /> Free shipping on laptop and desktop orders</li>
            </ul>
          </template>
          <template v-else>
            <section v-for="section in sections" :key="section.title">
              <div class="row heading">
                <h2>{{ section.title }}</h2>
                <AppButton v-if="section.title === 'Configuration'" variant="outline" @click="panel = 'compare'">Compare</AppButton>
              </div>
              <HardwarePicker
                v-for="group in section.groups" :key="version.slug + group.name"
                v-model="build.choices[group.name]" :group="group" :region="region"
                :has-help="!!version.questions?.[group.name] || !!data.help[group.name]" @help="help = group.name"
              />
            </section>
            <BuildExtras v-model="build.extras" :data="data" :region="region" @help="help = 'Expansion Cards'" @details="showCard" />
            <section class="stack">
              <h2>Your configuration</h2>
              <ul><li v-for="line in result?.labels" :key="line">{{ line }}</li></ul>
              <strong>Est. Price <PriceText :amount="total" :region="region" cents /></strong>
              <AppButton variant="outline" @click="build = defaultBuild(version)">Reset choices</AppButton>
            </section>
          </template>
        </div>
      </div>
    </main>
    <StockReminder v-if="notify" :model="data.model.name" :version="version" :option="notify"
      @close="notify = ''" @submit="saveReminder" />
    <BuildOptions v-if="panel" :build="build" :data="data" @close="panel = undefined" @select="select" @choose-system="chooseSystem" />
    <PanelShell v-if="help" title="FAQs" class="questions" shopping @close="help = ''">
      <QuestionList @open="$router.push($event)" :items="questions" />
      <template #footer><AppButton @click="help = ''">Close</AppButton></template>
    </PanelShell>
    <PartGuide v-if="details" :name="details.name" :image="details.image"
      :description="details.description" @close="details = undefined" />
    <PanelShell v-if="showInfo" title="Ordering more than 1 computer?" shopping class="ordering" @close="showInfo = false">
      <div class="limits">
        <p>For in-stock laptop and desktop configurations, you can add up to five computers per order.</p>
        <p>You can reserve one laptop or desktop per pre-order. There is no limit on the number of separate pre-orders you can place.</p>
        <p>For business purchases, more than five computers or special requests, use the <NuxtLink to="/contact-us">support form</NuxtLink> to get in touch with us.</p>
        <AppButton @click="showInfo = false">Close</AppButton>
      </div>
    </PanelShell>
  </div>
</template>

<style scoped>
[inert] { cursor: progress; }
[data-color="Gray"] { --choice-color: #3c3c3e; --purchase-text: white; }
[data-color="Lavender"] { --choice-color: #bda7f0; --check-color: black; }
[data-color="Sage"] { --choice-color: #a9b99e; --check-color: black; }
[data-color="Bubblegum"] { --choice-color: #eda9a6; --check-color: black; }
[data-color] :deep(.btn:not(.outline, .dark):enabled) {
  background: var(--choice-color, var(--orange)); color: var(--purchase-text, black);
}
[data-color] :deep(.btn:not(.outline, .dark):hover:enabled) { filter: brightness(1.08); }
.previous { margin-bottom: 20px; }
.review { padding: 16px; background: #fff3dc; margin-bottom: 24px; border-radius: 8px; }
.review p + p { margin-block: 8px; }
.purchase { width: 100%; margin-top: 128px; min-height: 40px; }
.purchase:disabled { background: transparent; color: rgb(42 36 34 / 72%); opacity: 1; }
ul.benefits { display: grid; gap: 8px; padding: 24px 0 24px 12px; margin-top: 16px; font-size: .875rem; line-height: 20px; }
.benefits li { display: flex; align-items: center; gap: 12px; min-height: 32px; }
.benefits a { color: inherit; text-underline-offset: 4px; }
.limits { display: grid; gap: 8px; padding-top: 8px; }
.limits .btn { justify-self: start; margin-top: 16px; padding-inline: 24px; }
.ordering :deep(.sheet) { padding-block: 52px; }
@media (width < 1024px) {
  :global(html:has(.configuration)) { scroll-padding: 56px 0; }
  .purchase { display: none; }
  ul.benefits { margin-top: 112px; }
  .wide > header { position: sticky; top: calc(-1 * var(--bar)); }
  .wide > header:has(> :focus-visible) { top: 0; }
  .wide main { padding-top: 0; --gallery-top: 0px; }
  .ordering :deep(.sheet) { padding: 36px !important; }
}
main { padding-top: var(--bar); }
main:has(.compact) { --gallery-offset: 0px; }
.options { width: calc(100% - 40px); padding: 16px 0 128px; margin-inline: auto; }
.options > p { margin: 2px 0 24px; }
.options :deep(.amount) { font-variant-numeric: normal; }
.links { gap: 16px 20px; margin-top: 16px; }
.links .link { display: flex; align-items: center; gap: 6px; min-height: 28px; font-weight: 600; text-underline-offset: 6px; }
.links button.link { min-height: 32px; }
h1, h2 { font-size: 1.5rem; line-height: 32px; }
section:not(:first-child) { margin-top: 64px; }
h2 { margin-bottom: 16px; }
.heading { justify-content: space-between; margin-bottom: 16px; }
.heading h2 { margin: 0; }
.heading .btn { border: 1px solid; box-shadow: none; }
.save { display: flex; align-items: center; justify-content: center; width: 80px; min-height: 33px; font-weight: 600; border: 1px solid; border-radius: 20px; font-size: .875rem; }
.save :deep(.icon) { margin-right: 4px; font-size: 16px !important; }
.save span:last-child { display: none; }
ul { padding-left: 20px; }
@media (min-width: 1024px) {
  .options { padding-block: 64px 144px; max-width: 768px; }
  h1 { font-size: 2.25rem; line-height: 40px; }
  h2 { font-size: 1.875rem; line-height: 36px; margin-bottom: 24px; }
  .heading { margin-bottom: 24px; }
  .links { margin-top: 24px; column-gap: 40px; }
}
@media (1024px <= width < 1280px) {
  .purchase { margin-top: 120px; }
}
@media (min-width: 1280px) {
  :global(html:has(.configuration)) { scrollbar-gutter: stable; }
  main {
    position: absolute; inset: 64px 0 0; display: grid; padding: 0; overflow: clip;
    grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr);
  }
  .option-pane { min-height: 0; overflow-y: auto; }
  .options { padding-block: 80px; max-width: 512px; }
  .save { width: 205px; height: 40px; border: 0; border-radius: 0; font-size: 1rem; text-decoration: underline; text-underline-offset: 6px; }
  .save :deep(.icon) { font-size: 22px !important; }
  .save span:last-child { display: inline; white-space: pre; }
}
</style>
