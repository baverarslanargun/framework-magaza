<script setup lang="ts">
import type { BundlePart, LaptopKit, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{
  version: Version
  kit: LaptopKit
  build: SavedBuild
  modules?: boolean
  open: boolean
  invalid: boolean
  nativeColors?: boolean
  locked: boolean
}>()
const emit = defineEmits<{
  toggle: []
  help: []
  details: [part: BundlePart]
  update: [extras: string[], preview?: string]
}>()
const { region } = useRegion()
const state = computed(() => kitStatus(props.version, props.build))
const name = computed(() => props.modules ? 'Input Modules' : 'Expansion Cards')
const data = computed(() => props.modules ? state.value.modules : state.value.cards)
const ready = computed(() => props.modules ? state.value.modulesOK : state.value.cardsOK)
const summary = computed(() => {
  if (props.invalid && !props.modules) {
    return state.value.cards.needsColor ? 'Choose all secondary options' : 'Choose at least ' + state.value.minCards
  }
  if (data.value.count) return data.value.count + ' x ' + name.value
  if (props.modules) return 'Choose an option'
  return state.value.minCards ? 'Choose at least ' + state.value.minCards : 'Choose any number'
})
const sixteen = computed(() => props.version.slug.startsWith('laptop16'))
const pro = computed(() => props.version.slug.startsWith('laptop13pro'))
const diy = computed(() => props.version.slug.includes('-diy-'))
const cardList = ref<HTMLElement>()
const ports = computed(() => props.kit.rows.filter(part => part.kind === 'port'))
const suggested = computed(() => suggestedKit(props.kit, props.build.choices.Color))
const suggestion = computed(() => {
  const ids = suggested.value.popular ?? []
  const cards = ids.map(slug => ports.value.find(row => belongsTo(row, slug)))
  if (props.version.slug.startsWith('laptop13') && cards.length === 4) {
    return [cards[0], cards[2], cards[3], cards[1]]
  }
  return cards
})
function addPopular() {
  const kit = suggested.value
  const colors = kit.rows.filter(part => part.kind === 'port' && part.items.length > 1)
  const preview = colors.flatMap(part => part.items).filter(item => kit.popular?.includes(item.slug)).at(-1)?.preview
  emit('update', quickSelect(kit, props.build.extras), preview)
  if (window.matchMedia('(width < 1280px)').matches) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    nextTick(() => {
      const firstGroup = cardList.value?.querySelector('.group')
      firstGroup?.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' })
    })
  }
}

const groups = computed(() => {
  const sections: { title: string; kind: BundlePart['kind'] }[] = props.modules
    ? [{ title: 'Spacer modules', kind: 'module' }, { title: 'Medium modules', kind: 'medium' }]
    : [{ title: pro.value ? 'Additional Port Expansion Cards' : 'Port Expansion Cards', kind: 'port' }]
  return sections.map(item => ({ title: item.title, rows: props.kit.rows.filter(row => row.kind === item.kind) }))
})
const addons = computed(() => [
  { title: 'Extra Spacers', rows: props.kit.rows.filter(part => part.kind === 'spacer') },
  { title: 'Extra Medium Input Modules', rows: props.kit.rows.filter(part => part.kind === 'keypad') },
  { title: 'Stylus', rows: props.kit.rows.filter(part => part.kind === 'stylus') },
  { title: 'Laptop Sleeve', rows: props.kit.rows.filter(part => part.kind === 'sleeve') },
].filter(section => section.rows.length))
</script>

<template>
  <div>
    <h2 v-if="!modules">Expansion Cards</h2>
    <OptionSection
      :class="{ cards: !modules }"
      :name="name" :region="region" :summary="summary" :amount="invalid ? 0 : data.price" :open="open"
      :module-width="modules ? state.modules.width : undefined" :complete="modules ? ready : !invalid && (!!data.count || !state.minCards)"
      :invalid="invalid" :optional="!modules && !data.count" :locked="locked" :has-help="!!version.questions[name]" @toggle="emit('toggle')" @help="emit('help')"
    >
      <div class="intro" :class="{ pro, sixteen, ports: !modules }">
        <p v-if="modules">
          Choose 2 spacers or 1 medium Input Module to fill the space next to your keyboard.
          You can swap the modules in the top row and change their positions at any time.
          The bottom row can only hold the standard Touchpad Module and 2 aluminum Touchpad Spacers.
          {{ diy ? 'Your laptop comes with all three parts included.' : 'You can add extra modules to your order in the next step.' }}
        </p>
        <template v-else-if="version.slug.endsWith('-7040')">
          <p>Each card fits any of the six Expansion Card slots on Framework Laptop 16.</p>
          <p>We suggest ordering at least six cards. Choose at least one USB-C card to charge your laptop.
            To use wired headphones, add an Audio Expansion Card. There’s no built-in headphone jack.</p>
        </template>
        <template v-else-if="sixteen">
          <p>We recommend ordering at least six Expansion Cards.</p>
          <p>If you choose an AMD Graphics Module or the Expansion Bay Shell, include at least one USB-C Expansion Card to charge your laptop. The NVIDIA® Graphics Module has a USB-C charging port on the back, so you can charge it without a USB-C Expansion Card.</p>
          <p>The Framework Laptop 16 has no built-in audio jack. Add an Audio Expansion Card if you want to connect wired headphones, a headset or external speakers.</p>
        </template>
        <template v-else-if="pro">
          <p>Each card can be used in any of the 4 Expansion Card bays on the Framework Laptop 13 Pro.</p>
          <p>We suggest ordering 4 or more Expansion Cards, and that at least 1 is a USB-C Expansion Card for charging the laptop.</p>
        </template>
        <template v-else>
          <p>You can use each card in any of the four Expansion Card slots on the {{ version.product.title.split(' (')[0].replace(' DIY Edition', '') }}.</p>
          <p>We suggest ordering 4 or more Expansion Cards. Include at least 1 USB-C Expansion Card to charge the laptop.</p>
        </template>
        <p v-if="invalid && modules" role="alert">Fill the space beside the keyboard to continue.</p>
      </div>
      <fieldset ref="cardList" :class="{ ports: !modules }">
        <legend class="sr-only">{{ name }}</legend>
        <div v-if="!modules && kit.popular" class="preset">
          <b>Most popular combination</b>
          <div>
            <img v-for="(card, index) in suggestion" :key="index" :src="card?.icon" alt="" width="20" height="20">
          </div>
          <p>{{ suggested.description }}</p>
          <AppButton :disabled="locked" @click="addPopular">Quick select</AppButton>
        </div>
        <div v-for="group in groups" :key="group.title" class="group">
          <b>{{ group.title }}</b>
          <PartQuantity v-for="row in group.rows" :key="row.name" :part="row" :extras="build.extras"
            :region="region" :locked="locked" :native-colors="nativeColors" :invalid="invalid" @details="emit('details', row)"
            @update="(extras, preview) => emit('update', extras, preview)" />
        </div>
      </fieldset>
    </OptionSection>
    <template v-if="!modules && addons.length">
      <h2>Add-ons</h2>
      <div v-for="addon in addons" :key="addon.title" class="group accessory">
        <h3>{{ addon.title }}</h3>
        <p v-if="addon.title === 'Laptop Sleeve'">Carry your laptop by the sturdy handle. The padded main pocket protects it from bumps and scratches. A separate front pocket keeps your Expansion Cards and other small accessories within easy reach.</p>
        <PartQuantity v-for="row in addon.rows" :key="row.name" :part="row" :extras="build.extras"
          :region="region" :locked="locked" @details="emit('details', row)" @update="(extras, preview) => emit('update', extras, preview)" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.intro { padding: 24px; }
.intro p + p { margin-top: 24px; }
.intro.pro p + p { margin-top: 0; }
.intro.ports:not(.pro, .sixteen) p + p { margin-top: 1lh; }
.intro [role=alert] { color: #ae2213; }
.preset { display: grid; gap: 8px; margin: 16px 4px 0; border-radius: 8px; background: var(--paper); padding: 16px; }
.preset div { display: flex; gap: 16px; }
.preset p { font-size: .875rem; line-height: 20px; }
.preset .btn { margin-top: 4px; justify-self: start; }
.group { display: grid; gap: 16px; padding: 32px 4px 0; min-width: 0; }
fieldset { min-width: 0; }
/* Hızlı seçimden sonra ilk kart sabit başlığın altında görünür. */
.ports .group { scroll-margin-top: 60px; }
@media (768px <= width < 1024px) {
  .ports .group { scroll-margin-top: 26px; }
}
@media (1024px <= width < 1280px) {
  .ports .group { scroll-margin-top: 70px; }
}
.intro.sixteen p + p { margin-top: 1lh; }
@media (380px <= width < 411px) {
  .cards { width: min(356px, 100% + 20px); }
  .intro.sixteen p + p + p { margin-top: 2lh; }
}
.accessory { padding: 0; }
.accessory + .accessory { margin-top: 40px; }
.accessory p { margin-top: -4px; }
h2 { font-size: 1.5rem; line-height: 32px; margin: 24px 0 16px; }
h3 { font-size: 1rem; line-height: 24px; }
@media (min-width: 1024px) {
  h2 { font-size: 1.875rem; line-height: 36px; margin: 40px 0 24px; }
}
@media (max-width: 1023px) {
  h3 { font-size: .875rem; line-height: 20px; }
  .intro p + p { margin-top: 16px; }
  .intro, .group p { font-size: .875rem; line-height: 20px; }
}
</style>
