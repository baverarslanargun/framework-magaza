<script setup lang="ts">
import type { BundlePart, LaptopKit, PricedOption, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{ version: Version; kit: LaptopKit; build: SavedBuild }>()
const emit = defineEmits<{
  update: [build: SavedBuild]
  help: [name: string]
  notify: [label: string]
  details: [part: BundlePart]
  preview: [group: string, image?: string]
  compare: []
}>()
const quote = computed(() => laptopQuote(props.version, props.build))
const groups = computed(() => laptopGroups(props.version, props.build))
const modules = computed(() => showModules(props.version, props.build))
const custom = ['Bezel', 'Touchpad', 'Keyboard']
if (!props.version.slug.startsWith('laptop16')) custom.push('Power Adapter')
const sections = computed(() => [
  { title: 'Configuration', groups: groups.value.filter(group => !custom.includes(group.name)) },
  { title: 'Customization', groups: groups.value.filter(group => custom.includes(group.name)) },
].filter(section => section.groups.length))
const order = computed(() => [
  ...sections.value.flatMap(section => section.groups.map(group => group.name)),
  ...modules.value ? ['Input Modules'] : [],
  'Expansion Cards',
])
const form = ref<HTMLElement>()
const attempted = ref(false)
const expanded = ref<string[]>([])

function open(name: string) {
  if (name && !expanded.value.includes(name)) expanded.value.push(name)
}

function initialSteps() {
  expanded.value = []
  attempted.value = false
  if (groups.value.some(group => group.name === 'Color' && group.options.length > 1)) open('Color')
  open(quote.value.missing[0] ?? 'System')
  if (!props.build.choices.System) open('System')
}

function locked(name: string) {
  if (name === 'System' || name === 'Color') return false
  const first = quote.value.missing[0]
  return !!first && order.value.indexOf(name) > order.value.indexOf(first)
}

function toggle(name: string) {
  if (expanded.value.includes(name)) expanded.value = expanded.value.filter(item => item !== name)
  else {
    open(name)
    emit('preview', name)
  }
}

function advance(build: SavedBuild, name: string, preview?: string) {
  emit('update', build)
  emit('preview', name, preview)
  const missing = laptopQuote(props.version, build).missing
  const index = order.value.indexOf(name)
  const next = order.value.slice(index + 1).find(item => missing.includes(item)) ?? 'Expansion Cards'
  if (index >= 0 && !missing.includes(name)) open(next)
  if (name === 'Keyboard' && showModules(props.version, build)) open('Input Modules')
}

function choose(group: string, item: PricedOption) {
  const { slug, choices, extras } = props.build
  const next = { slug, choices: { ...choices }, extras: [...extras] }
  if (!selectHardware(props.version, next, group, item.label)) return
  advance(next, group, item.preview)
}

function selectSystem(label: string) {
  const group = groups.value.find(row => row.name === 'System')
  if (!group) return
  const item = pricedOptions(props.version, props.build, group).find(option => option.label === label)
  if (item) choose('System', item)
}

function updateParts(name: string, extras: string[], preview?: string) {
  advance({ ...props.build, extras }, name, preview)
}

function shell(include: boolean) {
  const part = props.kit.rows.find(item => item.kind === 'shell')
  if (part) updateParts('Expansion Bay Module', changeCount(props.build.extras, part, Number(include)))
}

function validate() {
  attempted.value = true
  const name = quote.value.missing[0]
  if (!name) return
  open(name)
  nextTick(() => {
    const section = form.value?.querySelector<HTMLElement>('[data-option="' + name + '"]')
    section?.querySelector('button')?.focus({ preventScroll: true })
    section?.scrollIntoView({ block: 'start' })
  })
}

let visibleSection = ''
function followScroll() {
  const elements = form.value?.querySelectorAll<HTMLElement>('[data-option]')
  if (!elements) return
  const center = window.innerHeight * 0.6
  const current = Array.from(elements).find((element) => {
    const rect = element.getBoundingClientRect()
    return rect.top <= center && rect.bottom >= center
  })
  const name = current?.dataset.option ?? ''
  if (name === visibleSection) return
  visibleSection = name
  const group = groups.value.find(item => item.name === name)
  const selected = group?.options.find(item => item.label === props.build.choices[name])
  emit('preview', name, selected?.preview)
}

onMounted(() => window.addEventListener('scroll', followScroll, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', followScroll))
initialSteps()
defineExpose({ validate, selectSystem, initialSteps })
</script>

<template>
  <div ref="form">
    <section v-for="section in sections" :key="section.title">
      <div class="row heading">
        <h2>{{ section.title }}</h2>
        <AppButton v-if="section.title === 'Configuration'" variant="outline" @click="emit('compare')">Compare</AppButton>
      </div>
      <LaptopHardware
        v-for="group in section.groups" :key="group.name" :group="group" :version="version" :build="build"
        :open="expanded.includes(group.name)" :locked="locked(group.name)" :invalid="attempted && quote.missing.includes(group.name)"
        @toggle="toggle(group.name)" @help="emit('help', group.name)" @select="choose(group.name, $event)"
        @notify="emit('notify', $event)" @shell="shell"
      />
    </section>
    <LaptopParts
      v-for="name in modules ? ['Input Modules', 'Expansion Cards'] : ['Expansion Cards']" :key="name"
      :kit="kit" :version="version" :build="build" :modules="name === 'Input Modules'"
      :open="expanded.includes(name)" :locked="locked(name)" :invalid="attempted && quote.missing.includes(name)"
      @toggle="toggle(name)" @help="emit('help', name)" @details="emit('details', $event)"
      @update="(extras, preview) => updateParts(name, extras, preview)"
    />
  </div>
</template>

<style scoped>
section { margin-top: 64px; }
h2 { font-size: 1.5rem; line-height: 32px; }
section + section { margin-top: 40px; }
.heading { justify-content: space-between; margin-bottom: 16px; }
.heading .btn { border: 1px solid; box-shadow: none; }
@media (min-width: 1024px) {
  h2 { font-size: 1.875rem; line-height: 36px; }
  .heading { margin-bottom: 24px; }
}
</style>
