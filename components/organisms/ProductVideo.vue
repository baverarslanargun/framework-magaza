<script setup lang="ts">
const props = defineProps<{
  src: string
  poster: string
  mobileSrc?: string
  mobilePoster?: string
  label: string
  once?: boolean
}>()

const player = ref<HTMLVideoElement>()
const playing = ref(false)
const failed = ref(false)
const small = ref(false)
const poster = computed(() => small.value && props.mobilePoster ? props.mobilePoster : props.poster)
let observer: IntersectionObserver | undefined
let mobile: MediaQueryList
let reduced: MediaQueryList
let stopped = false

function chooseVideo() {
  small.value = mobile.matches
  if (!player.value) return
  player.value.src = small.value && props.mobileSrc ? props.mobileSrc : props.src
  failed.value = false
  stopped = false
  updatePlayback()
}

function updatePlayback() {
  if (!player.value) return
  const rect = player.value.getBoundingClientRect()
  if (rect.bottom <= 0 || rect.top >= window.innerHeight || reduced.matches || stopped) {
    player.value.pause()
  } else {
    player.value.play().catch(() => { playing.value = false })
  }
}

function toggle() {
  if (!player.value) return
  stopped = playing.value
  if (stopped) player.value.pause()
  else player.value.play().catch(() => { failed.value = true })
}

onMounted(() => {
  mobile = window.matchMedia('(max-width: 1023px)')
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  mobile.addEventListener('change', chooseVideo)
  reduced.addEventListener('change', updatePlayback)
  chooseVideo()
  observer = new IntersectionObserver(updatePlayback)
  if (player.value) observer.observe(player.value)
})
watch(() => props.src, () => { if (player.value) chooseVideo() })
onBeforeUnmount(() => {
  observer?.disconnect()
  mobile?.removeEventListener('change', chooseVideo)
  reduced?.removeEventListener('change', updatePlayback)
})
</script>

<template>
  <div class="video" :class="{ single: once }">
    <video
      ref="player"
      muted
      playsinline
      :loop="!once"
      @ended="stopped = true"
      preload="none"
      :poster="poster"
      :aria-label="label"
      @play="playing = true"
      @pause="playing = false"
      @error="failed = true"
    />
    <IconButton
      v-if="!failed"
      class="toggle"
      :icon="playing ? 'pause' : 'play_arrow'"
      :label="(playing ? 'Pause ' : 'Play ') + label"
      @click="toggle"
    />
    <span v-else class="fallback">Video unavailable</span>
  </div>
</template>

<style scoped>
.video { position: relative; }
video { width: 100%; height: 100%; object-fit: cover; }
.single video { object-fit: contain; }
.single:not(:hover, :focus-within) .toggle { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .single:not(:hover, :focus-within) .toggle { opacity: 1; }
}
.toggle, .fallback { position: absolute; z-index: 3; right: 16px; bottom: 16px; background: var(--video-button, rgb(255 255 255 / 60%)); color: var(--video-icon, #1f1f1f); }
.toggle:hover, .toggle:focus-visible { background: var(--video-hover, white); }
@media (min-width: 1024px) { .toggle, .fallback { right: 24px; bottom: 24px; } }
.fallback { font-size: .75rem; padding: 6px; }
</style>
