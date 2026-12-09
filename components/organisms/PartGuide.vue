<script setup lang="ts">
defineProps<{ name: string; description: string; image: string }>()
defineEmits<{ close: [] }>()
</script>

<template>
  <PanelShell shopping class="part-guide" :title="name" @close="$emit('close')">
    <template #illustration>
      <img :src="image" :alt="name" width="448">
    </template>
    <p>{{ description }}</p>
    <AppButton @click="$emit('close')">Close</AppButton>
  </PanelShell>
</template>

<style scoped>
dialog.part-guide.center :deep(.sheet) { padding: 0; position: relative; scrollbar-width: auto; }
dialog.part-guide :deep(.panel-top) { padding: 40px 24px 0; }
dialog.part-guide :deep(.panel-heading h2) { font-size: 1.125rem; line-height: 28px; }
dialog.part-guide :deep(.panel-body) { padding: 8px 24px 40px; }
dialog.part-guide :deep(.panel-top > button) {
  position: absolute; top: 20px; right: 20px; border-radius: 50%; width: 40px; height: 40px;
  background: rgb(255 255 255 / 60%); backdrop-filter: blur(6px);
}
dialog.part-guide :deep(.panel-top > button:hover) { background: white; }
img { display: block; width: 100%; height: auto; }
p { line-height: 1.78; }
.btn { min-height: 40px; padding: 8px 24px; margin-top: 24px; }
@media (min-width: 1024px) {
  dialog.part-guide.center { width: 896px; }
  dialog.part-guide.center :deep(.sheet) {
    display: grid; grid-template-columns: repeat(2, 1fr);
    grid-template-rows: minmax(56px, 1fr) auto auto minmax(56px, 1fr);
  }
  img { grid-area: 1 / 2 / -1 / 3; align-self: center; }
  dialog.part-guide :deep(.panel-top) { grid-row: 2; padding: 0 56px; }
  dialog.part-guide :deep(.panel-heading h2) { font-size: 1.5rem; line-height: 32px; }
  dialog.part-guide :deep(.panel-body) { grid-row: 3; padding: 20px 56px 0; }
}
</style>
