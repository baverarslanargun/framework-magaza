<script setup lang="ts">
const props = defineProps<{ images: string[]; title: string }>()
const current = ref(0)
let startX = 0

function step(delta: number) {
  current.value = (current.value + delta + props.images.length) % props.images.length
}

function swipe(event: TouchEvent) {
  const offset = event.changedTouches[0].clientX - startX
  if (Math.abs(offset) > 48) step(offset < 0 ? 1 : -1)
}

watch(() => props.images, () => { current.value = 0 })
</script>

<template>
  <section
    aria-label="Configuration photos"
    aria-roledescription="carousel"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
    @touchstart.passive="startX = $event.touches[0].clientX"
    @touchend.passive="swipe"
  >
    <img :src="images[current]" :alt="title + ', photo ' + (current + 1)" fetchpriority="high">
    <template v-if="images.length > 1">
      <button class="prev" aria-label="Previous photo" @click="step(-1)"><AppIcon name="chevron_left" /></button>
      <button class="next" aria-label="Next photo" @click="step(1)"><AppIcon name="chevron_right" /></button>
      <div class="dots">
        <button
          v-for="(_, index) in images" :key="index"
          :aria-label="'Photo ' + (index + 1)"
          :aria-pressed="current === index"
          @click="current = index"
        />
      </div>
      <span class="sr-only" aria-live="polite">{{ current + 1 }} of {{ images.length }}</span>
    </template>
  </section>
</template>

<style scoped>
section { position: relative; display: grid; place-items: center; height: min(44vw, 325px); touch-action: pan-y; background: white; overflow: hidden; }
img { height: 100%; width: 100%; position: absolute; object-fit: contain; }
.prev, .next { position: absolute; display: grid; place-items: center; border-radius: 50%; height: 40px; width: 40px; background: rgb(255 255 255 / 70%); }
.prev { left: 4px; }
@media (max-width: 767px) {
  section { height: 38vw; }
  img { top: -12vw; height: 50vw; }
  .prev, .next { top: 8vw; }
}
.next { right: 4px; }
div { display: none; }
@media (min-width: 1024px) {
  section { position: sticky; top: var(--bar); height: calc(100dvh - var(--bar)); overflow: hidden; background: var(--wash); }
  img { object-fit: cover; }
  div { position: absolute; bottom: 16px; display: flex; padding: 0 8px; border-radius: 24px; background: var(--paper); }
  .dots button { width: 30px; height: 40px; display: grid; place-items: center; }
  .dots button::after { content: ''; width: 8px; height: 8px; border-radius: 50%; border: 1px solid #555; }
  .dots button[aria-pressed=true]::after { background: black; }
  .prev:hover, .next:hover { background: white; }
}
</style>
