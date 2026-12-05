<script setup lang="ts">
import type { BundlePart, LaptopKit, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{
  version: Version
  kit: LaptopKit
  build: SavedBuild
  modules?: boolean
  open: boolean
  invalid: boolean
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
  if (!props.modules && state.value.cards.needsColor) return 'Choose all secondary options'
  if (ready.value && data.value.count) return data.value.count + ' x ' + name.value
  if (props.modules) return 'Choose an option'
  return state.value.minCards ? 'Choose at least ' + state.value.minCards : 'Choose any number'
})
const sixteen = computed(() => props.version.slug.startsWith('laptop16'))
const pro = computed(() => props.version.slug.startsWith('laptop13pro'))
const diy = computed(() => props.version.slug.includes('-diy-'))
const ports = computed(() => props.kit.rows.filter(part => part.kind === 'port'))
const suggested = computed(() => suggestedKit(props.kit, props.build.choices.Color))
const suggestion = computed(() => {
  const ids = suggested.value.popular ?? []
  return ids.map(slug => ports.value.find(row => belongsTo(row, slug)))
})
function addPopular() {
  const kit = suggested.value
  const colors = kit.rows.filter(part => part.kind === 'port' && part.items.length > 1)
  const preview = colors.flatMap(part => part.items).filter(item => kit.popular?.includes(item.slug)).at(-1)?.preview
  emit('update', quickSelect(kit, props.build.extras), preview)
}

const groups = computed(() => {
  const sections: { title: string; kind: BundlePart['kind'] }[] = props.modules
    ? [{ title: 'Spacer modules', kind: 'module' }, { title: 'Medium modules', kind: 'medium' }]
    : [{ title: pro.value ? 'Additional Port Expansion Cards' : 'Port Expansion Cards', kind: 'port' }]
  return sections.map(item => ({ title: item.title, rows: props.kit.rows.filter(row => row.kind === item.kind) }))
})
const addons = computed(() => [
  { title: 'Stylus', rows: props.kit.rows.filter(part => part.kind === 'stylus') },
  { title: 'Laptop Sleeve', rows: props.kit.rows.filter(part => part.kind === 'sleeve') },
].filter(section => section.rows.length))
</script>

<template>
  <div>
    <h2 v-if="!modules">Expansion Cards</h2>
    <OptionSection
      :name="name" :region="region" :summary="summary" :amount="ready ? data.price : 0" :open="open" :complete="ready"
      :invalid="invalid || (!modules && !ready)" :locked="locked" :has-help="!!version.questions[name]" @toggle="emit('toggle')" @help="emit('help')"
    >
      <div class="intro" :class="{ pro }">
        <p v-if="modules">
          Choose two spacers or one medium input module to fill the top row next to the keyboard.
          You can swap them at any time. The touchpad and its spacers are included.
        </p>
        <template v-else-if="sixteen">
          <p>We recommend ordering at least six Expansion Cards.</p>
          <p>Choose at least one USB-C Expansion Card for charging with an AMD Graphics Module or Expansion Bay Shell. The NVIDIA® Graphics Module has its own USB-C charging port on the back.</p>
          <p>For wired headphones, add an Audio Expansion Card. The Framework Laptop 16 has no built-in audio jack.</p>
        </template>
        <template v-else-if="pro">
          <p>Each card can be used in any of the 4 Expansion Card bays on the Framework Laptop 13 Pro.</p>
          <p>We suggest ordering 4 or more Expansion Cards, and that at least 1 is a USB-C Expansion Card for charging the laptop.</p>
        </template>
        <template v-else>
          <p>Each card fits any of the four Expansion Card slots on the {{ version.product.title.split(' (')[0].replace(' DIY Edition', '') }}.</p>
          <p>We suggest ordering 4 or more Expansion Cards, including at least 1 USB-C Expansion Card for charging.</p>
        </template>
        <p v-if="invalid && modules" role="alert">Fill the space beside the keyboard to continue.</p>
      </div>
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
          :region="region" :locked="locked" :native-colors="!diy && !pro" :invalid="invalid" @details="emit('details', row)"
          @update="(extras, preview) => emit('update', extras, preview)" />
      </div>
    </OptionSection>
    <template v-if="!modules && addons.length">
      <h2>Add-ons</h2>
      <div v-for="addon in addons" :key="addon.title" class="group accessory">
        <h3>{{ addon.title }}</h3>
        <p v-if="addon.title === 'Laptop Sleeve'">A padded sleeve with a carrying handle and a front pocket for Expansion Cards and accessories.</p>
        <PartQuantity v-for="row in addon.rows" :key="row.name" :part="row" :extras="build.extras"
          :region="region" :locked="locked" @update="(extras, preview) => emit('update', extras, preview)" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.intro { padding: 24px; }
.intro p + p { margin-top: 24px; }
.intro.pro p + p { margin-top: 0; }
.intro [role=alert] { color: #ae2213; }
.preset { display: grid; gap: 8px; margin: 16px 4px 32px; border-radius: 8px; background: var(--paper); padding: 16px; }
.preset div { display: flex; gap: 16px; }
.preset p { font-size: .875rem; line-height: 20px; }
.preset .btn { justify-self: start; margin-top: 4px; }
.group { display: grid; gap: 16px; padding: 0 4px 8px; margin-top: 16px; }
.accessory { padding-block: 20px; border-top: 1px solid #c2bebc; }
h2 { font-size: 1.5rem; line-height: 32px; margin: 24px 0 16px; }
h3 { font-size: 1.25rem; line-height: 28px; }
@media (min-width: 1024px) {
  h2 { font-size: 1.875rem; line-height: 36px; margin: 40px 0 24px; }
}
@media (max-width: 767px) {
  .intro { padding: 24px; }
  .intro p + p { margin-top: 16px; }
  .intro, .group p { font-size: .875rem; line-height: 20px; }
}
</style>
