<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import type { Currency } from '~/types/region'

const ui = useUiStore()
const { regions, region, currency, change } = useRegion()

function select(code: Currency) {
  change(code)
  ui.close()
}
</script>

<template>
  <button class="locale" aria-label="Region and currency" @click="ui.open('region')">
    <img v-if="currency === 'EUR'" src="/menu/fr.svg" alt="" width="24" height="17">
    <span v-else>{{ region.flag }}</span>
    {{ currency }}
  </button>
  <PanelShell v-if="ui.panel === 'region'" title="Choose region" @close="ui.close">
    <div class="stack">
      <p class="small">Choose a region to see prices in your currency. This demo uses fixed exchange rates.</p>
      <button v-for="item in regions" :key="item.currency" class="region" @click="select(item.currency)">
        {{ item.flag }} {{ item.country }} ({{ item.currency }})
        <AppIcon v-if="item.currency === currency" name="check" />
      </button>
    </div>
  </PanelShell>
</template>

<style scoped>
.locale { display: flex; align-items: center; gap: 8px; color: var(--ink); border-radius: 24px; background: var(--wash); padding: 8px 12px; margin-left: 10px; }
.region { display: flex; align-items: center; justify-content: space-between; padding-block: 12px; border-bottom: 1px solid #ddd; }
@media (max-width: 1023px) { .locale { display: none; } }
</style>
