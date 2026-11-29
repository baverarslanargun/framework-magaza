<script setup lang="ts">
import type { Configurator, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{ data: Configurator; build: SavedBuild; mode: 'save' | 'compare' }>()
const emit = defineEmits<{ close: []; restore: [saved: SavedBuild]; select: [version: Version]; chooseSystem: [label: string] }>()
const { region } = useRegion()
const current = computed(() => startingVersion(props.data, props.build.slug))
const comparison = computed(() => current.value.comparison)
const systems = computed(() => current.value.groups.find(item => item.name === 'System')?.options ?? [])
const columns = ref([0, 1, 2].slice(0, systems.value.length))
const key = 'configuration:' + props.data.model.slug
const saved = ref<SavedBuild>()
const toast = useToast()
const dataError = ref('')
const savedPrice = computed(() => saved.value && priceBuild(props.data, saved.value)?.total)

onMounted(() => {
  if (props.mode !== 'save') return
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return
    const item = JSON.parse(raw) as SavedBuild
    if (Array.isArray(item.extras) && priceBuild(props.data, item)) saved.value = item
    else dataError.value = 'Your saved parts are no longer available. Save a new configuration.'
  } catch {
    dataError.value = 'The saved configuration couldn’t be read. Save your selections again.'
  }
})

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(props.build))
    toast('Configuration saved on this device.')
    emit('close')
  } catch {
    dataError.value = 'Allow storage for this site and try saving again.'
  }
}

function feature(item: Version, name: string) {
  return item.groups.find(group => group.name === name)?.options.map(option => option.label).join(', ')
}
</script>

<template>
  <PanelShell v-if="mode === 'save'" title="Save configuration" @close="$emit('close')">
    <div class="stack">
      <p>Save one {{ data.model.name }} configuration in this browser. You can reopen it from this menu.</p>
      <p v-if="dataError" role="alert">{{ dataError }}</p>
      <template v-if="saved && savedPrice">
        <h3>Saved on this device</h3>
        <p>{{ saved.choices.System }}<br><PriceText :amount="savedPrice" :region="region" cents /></p>
        <AppButton variant="outline" @click="$emit('restore', saved)">Load saved configuration</AppButton>
      </template>
      <AppButton @click="save">{{ saved ? 'Replace saved configuration' : 'Save on this device' }}</AppButton>
    </div>
  </PanelShell>
  <PanelShell v-else-if="comparison?.models && comparison.image" :title="comparison.title" shopping :cover="comparison.image" @close="$emit('close')">
    <LaptopComparison :comparison="comparison" :region="region" />
  </PanelShell>
  <PanelShell v-else-if="comparison && systems.length" :title="comparison.title" class="systems" wide @close="$emit('close')">
    <div class="compare">
      <table>
        <caption class="sr-only">{{ comparison.title }}</caption>
        <thead>
          <tr>
            <th scope="col">System</th>
            <th v-for="(_, column) in columns" :key="column" scope="col">
              <select v-model="columns[column]" :aria-label="'System ' + (column + 1)">
                <option v-for="(label, index) in comparison.options" :key="label" :value="index">{{ label }}</option>
              </select>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Starting at</th>
            <td v-for="(index, column) in columns" :key="column">
              <p>{{ current.product.title }}</p>
              <strong><PriceText :amount="current.product.price + systems[index].price" :region="region" cents /></strong>
              <AppButton variant="outline" :disabled="systems[index].label === build.choices.System" @click="$emit('chooseSystem', systems[index].label)">
                {{ systems[index].label === build.choices.System ? 'Selected' : 'Select' }}
              </AppButton>
            </td>
          </tr>
          <tr v-for="row in comparison.rows" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td v-for="(index, column) in columns" :key="column">{{ row.values[index] || 'N/A' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </PanelShell>
  <PanelShell v-else title="Compare systems" wide @close="$emit('close')">
    <div class="versions">
      <article v-for="item in data.versions" :key="item.slug" class="stack">
        <h3>{{ item.product.title }}</h3>
        <p>{{ feature(item, 'System') }}</p>
        <p>{{ item.slug.includes('-diy-') ? 'Choose your own memory, storage and OS.' : 'Assembled and ready to use.' }}</p>
        <span>Starting at <PriceText :amount="item.product.price" :region="region" /></span>
        <AppButton variant="outline" :disabled="item.slug === build.slug" @click="$emit('select', item)">
          {{ item.slug === build.slug ? 'Selected' : 'Select this edition' }}
        </AppButton>
      </article>
    </div>
  </PanelShell>
</template>

<style scoped>
.systems { --panel-width: 1024px; --panel-title: clamp(1.25rem, 3.5vw, 3rem); }
.compare { overflow: auto; max-height: 72dvh; }
table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: .875rem; }
thead { position: sticky; top: 0; background: white; z-index: 1; }
th, td { padding: 18px 10px; text-align: left; vertical-align: top; border-bottom: 1px solid #ccc; white-space: pre-line; overflow-wrap: anywhere; }
th:first-child { width: 18%; min-width: 90px; }
select { padding: 8px; width: 100%; min-width: 145px; max-width: 185px; border-radius: 8px; border: 1px solid #888; background: white; }
td strong { display: block; margin-block: 14px; }
@media (max-width: 719px) {
  th:first-child { min-width: 74px; }
  td, th { font-size: .75rem; padding: 12px 5px; }
  select { min-width: 112px; max-width: 120px; padding: 8px 4px; }
  tr > :nth-child(4) { display: none; }
}
.versions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; }
article { padding: 20px; border: 1px solid #ccc; border-radius: 12px; }
article button { margin-top: auto; }
[role="alert"] { color: var(--error); }
</style>
