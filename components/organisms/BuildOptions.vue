<script setup lang="ts">
import type { Configurator, SavedBuild, Version } from '~/types/configurator'

const props = defineProps<{ data: Configurator; build: SavedBuild; mode: 'save' | 'compare' }>()
const emit = defineEmits<{ close: []; restore: [saved: SavedBuild]; select: [version: Version] }>()
const { region } = useRegion()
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
.versions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; }
article { padding: 20px; border: 1px solid #ccc; border-radius: 12px; }
article button { margin-top: auto; }
[role="alert"] { color: var(--error); }
</style>
