<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const route = useRoute()
let timer: ReturnType<typeof setTimeout>

watch(() => route.fullPath, () => ui.close())
watch(() => ui.message, (message) => {
  clearTimeout(timer)
  if (message) timer = setTimeout(() => { ui.message = '' }, 5000)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <MiniCart v-if="ui.panel === 'cart'" />
  <QuickView v-if="ui.panel === 'preview'" />
  <PanelShell v-if="ui.panel === 'login'" title="Sign in" @close="ui.close">
    <AccountForm mode="login" modal />
  </PanelShell>
  <div role="status" aria-live="polite">
    <div v-if="ui.message" class="toast">
      <span>{{ ui.message }}</span>
      <IconButton label="Dismiss notification" icon="close" @click="ui.message = ''" />
    </div>
  </div>
</template>

<style scoped>
.toast {
  position: fixed;
  top: calc(var(--nav-height) + 16px);
  right: var(--gutter);
  z-index: 80;
  max-width: min(448px, 100% - 2 * var(--gutter));
  background: var(--ink);
  color: white;
  padding: 8px 8px 8px 20px;
  border-radius: 8px;
  display: flex;
  gap: 20px;
  align-items: center;
}
</style>
