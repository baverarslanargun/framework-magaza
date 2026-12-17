<script setup lang="ts">
import type { ModelFeature } from '~/types/model'

defineProps<{ feature: ModelFeature }>()
const track = ref<HTMLElement>()
const first = ref(true)
const last = ref(false)

function checkEdges() {
  const box = track.value
  if (!box) return
  first.value = box.scrollLeft < 1
  last.value = box.scrollLeft + box.clientWidth >= box.scrollWidth - 1
}

function step(direction: number) {
  const box = track.value
  if (!box) return
  const card = box.querySelector('article')
  if (!card) return
  const distance = card.offsetWidth + parseFloat(getComputedStyle(box).columnGap)
  box.scrollBy({ left: distance * direction })
}

onMounted(() => {
  checkEdges()
  window.addEventListener('resize', checkEdges)
})
onBeforeUnmount(() => window.removeEventListener('resize', checkEdges))
</script>

<template>
  <section class="projects" aria-labelledby="community">
    <h2 id="community"><span>Community</span> projects <span>🧪</span></h2>
    <p>{{ feature.body }}</p>
    <div
      ref="track" class="track" @scroll.passive="checkEdges"
      @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)"
    >
      <article v-for="card in feature.cards" :key="card.title">
        <FeaturePicture v-if="card.media" :media="card.media" />
        <p>{{ card.title }}<br>
          <a :href="card.href" target="_blank" rel="noopener noreferrer" :aria-label="card.action + ' - ' + card.title">{{ card.action }}</a>
        </p>
      </article>
    </div>
    <div class="controls">
      <IconButton icon="chevron_left" label="Previous" :aria-disabled="first" @click="!first && step(-1)" />
      <IconButton icon="chevron_right" label="Next" :aria-disabled="last" @click="!last && step(1)" />
    </div>
  </section>
</template>

<style scoped>
.projects { padding: 64px 0 56px; width: var(--sheet); margin: auto; line-height: 1.75; }
h2 { font-size: 1.875rem; line-height: 2.25rem; margin-bottom: 16px; color: #101828; }
h2 span { font-family: FrameworkPixel, sans-serif; font-weight: 400; }
.track {
  display: flex; overflow-x: auto; gap: 16px; scrollbar-width: none;
  padding-block: 4px; margin-block: 40px 20px; scroll-snap-type: x mandatory;
}
@media (prefers-reduced-motion: no-preference) { .track { scroll-behavior: smooth; } }
article { flex: 0 0 min(288px, 100%); scroll-snap-align: start; }
article picture { border-radius: 12px; overflow: hidden; margin-bottom: 32px; }
a { font-weight: 500; text-underline-offset: 6px; }
a:focus-visible { outline-offset: -1px; }
.controls { display: flex; gap: 8px; margin-inline-start: -12px; }
.controls button { width: 48px; height: 48px; }
.controls button[aria-disabled=true] { opacity: .4; cursor: default; }
@media (min-width: 1024px) {
  .projects { padding: 80px 0 56px; line-height: 1.77778; }
  .projects > p, h2 { width: calc(100% * 7 / 12 - 10px); }
  .track { margin-top: 44px; }
  article { flex-basis: 384px; }
}
</style>
