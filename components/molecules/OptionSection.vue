<script setup lang="ts">
import type { Dispatch } from '~/types/configurator'
import type { Region } from '~/types/region'

defineProps<{
  name: string
  summary?: string
  amount?: number
  region: Region
  dispatch?: Dispatch
  moduleWidth?: number
  open: boolean
  complete?: boolean
  optional?: boolean
  invalid?: boolean
  hasHelp?: boolean
  locked?: boolean
}>()
defineEmits<{ toggle: []; help: [] }>()
const id = useId()
</script>

<template>
  <div :id="name.toLowerCase().replaceAll(' ', '-')" class="option-section" :class="{ invalid, complete, locked }" :data-option="name">
    <div class="title">
      <h3>
        <button type="button" class="toggle" :class="{ modules: moduleWidth !== undefined }" :aria-expanded="open" :aria-controls="id" @click="$emit('toggle')">
          <span>
            <AppIcon v-if="complete" class="state" :class="{ optional }" name="check_circle" />
            <AppIcon v-else-if="invalid" class="state" name="error_outline" />
            <b>{{ name }}</b>
            <span class="summary" :class="{ picked: (complete && !summary?.startsWith('Choose')) || !!moduleWidth }">
              {{ summary || 'Choose an option' }}<template v-if="amount">&nbsp;&nbsp;<PriceText :region="region" :amount="amount" /></template>
            </span>
            <span v-if="dispatch" class="batch"><b>{{ dispatch.batch }}</b> {{ dispatch.ships }}</span>
          </span>
          <span v-if="moduleWidth !== undefined" class="meter" aria-hidden="true">
            <i v-for="slot in 2" :key="slot" :class="{ filled: moduleWidth >= slot }" />
          </span>
          <AppIcon :name="open ? 'expand_less' : 'expand_more'" />
        </button>
      </h3>
      <button v-if="hasHelp" class="faq" :aria-label="'FAQ, ' + name" aria-haspopup="dialog" @click="$emit('help')">FAQ</button>
    </div>
    <div v-show="open" :id="id" class="content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.option-section { border-top: 1px solid #c2bebc; scroll-margin-top: var(--gallery-offset, 25dvh); }
.title, .toggle > span:first-child { position: relative; }
.toggle {
  display: flex; width: 100%; padding: 12px 12px 12px 24px; align-items: center;
  justify-content: space-between; gap: 12px; font-size: 1rem; line-height: 24px;
}
.toggle > span:first-child { padding-right: 32px; }
.toggle.modules { position: relative; padding-bottom: 21px; }
.modules > .icon { transform: translateY(4px); }
.meter {
  position: absolute; left: 24px; right: 12px; bottom: 12px; height: 6px; border-radius: 6px;
  overflow: hidden; display: flex; border: 1px solid #c2bebc;
}
.meter i { flex: 1; }
.meter i + i { border-left: 1px solid #c2bebc; }
.meter .filled { background: #c2bebc; }
.complete .meter, .complete .meter i { background: #0e63ec; border-color: #0e63ec; }
.toggle .summary.picked { color: #1f1f1f; }
.toggle b { display: block; font-weight: 600; }
.toggle .summary { display: block; font-size: .875rem; line-height: 20px; font-weight: 400; color: #656565; }
.batch { display: flex; gap: 8px; align-items: center; margin-top: 12px; font-size: .75rem; line-height: 16px; }
.batch::before { content: ''; width: 8px; height: 8px; background: var(--choice-color, #eb6b3e); border-radius: 50%; }
.state { position: absolute; left: -32px; top: 2px; color: #1169e6; }
.complete .state:not(.optional) { background: #1169e6; color: white; border-radius: 50%; width: 20px; height: 20px; top: 4px; left: -30px; font-size: 0 !important; }
.complete .state:not(.optional)::before {
  content: ''; display: block; width: 12px; height: 6px; margin: 5px auto;
  transform: rotate(-45deg); border: solid white; border-width: 0 0 2px 2px;
}
.invalid .summary, .invalid .state { color: #ba2015; font-weight: 500; }
.faq {
  position: absolute; top: 50%; transform: translateY(-50%); right: 36px; width: 44px; height: 44px;
  font-size: .875rem; line-height: 20px; text-align: center; color: #476766; font-weight: 600;
  text-decoration: underline; text-underline-offset: 5px;
}
.locked:not(.complete) .toggle { color: #686666; }
.content { box-shadow: inset 0 6px 6px -8px #0005; padding-bottom: 24px; }
@media (min-width: 768px) {
  .toggle { padding: 20px; }
  .toggle.modules { padding-bottom: 29px; }
  .meter { inset: auto 20px 20px; }
  .faq { right: 44px; }
}
@media (min-width: 1024px) {
  .toggle { font-size: 1.25rem; line-height: 28px; }
  .batch { margin-top: 8px; font-size: 1rem; line-height: 24px; }
  .title:has(.toggle[aria-expanded=true]) {
    position: sticky; top: calc(var(--bar) + var(--gallery-offset, 25dvh)); z-index: 3; background: white; box-shadow: 0 10px 5px -10px #0002;
  }
  .content { box-shadow: none; }
}
@media (min-width: 1280px) {
  .option-section { scroll-margin-top: 16px; }
  .title:has(.toggle[aria-expanded=true]) { top: 16px; }
}
</style>
