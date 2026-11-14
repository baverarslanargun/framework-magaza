<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  side?: 'left' | 'right' | 'center'
  wide?: boolean
}>(), { side: 'center' })
const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLDialogElement>()
const titleId = useId()

onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => dialog.value?.close())

function outside(event: MouseEvent) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog
    ref="dialog"
    :class="[side, { wide }]"
    :aria-labelledby="titleId"
    @click="outside"
    @cancel.prevent="emit('close')"
  >
    <div class="sheet">
      <div class="panel-top">
        <h2 :id="titleId">{{ title }}</h2>
        <IconButton icon="close" label="Close" @click="emit('close')" />
      </div>
      <div class="panel-body"><slot /></div>
      <div v-if="$slots.footer" class="panel-footer"><slot name="footer" /></div>
    </div>
  </dialog>
</template>

<style scoped>
:global(html:has(dialog[open])) { overflow: hidden; }
dialog {
  color: var(--ink);
  padding: 0;
  border: none;
  width: min(460px, 100%);
  max-width: 100%;
  max-height: 100dvh;
  background: white;
}
dialog::backdrop { background: rgb(0 0 0 / 46%); }
dialog.wide { width: min(880px, 100%); }
.center { width: min(480px, 100% - 32px); border-radius: 12px; }
.center.wide { width: min(var(--panel-width, 880px), 100% - 32px); }
.left { margin: 0 auto 0 0; }
.right { margin: 0 0 0 auto; }
.mobile-nav { width: min(460px, 80vw); }
.mobile-nav .panel-top { justify-content: flex-start; padding: 12px 24px; }
.mobile-nav .panel-top h2 { position: absolute; clip-path: inset(50%); height: 1px; width: 1px; overflow: hidden; }
.mobile-nav .panel-body { padding: 18px 32px 32px; }
.left, .right { height: 100dvh; }
.sheet { display: flex; flex-direction: column; height: 100%; max-height: 100dvh; }
.center .sheet { height: auto; max-height: min(92dvh, 100dvh - 32px); }
.panel-top { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px 12px 24px; }
.panel-top h2 { font-size: var(--panel-title, 1.5rem); }
.panel-body { padding: 12px 24px 24px; overflow-y: auto; overscroll-behavior: contain; flex: 1 1 auto; }
.panel-footer { border-top: 1px solid var(--line); padding: 20px 24px max(20px, env(safe-area-inset-bottom)); }
@media (max-width: 640px) {
  .center.wide { width: 100%; margin: auto 0 0; border-radius: 16px 16px 0 0; --from: 0; --rise: 40px; }
  .panel-top { gap: 12px; }
  .panel-top h2 { font-size: 1.25rem; }
}
@media (prefers-reduced-motion: no-preference) {
  dialog[open] { animation: enter .2s ease-out; }
  .left { --from: -40px; }
  .right { --from: 40px; }
  @keyframes enter { from { opacity: 0; transform: translate(var(--from, 0), var(--rise, 0)); } }
}
</style>
