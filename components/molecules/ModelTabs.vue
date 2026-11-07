<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

defineProps<{ model: ComputerModel; active: string }>()
const names: Record<string, string> = {
  overview: 'Overview', specs: 'Specs', 'upgrade-to-pro': 'Upgrade to Pro',
  linux: 'Linux', gaming: 'Gaming', 'downloads-and-guides': 'Downloads and guides',
  'whats-new': 'Upgrades', upgrades: 'Upgrades', modules: 'Modules',
}
</script>

<template>
  <nav :aria-label="model.name">
    <div class="tabs">
      <NuxtLink
        v-for="tab in model.tabs" :key="tab"
        :to="'/' + model.slug + (tab === 'overview' ? '' : '?tab=' + tab)"
        :aria-current="active === tab ? 'page' : undefined"
        :class="{ current: active === tab }"
      >
        {{ names[tab] }}
      </NuxtLink>
    </div>
    <NuxtLink v-if="model.slug !== 'keyboard'" class="btn" :to="'/configure/' + model.slug">Configure now</NuxtLink>
  </nav>
</template>

<style scoped>
nav { background: var(--wash); display: flex; justify-content: space-between; align-items: center; position: sticky; top: var(--nav-height); z-index: 20; border-bottom: 1px solid #d5d5d5; }
.tabs { display: flex; gap: 32px; padding: 0 var(--gutter); white-space: nowrap; overflow-x: auto; scrollbar-width: none; }
.tabs a { display: grid; place-items: center; text-decoration: none; font-weight: 500; min-height: 56px; }
.tabs a:focus-visible { outline-offset: -3px; }
.tabs a:hover, .current { box-shadow: inset 0 -6px #eb6534; }
.btn { display: none; margin-right: 40px; }
@media (min-width: 1024px) {
  .tabs a { min-height: 88px; }
  .btn { display: inline-flex; }
}
</style>
