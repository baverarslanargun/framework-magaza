<script setup lang="ts">
import type { ConfigurationSlide } from '~/types/configurator'

const props = defineProps<{
  images: string[]
  title: string
  compact?: boolean
  slides?: ConfigurationSlide[]
  color?: string
  group?: string
  preview?: string
}>()
const items = computed<ConfigurationSlide[]>(() => {
  if (!props.slides?.length) return props.images.map(src => ({ src }))
  return props.slides.filter(slide => !slide.color || slide.color === props.color)
})
const current = ref(0)
const custom = ref<ConfigurationSlide>()
const slide = computed(() => custom.value ?? items.value[current.value] ?? items.value[0])
const clip = ref<HTMLVideoElement>()
const playing = ref(false)
let startX = 0

function go(index: number) {
  custom.value = undefined
  current.value = (index + items.value.length) % items.value.length
}

function swipe(event: TouchEvent) {
  const offset = event.changedTouches[0].clientX - startX
  if (!custom.value && Math.abs(offset) > 48) go(current.value + (offset < 0 ? 1 : -1))
}

function togglePlayback() {
  const video = clip.value
  if (!video) return
  if (video.paused) video.play().catch(() => { playing.value = false })
  else video.pause()
}

watch(() => props.color, () => go(0))
watch([() => props.group, () => props.preview], ([group, preview]) => {
  if (preview) {
    custom.value = { src: preview, section: group }
    return
  }
  if (!group) return go(0)
  const index = items.value.map(item => item.section).lastIndexOf(group)
  if (index >= 0) go(index)
  else custom.value = undefined
})
watch(clip, (video) => {
  playing.value = false
  if (video && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.play().catch(() => { playing.value = false })
  }
})
</script>

<template>
  <section
    v-if="slide" :class="{ compact, detail: !!custom }" aria-label="Configuration photos" aria-roledescription="carousel"
    @keydown.left.prevent="!custom && go(current - 1)" @keydown.right.prevent="!custom && go(current + 1)"
    @touchstart.passive="startX = $event.touches[0].clientX" @touchend.passive="swipe"
  >
    <template v-if="slide.src.endsWith('.mp4')">
      <video :key="slide.src" ref="clip" :src="slide.src" :poster="slide.poster" :aria-label="title + ' assembly'" muted :loop="slide.loop" playsinline
        @play="playing = true" @pause="playing = false" @ended="playing = false" />
      <button class="play" :aria-label="playing ? 'Pause video' : 'Play video'" @click="togglePlayback">
        <AppIcon :name="playing ? 'pause' : 'play_arrow'" />
      </button>
    </template>
    <img v-else :src="slide.src" :alt="title + ', ' + (custom ? custom.section : 'photo ' + (current + 1))" fetchpriority="high">
    <template v-if="!custom && items.length > 1">
      <button class="prev" aria-label="Previous slide" @click="go(current - 1)"><AppIcon name="chevron_left" /></button>
      <button class="next" aria-label="Next slide" @click="go(current + 1)"><AppIcon name="chevron_right" /></button>
      <div class="dots" role="group" aria-label="Slide navigation">
        <button v-for="(_, index) in items" :key="index" :aria-label="'Slide ' + (index + 1)"
          :aria-pressed="current === index" @click="go(index)" />
      </div>
      <span class="sr-only" aria-live="polite">{{ current + 1 }} of {{ items.length }}</span>
    </template>
  </section>
</template>

<style scoped>
section {
  position: sticky; top: var(--gallery-top, var(--bar)); z-index: 4; width: 100%; height: 25dvh; min-height: 100px;
  touch-action: pan-y; background: white; overflow: hidden;
}
img, video { height: 100%; width: 100%; position: absolute; object-fit: contain; }
.prev, .next, .play {
  position: absolute; display: grid; place-items: center; border-radius: 50%;
  height: 40px; width: 40px; background: rgb(255 255 255 / 60%); backdrop-filter: blur(6px);
}
.prev, .next { top: calc(50% - 20px); }
.prev { left: 4px; }
.next { right: 4px; }
.play { bottom: 12px; right: 12px; color: white; background: rgb(32 32 32 / 65%); }
.dots { display: none; }
button:focus-visible { outline-offset: -3px; }
@media (width < 1280px) {
  .compact { position: relative; top: auto; }
  .prev, .next { background: transparent; backdrop-filter: none; }
  img { width: 50%; left: 25%; }
  video { width: 100%; }
}
@media (1024px <= width < 1280px) {
  section { transform: translateY(-16px); }
  img, video { left: 0; width: 100%; }
}
@media (width < 1024px) {
  .compact { transform: translateY(-32px); }
}
@media (min-width: 1280px) {
  section { position: relative; top: 0; height: 100dvh; }
  .detail { position: sticky; height: calc(100dvh - 64px); }
  img { object-fit: cover; }
  .prev, .next { top: calc(50dvh - 20px); }
  .play { right: 24px; bottom: 136px; }
  .dots {
    position: absolute; bottom: 80px; left: 50%; transform: translateX(-50%);
    display: flex; padding: 0 5px; border-radius: 24px; background: var(--paper);
  }
  .dots button { width: 30px; height: 40px; display: grid; place-items: center; }
  .dots button::after { content: ''; width: 8px; height: 8px; border-radius: 50%; border: 1px solid #444; }
  .dots button[aria-pressed=true]::after { background: #1f1f1f; }
  .prev:hover, .next:hover { background: white; }
  .dots { background: rgb(250 250 249 / 90%); }
}
</style>
