<script setup lang="ts">
import type { BundlePart, HardwareOption, LaptopKit, SavedBuild, Version } from '~/types/configurator'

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
const separateBay = props.version.slug.endsWith('-7040')
const custom = ['Bezel', 'Touchpad', 'Keyboard', 'Input Modules']
if (!props.version.slug.startsWith('laptop16') || separateBay) custom.push('Power Adapter')
if (separateBay) custom.push('Power Adapter Region')

function sectionTitle(name: string) {
  if (separateBay && name === 'Expansion Bay Module') return 'Expansion Bay System'
  if (custom.includes(name)) return 'Customization'
  return 'Configuration'
}

const sections = computed(() => ['Configuration', 'Expansion Bay System', 'Customization'].map(title => ({
  title, groups: groups.value.filter(group => !spacerNames.includes(group.name) && sectionTitle(group.name) === title),
})).filter(section => section.groups.length))
const locked = ref<string[]>([])
const form = ref<HTMLElement>()
const attempted = ref(false)
const nativeColors = ref(false)
const expanded = ref<string[]>([])

function open(name: string) {
  if (name && !expanded.value.includes(name)) expanded.value.push(name)
}

function initialSteps() {
  locked.value = lockedSteps(props.version, quote.value.missing)
  expanded.value = []
  attempted.value = false
  nativeColors.value = false
  if (groups.value.some(group => group.name === 'Color')) open('Color')
  open('System')
  open(quote.value.missing[0])
}

function toggle(name: string) {
  if (expanded.value.includes(name)) expanded.value = expanded.value.filter(item => item !== name)
  else open(name)
}

function advance(build: SavedBuild, name: string, preview?: string) {
  emit('update', build)
  if (preview !== undefined) emit('preview', name, preview)
  const { missing } = laptopQuote(props.version, build)
  locked.value = lockedSteps(props.version, missing, locked.value)
  const next = missing[0] ?? 'Expansion Cards'
  if (next !== name) open(next)
  if (name === 'Keyboard' && showModules(props.version, build)) open('Input Modules')
}

function choose(group: string, item: HardwareOption) {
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

function validate(go = false) {
  attempted.value = true
  const name = quote.value.missing[0]
  if (!name || !go) return
  if (name === 'Expansion Cards') nativeColors.value = true
  open(name)
  nextTick(() => {
    const section = form.value?.querySelector<HTMLElement>('[data-option="' + name + '"]')
    section?.querySelector('button')?.focus({ preventScroll: true })
    section?.scrollIntoView({ block: 'start' })
  })
}

let observer: IntersectionObserver | undefined
const inView = new Set<Element>()
let active = ''

function observeOptions() {
  observer?.disconnect()
  inView.clear()
  const sections = form.value?.querySelectorAll<HTMLElement>('[data-option]')
  if (!sections) return
  // Uzun bir bölümün son satırı görünürken galeri bir sonraki adıma geçmez.
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) inView.add(entry.target)
      else inView.delete(entry.target)
    }
    const first = Array.from(sections).find(el => inView.has(el) && expanded.value.includes(el.dataset.option ?? ''))
    const name = first?.dataset.option
    if (!name || name === active) return
    active = name
    emit('preview', name)
  }, { threshold: 0.5 })
  sections.forEach(section => observer?.observe(section))
}

onMounted(observeOptions)
watch(modules, observeOptions, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())
initialSteps()
defineExpose({ validate, selectSystem, initialSteps })
</script>

<template>
  <div ref="form">
    <section v-for="section in sections" :key="section.title">
      <div class="row heading">
        <h2>{{ section.title }}</h2>
        <AppButton v-if="section.title === 'Configuration' && version.comparison" variant="outline" @click="emit('compare')">Compare</AppButton>
      </div>
      <LaptopHardware
        v-for="group in section.groups" :key="group.name" :group="group" :version="version" :build="build"
        :open="expanded.includes(group.name)" :locked="locked.includes(group.name)" :invalid="attempted && quote.missing.includes(group.name)"
        @toggle="toggle(group.name)" @help="emit('help', group.name)" @select="choose"
        @notify="emit('notify', $event)" @shell="shell"
      />
    </section>
    <LaptopParts
      v-for="name in modules ? ['Input Modules', 'Expansion Cards'] : ['Expansion Cards']" :key="name"
      :kit="kit" :version="version" :build="build" :modules="name === 'Input Modules'" :native-colors="nativeColors"
      :open="expanded.includes(name)" :locked="locked.includes(name)" :invalid="attempted && quote.missing.includes(name)"
      @toggle="toggle(name)" @help="emit('help', name)" @details="emit('details', $event)"
      @update="(extras, preview) => updateParts(name, extras, preview)"
    />
  </div>
</template>

<style scoped>
section { margin-top: 64px; }
h2 { font-size: 1.5rem; line-height: 32px; }
section + section { margin-top: 24px; }
.heading { justify-content: space-between; margin-bottom: 16px; }
.heading .btn { border: 1px solid; box-shadow: none; }
@media (min-width: 1024px) {
  section + section { margin-top: 40px; }
  h2 { font-size: 1.875rem; line-height: 36px; }
  .heading { margin-bottom: 24px; }
}
</style>
