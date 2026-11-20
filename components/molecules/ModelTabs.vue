<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const props = defineProps<{ model: ComputerModel; active: string; selected?: string }>()
const emit = defineEmits<{ select: [tab: string] }>()
const tabs = ref<HTMLElement>()
const names: Record<string, string> = {
  overview: 'Overview', specs: 'Specs', 'upgrade-to-pro': 'Upgrade to Pro',
  linux: 'Linux', gaming: 'Gaming', 'downloads-and-guides': 'Downloads and guides',
  'whats-new': 'Upgrades', upgrades: 'Upgrades', modules: 'Modules',
}

function linkTo(tab: string) {
  const query = new URLSearchParams({ tab })
  if (props.selected) query.set('slug', props.selected)
  return '/' + props.model.slug + '?' + query
}

function select(event: MouseEvent, tab: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
  event.preventDefault()
  emit('select', tab)
}

function reveal() {
  const box = tabs.value
  const link = box?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!box || !link) return
  const left = link.offsetLeft
  const right = left + link.offsetWidth
  if (left < box.scrollLeft + 16 || right > box.scrollLeft + box.clientWidth - 16) {
    box.scrollLeft = left - (box.clientWidth - link.offsetWidth) / 2
  }
}

onMounted(reveal)
watch(() => props.active, reveal, { flush: 'post' })
</script>

<template>
  <nav :aria-label="model.name">
    <div ref="tabs" class="tabs">
      <a v-for="tab in model.tabs" :key="tab" :href="linkTo(tab)"
        :aria-current="active === tab ? 'page' : undefined" @click="select($event, tab)">
        {{ names[tab] }}
      </a>
    </div>
    <slot />
  </nav>
</template>

<style scoped>
nav { background: var(--wash); display: flex; justify-content: space-between; align-items: center; position: sticky; top: var(--nav-height); z-index: 20; border-bottom: 1px solid #d5d5d5; }
.tabs { position: relative; min-width: 0; display: flex; gap: 32px; padding: 0 var(--gutter); white-space: nowrap; overflow-x: auto; scrollbar-width: none; }
.tabs a { display: grid; place-items: center; text-decoration: none; font-weight: 500; min-height: 56px; }
.tabs a:focus-visible { outline-offset: -3px; }
.tabs a:hover, [aria-current] { box-shadow: inset 0 -6px #eb6534; }
@media (min-width: 1024px) {
  .tabs a { min-height: 88px; }
}
</style>
