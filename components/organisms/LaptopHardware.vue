<script setup lang="ts">
import type { OptionGroup, PricedOption, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{
  version: Version
  group: OptionGroup
  build: SavedBuild
  open: boolean
  locked: boolean
  invalid: boolean
}>()
defineEmits<{
  toggle: []
  help: []
  select: [item: PricedOption]
  shell: [include: boolean]
  notify: [label: string]
}>()
const { region } = useRegion()
const showAll = ref(false)
const name = computed(() => props.group.name)
const slug = computed(() => props.version.slug)
const items = computed(() => pricedOptions(props.version, props.build, props.group))
const chosen = computed(() => items.value.find(item => item.label === props.build.choices[name.value]))
const label = computed(() => {
  const item = chosen.value
  if (!item) return
  if (name.value === 'Bezel') return 'Framework Laptop ' + (slug.value.startsWith('laptop16') ? '16' : '13') + ' Bezel - ' + item.label
  if (item.selected && ['System', 'Color'].includes(name.value)) return 'Available for this configuration: ' + item.label
  return item.label
})
const dispatch = computed(() => {
  if (name.value === 'Color' && chosen.value) return delivery(props.version, props.build.choices)
  if (name.value === 'System' && !slug.value.startsWith('laptop16')) return chosen.value?.dispatch
})
const summaryPrice = computed(() => {
  if (name.value === 'System' || name.value === 'Expansion Bay Module') return 0
  if (props.version.variants?.some(row => Object.hasOwn(row.choices, name.value))) {
    const current = selectedVariant(props.version, props.build.choices)
    const rest = { ...props.build.choices }
    delete rest[name.value]
    const base = selectedVariant(props.version, rest)
    if (base && current) return current.amount - base.amount
  }
  return chosen.value?.price
})
const smallDrive = computed(() => name.value === 'Storage' && slug.value.startsWith('laptop12'))
const lpcamm = computed(() => name.value === 'Memory' && slug.value === 'laptop13pro-diy-intel-ultra-3')
const keyboard = computed(() => name.value === 'Keyboard')
const split = computed(() => keyboard.value && items.value[0].label.startsWith('One Piece'))
const collapsible = computed(() => keyboard.value && items.value.length > 4)
const visible = computed(() => {
  if (showAll.value || !collapsible.value) return items.value
  const first = split.value ? 1 : 0
  const match = chosen.value && !chosen.value.label.startsWith('One Piece') ? chosen.value : items.value[first]
  return split.value ? [items.value[0], match] : [match]
})
const shell = computed(() => props.version.kit?.rows.find(part => part.kind === 'shell'))

function calendar(item: PricedOption) {
  const name = item.soldOut ? item.calendar : item.dispatch?.batch
  return batchHistory(props.version, name)
}
</script>

<template>
  <OptionSection
    :name="name" :region="region" :summary="label" :amount="summaryPrice" :open="open"
    :locked="locked" :complete="!!chosen" :invalid="invalid" :has-help="!!version.questions[name]"
    :dispatch="dispatch"
    @toggle="$emit('toggle')" @help="$emit('help')"
  >
    <fieldset>
      <legend class="sr-only">{{ name }}</legend>
      <p v-if="lpcamm">LPCAMM2 memory on the Framework Laptop 13 Pro runs at up to 6800 MT/s with the Core™ Ultra 5 325 and 7467 MT/s with the Core™ Ultra X7 358H or X9 388H.</p>
      <p v-if="name === 'Memory' && slug === 'laptop12-diy-intel-13gen'">Memory runs at DDR5-5200 speed on the Framework Laptop 12.</p>
      <p v-if="name === 'Power Adapter' && items.some(item => item.label.includes('100W')) && slug.startsWith('laptop16')">
        We recommend at least 100W with the Expansion Bay Shell or 180W with a Graphics Module. Choose 240W for the best performance with a Graphics Module.
      </p>
      <b v-if="lpcamm || smallDrive || name === 'Secondary Storage'">Available</b>
      <b v-if="name === 'Bezel' && slug.startsWith('laptop13pro')">Available Colors</b>
      <b v-if="keyboard && slug === 'laptop12-diy-intel-series3'">Available Languages</b>
      <div v-if="split" class="layouts">
        <p>You can set up the Framework Laptop 16 keyboard in two ways. Pick the layout that suits how you type.</p>
        <b>Fixed layout</b>
        <ul>
          <li>The one-piece keyboard sits in the center.</li>
          <li>It takes the full width of the deck, leaving no room for spacers or other input modules.</li>
          <li>Available in US English.</li>
        </ul>
        <b>Flexible layout</b>
        <ul>
          <li>Place the keyboard on the left, right or in the center.</li>
          <li>Add two spacers or one medium input module.</li>
          <li>Choose from several languages, clear keys or blank keys.</li>
        </ul>
      </div>
      <div class="items" :class="{ colors: name === 'Color' }">
        <template v-for="(item, index) in visible" :key="item.label">
          <b v-if="split && index < 2">{{ index ? 'Flexible Layout' : 'Fixed Layout' }}</b>
          <HardwareChoice
            :name="name" :option="item" :region="region" :checked="item.label === chosen?.label"
            :plain="name === 'System' && slug.startsWith('laptop13-')"
            :locked="locked" :history="calendar(item)" @choose="$emit('select', item)" @notify="$emit('notify', item.label)"
          >
            <template v-if="item.label === 'None (bring your own)' && name === 'Memory' && !lpcamm" #default>
              <p>Check current memory prices at <a class="source" href="https://pcpartpicker.com/products/memory/#ff=ddr5_sodimm&amp;xcx=0&amp;sort=modules&amp;page=1&amp;S=5600" target="_blank" rel="noopener noreferrer">PCPartPicker</a>.</p>
            </template>
            <template v-else-if="smallDrive && item.label === 'None (bring your own)'" #default>
              <p>Note: Make sure to use a 2230-sized module.</p>
            </template>
            <template v-else-if="slug === 'laptop12-diy-intel-13gen' && name === 'Power Adapter' && item.price" #default>
              <p>Backordered - Ships in 2-3 weeks<span v-if="region.currency === 'EUR'">. Deliveries to Europe may take up to 7 days longer due to freight delays.</span></p>
            </template>
            <template v-else-if="shell && item.label === chosen?.label && item.label.startsWith('Graphics Module')" #default>
              <label class="shell">
                <input type="checkbox" aria-label="Add Expansion Bay Shell" :checked="build.extras.includes(shell.items[0].slug)"
                  @change="$emit('shell', ($event.target as HTMLInputElement).checked)">
                Add Expansion Bay Shell
                <span class="price">+<PriceText :amount="shell.price" :region="region" /></span>
              </label>
            </template>
          </HardwareChoice>
        </template>
      </div>
      <button v-if="collapsible" class="show" :aria-expanded="showAll" @click="showAll = !showAll">
        <AppIcon :name="showAll ? 'expand_less' : 'expand_more'" :size="20" />
        {{ showAll ? 'Show Fewer Options' : 'Show All Options' }}
      </button>
    </fieldset>
  </OptionSection>
</template>

<style scoped>
.items { display: grid; gap: 16px; padding: 8px 4px; }
.colors { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
@media (max-width: 639px) {
  .colors { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
fieldset > b, .items > b { display: block; padding: 40px 4px 8px; }
.items > b { padding: 24px 0 0; }
fieldset > p, .layouts { padding: 24px 24px 48px; }
.layouts b { display: block; margin-top: 16px; }
.layouts ul { padding-left: 24px; }
.source { position: relative; font-weight: 600; color: #476766; text-underline-offset: 4px; }
.show {
  display: flex; padding: 12px 0; width: 100%; gap: 4px; align-items: center; justify-content: center;
  font-weight: 600; color: #476766; text-decoration: underline; text-underline-offset: 4px;
}
.shell {
  position: relative; display: flex; align-items: center; cursor: pointer;
  margin: 20px 0 4px -4px; padding: 16px; border: 1px solid; border-radius: 6px;
  font-size: .875rem; line-height: 20px; font-weight: 600;
}
.shell .price { margin-left: auto; font-size: 1rem; line-height: 24px; font-weight: 400; white-space: nowrap; }
.shell input {
  appearance: none; flex: 0 0 16px; height: 16px; margin: 0 8px 0 0; border: 2px solid; border-radius: 2px;
}
.shell input:checked { background: currentColor; }
.shell input:checked::before {
  content: ''; display: block; width: 10px; height: 6px; margin: 2px 1px;
  border: solid white; border-width: 0 0 2px 2px; transform: rotate(-45deg);
}
@media (max-width: 380px) {
  .shell { padding: 12px 8px; }
}
@media (max-width: 1023px) {
  fieldset > p, .layouts { font-size: .875rem; line-height: 20px; padding: 16px 20px 24px; }
  fieldset > b { padding-top: 24px; }
}
</style>
