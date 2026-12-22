<script setup lang="ts">
defineProps<{ images: string[]; title: string; compact?: boolean; captions?: string[]; full?: boolean }>()
const selected = ref(0)
const zoom = ref(false)
</script>

<template>
  <div class="gallery" :class="{ compact, full }">
    <img v-if="full" class="large" :src="images[selected]" :alt="captions?.[selected] || title" width="1440" height="1759">
    <button v-else class="main-image" :aria-label="'Enlarge ' + title" @click="zoom = true">
      <img :src="images[selected]" :alt="title" width="1056" height="1290">
    </button>
    <div v-if="images.length > 1" class="thumbs">
      <button
        v-for="(image, index) in images"
        :key="image"
        :aria-label="captions?.[index] || 'Show photo ' + (index + 1)"
        :aria-pressed="index === selected"
        @click="selected = index"
      >
        <img :src="image" alt="" width="96" height="96">
      </button>
    </div>
    <PanelShell v-if="zoom" :title="title" wide @close="zoom = false">
      <img class="enlarged" :src="images[selected]" :alt="title">
    </PanelShell>
  </div>
</template>

<style scoped>
.gallery { display: flex; align-items: start; gap: 12px; min-width: 0; }
.main-image { width: 100%; background: white; border-radius: 8px; overflow: hidden; cursor: zoom-in; }
.main-image img { width: 100%; aspect-ratio: 1056 / 1290; object-fit: contain; }
.thumbs { display: flex; order: -1; flex-direction: column; flex: none; gap: 12px; }
.thumbs button { width: 96px; border-radius: 8px; overflow: hidden; background: white; }
.thumbs img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.thumbs button[aria-pressed="true"] { outline: 2px solid currentColor; outline-offset: 2px; }
.thumbs button:focus-visible { outline: 3px solid var(--blue); outline-offset: 2px; }
.enlarged { margin: auto; width: min(100%, 800px); }
.compact { flex-direction: column; }
.compact .thumbs { order: 0; flex-direction: row; flex-wrap: wrap; }
.compact .thumbs button { width: 56px; }
@media (max-width: 900px) {
  .gallery { flex-direction: column; }
  .thumbs { order: 0; flex-direction: row; flex-wrap: wrap; }
  .thumbs button { width: 64px; }
  .thumbs { gap: 16px; padding-inline: 4px; }
  .gallery:not(.compact) { gap: 20px; margin-bottom: 20px; }
}
.full .large { width: 100%; aspect-ratio: 1440 / 1759; border-radius: 8px; object-fit: cover; background: white; }
.full .thumbs { gap: 16px; padding: 4px; }
.full .thumbs button { flex: none; }
@media (width >= 1024px) {
  .gallery.full { display: grid; grid-template-columns: subgrid; grid-column: 1 / 8; column-gap: inherit; }
  .full .large { grid-column: 3 / 8; grid-row: 1; }
  .full .thumbs { grid-column: 1 / 3; grid-row: 1; width: 120px; justify-self: center; }
}
@media (width >= 1280px) {
  .gallery.full { grid-column: 2 / 8; }
  .full .large { grid-column: 2 / 7; }
  .full .thumbs { grid-column: 1; justify-self: start; width: auto; }
}
@media (width < 1024px) {
  .gallery.full { flex-direction: column; gap: 16px; margin-bottom: 40px; }
  .full .thumbs { order: 0; flex-direction: row; flex-wrap: nowrap; overflow-x: auto; max-width: 100%; }
  .full .thumbs button { width: 64px; }
}
@media (width < 768px) {
  .full .thumbs { max-width: calc(100% + 24px); margin-right: -24px; }
}
@media (768px <= width < 1024px) {
  .full .thumbs button { width: 80px; }
}
</style>
