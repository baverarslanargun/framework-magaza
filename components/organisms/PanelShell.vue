<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  side?: 'left' | 'right' | 'center'
  wide?: boolean
  shopping?: boolean
  cover?: string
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
    :class="[side, { wide, shopping, covered: cover }]"
    :aria-labelledby="titleId"
    @click="outside"
    @cancel.prevent="emit('close')"
  >
    <div class="sheet">
      <slot name="illustration" />
      <div class="panel-top">
        <div class="panel-heading" :style="cover ? { backgroundImage: 'url(' + cover + ')' } : undefined">
          <h2 :id="titleId">{{ title }}</h2>
        </div>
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
.mobile-nav { width: calc(100% * 5 / 6); }
:global(html:has(.mobile-nav[open])) { scrollbar-gutter: stable; }
.mobile-nav .sheet { display: block; overflow: auto; overscroll-behavior: contain; }
.mobile-nav .panel-top { justify-content: flex-start; padding: 12px 24px 10px; }
.mobile-nav .panel-heading { position: absolute; clip-path: inset(50%); height: 1px; width: 1px; overflow: hidden; }
.mobile-nav .panel-body { padding: 20px 32px 48px; overflow: visible; }
@media (min-width: 1024px) { .mobile-nav { font-size: .875rem; line-height: 20px; } }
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
.shopping.center {
  width: min(768px, 100% - 32px); max-height: 80dvh; border-radius: 8px; overflow: hidden;
  color: #282524; box-shadow: 0 12px 32px #0002;
}
.shopping.center.covered { width: min(1440px, 80%); }
.shopping.center::backdrop { background: rgb(0 0 0 / 30%); }
.shopping.center .sheet { scrollbar-width: none; display: block; max-height: 80dvh; padding: 48px 52px; overflow: auto; overscroll-behavior: contain; }
.shopping .panel-top { display: block; padding: 0; }
.shopping .panel-top > button { position: absolute; z-index: 3; right: 12px; top: 16px; }
:global(html:has(dialog.shopping[open])) { scrollbar-gutter: stable; }
.shopping .panel-heading h2 { font-size: 1.5rem; line-height: 32px; }
.shopping .panel-body { overflow: visible; padding: 16px 0 0; }
.shopping .panel-footer { border: 0; padding: 24px 0 0; }
.shopping .panel-footer :deep(.btn) { width: 100%; }
.covered .panel-heading { height: 320px; background-size: cover; background-position: left top; border-radius: 16px; }
.covered .panel-heading h2 { padding: 48px 0 0 48px; max-width: 448px; font-size: 3rem; line-height: 60px; }
.covered .panel-body { padding-top: 24px; }
@media (max-width: 1023px) {
  .shopping.center, .shopping.center.covered {
    width: 100%; margin: auto 0 0; border-radius: 32px 32px 0 0; --from: 0; --rise: 40px;
  }
  .shopping.center .sheet { padding-block: 32px; }
  .covered .panel-heading { height: auto; background: none !important; }
  .covered .panel-heading h2 { padding: 0; max-width: none; font-size: 1.875rem; line-height: 32px; }
  .covered .panel-body { padding-top: 16px; }
}
@media (max-width: 360px) {
  .shopping.center .sheet { padding-inline: 24px; }
  .shopping .panel-heading { padding-right: 28px; }
}
@media (prefers-reduced-motion: no-preference) {
  dialog[open] { animation: enter .2s ease-out; }
  .left { --from: -40px; }
  .right { --from: 40px; }
  @keyframes enter { from { opacity: 0; transform: translate(var(--from, 0), var(--rise, 0)); } }
}
</style>
