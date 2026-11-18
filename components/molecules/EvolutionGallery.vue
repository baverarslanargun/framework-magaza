<script setup lang="ts">
import type { ExploreCard } from '~/types/model'

const props = defineProps<{ cards: ExploreCard[] }>()
const index = ref(0)
const current = computed(() => props.cards[index.value])
const start = ref(0)

function move(step: number) {
  const count = props.cards.length
  index.value = (index.value + step + count) % count
}

function swipe(event: TouchEvent) {
  const distance = event.changedTouches[0].clientX - start.value
  if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1)
}
</script>

<template>
  <div
    class="gallery" role="region" aria-label="Laptop 13 evolution"
    @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)"
    @touchstart.passive="start = $event.touches[0].clientX" @touchend.passive="swipe"
  >
    <img :src="current.image" :alt="current.title">
    <div aria-live="polite">
      <h3>{{ current.title }}</h3>
      <p>{{ current.body }}</p>
    </div>
    <div class="row">
      <button aria-label="Previous upgrade" @click="move(-1)"><AppIcon name="chevron_left" /></button>
      <span>{{ index + 1 }} / {{ cards.length }}</span>
      <button aria-label="Next upgrade" @click="move(1)"><AppIcon name="chevron_right" /></button>
    </div>
  </div>
</template>

<style scoped>
.gallery { display: grid; justify-items: center; gap: 20px; text-align: center; width: 100%; }
.gallery img { width: 100%; height: clamp(210px, 35vw, 420px); object-fit: contain; }
h3 { margin-bottom: 8px; }
p { max-width: 62ch; min-height: 3em; }
button { border: 1px solid currentColor; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; }
.row { gap: 20px; }
</style>
