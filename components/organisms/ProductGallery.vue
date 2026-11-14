<script setup lang="ts">
defineProps<{ images: string[]; title: string; compact?: boolean }>()
const selected = ref(0)
const zoom = ref(false)
</script>

<template>
  <div class="gallery" :class="{ compact }">
    <button class="main-image" :aria-label="'Enlarge ' + title" @click="zoom = true">
      <img :src="images[selected]" :alt="title" width="1056" height="1290">
    </button>
    <div v-if="images.length > 1" class="thumbs">
      <button
        v-for="(image, index) in images"
        :key="image"
        :aria-label="'Show photo ' + (index + 1)"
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
</style>
