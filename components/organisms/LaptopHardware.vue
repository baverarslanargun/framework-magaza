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
const summaryPrice = computed(() => {
  if (name.value === 'System') return 0
  if (props.version.variants?.some(row => Object.hasOwn(row.choices, name.value))) {
    const current = selectedVariant(props.version, props.build.choices)
    const rest = { ...props.build.choices }
    delete rest[name.value]
    const base = selectedVariant(props.version, rest)
    if (base && current) return current.amount - base.amount
  }
  return chosen.value?.price
})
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
const dates = computed(() => props.version.calendars ?? {})

function calendar(item: PricedOption) {
  const key = item.dispatch?.batch || item.calendar
  return key ? dates.value[key] : undefined
}
</script>

<template>
  <OptionSection
    :name="name" :region="region" :summary="label" :amount="summaryPrice" :open="open"
    :locked="locked" :complete="!!chosen" :invalid="invalid" :has-help="!!version.questions[name]"
    :dispatch="name === 'System' && !slug.startsWith('laptop16') ? chosen?.dispatch : undefined"
    @toggle="$emit('toggle')" @help="$emit('help')"
  >
    <fieldset>
      <legend class="sr-only">{{ name }}</legend>
      <template v-if="name === 'Memory' && slug === 'laptop13pro-diy-intel-ultra-3'">
        <p>LPCAMM2 memory runs at up to 6800 MT/s with the Core™ Ultra 5 325 and 7467 MT/s with the Ultra X7 358H or X9 388H.</p>
        <b>Available</b>
      </template>
      <p v-if="name === 'Memory' && slug === 'laptop12-diy-intel-13gen'">Memory runs at DDR5-5200 speed on this laptop.</p>
      <p v-if="name === 'Power Adapter' && items.some(item => item.label.includes('100W')) && slug.startsWith('laptop16')">
        We recommend at least 100W with the Expansion Bay Shell and 240W with a Graphics Module.
      </p>
      <b v-if="name === 'Bezel' && slug.startsWith('laptop13pro')">Available Colors</b>
      <b v-if="keyboard && slug === 'laptop12-diy-intel-series3'">Available Languages</b>
      <div v-if="split" class="layouts">
        <p>Choose how to arrange the keyboard on your Framework Laptop 16.</p>
        <p><b>Fixed layout</b><br>The one-piece keyboard sits in the center. It comes in US English and takes the full width of the deck.</p>
        <p><b>Flexible layout</b><br>Put your keyboard on the left, right or in the center. Choose two spacers or a medium input module to fill the rest of the row.</p>
      </div>
      <div class="items">
        <template v-for="(item, index) in visible" :key="item.label">
          <b v-if="split && index < 2">{{ index ? 'Flexible Layout' : 'Fixed Layout' }}</b>
          <HardwareChoice
            :name="name" :option="item" :region="region" :checked="item.label === chosen?.label"
            :locked="locked" :history="calendar(item)" @choose="$emit('select', item)" @notify="$emit('notify', item.label)"
          >
            <template v-if="shell && item.label === chosen?.label && item.label.startsWith('Graphics Module')" #default>
              <label class="shell">
                <input type="checkbox" :checked="build.extras.includes(shell.items[0].slug)"
                  @change="$emit('shell', ($event.target as HTMLInputElement).checked)">
                Add Expansion Bay Shell
                <span>+<PriceText :amount="shell.price" :region="region" /></span>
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
fieldset > b, .items > b { display: block; padding: 16px 16px 0; }
fieldset > p, .layouts { padding: 20px; }
.layouts p + p { margin-top: 16px; }
.show {
  display: flex; padding: 12px 0; width: 100%; gap: 4px; align-items: center; justify-content: center;
  font-weight: 600; color: #476766; text-decoration: underline; text-underline-offset: 4px;
}
.shell { position: relative; display: flex; align-items: center; gap: 8px; padding: 16px 0 0; font-weight: 600; cursor: pointer; }
.shell span { margin-left: auto; font-weight: 400; white-space: nowrap; }
input { accent-color: #e56a3e; height: 20px; width: 20px; margin: 0; }
@media (max-width: 1023px) {
  fieldset > p, .layouts { font-size: .875rem; line-height: 20px; padding: 16px; }
}
</style>
