<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const props = defineProps<{ model: ComputerModel; tab: string }>()
const dark = computed(() => ['laptop13pro', 'desktop'].includes(props.model.slug))
const parts = '/marketplace?compatibility=' + props.model.slug
const guide = '/guides?model=' + props.model.slug
</script>

<template>
  <section v-if="tab === 'modules'" class="resources">
    <div class="wrap center stack section">
      <h1>Built to be taken apart</h1>
      <p>Choose everything from the ports to the graphics module.</p>
      <img :src="model.modulesImage" alt="Framework module grid">
      <div class="split">
        <img src="/models/tabs/expansion-bay.svg" alt="Expansion bay">
        <div class="stack">
          <h2>Expansion Bay Modules</h2>
          <p>Swap the rear shell for a Graphics Module or a storage expansion. Change the keyboard, spacers and touchpad layout independently.</p>
          <NuxtLink :to="parts" class="link">Explore modules</NuxtLink>
        </div>
      </div>
    </div>
  </section>
  <section v-else-if="tab === 'gaming'" class="dark">
    <div class="wrap split">
      <img :src="model.gamingImage" :alt="model.name + ' gaming setup'">
      <div class="stack">
        <h1>Optimized for the most demanding titles</h1>
        <p>{{ model.slug === 'desktop' ? 'Build a small gaming PC with integrated Radeon graphics and space for two NVMe drives.' : 'Choose a Graphics Module to drive the 165 Hz display or connect an external monitor.' }}</p>
        <NuxtLink class="btn" :to="'/configure/' + model.slug">Configure now</NuxtLink>
      </div>
    </div>
  </section>
  <section v-else :class="{ dark }">
    <div class="wrap split">
      <img :src="model.slug === 'laptop13pro' ? '/models/tabs/pro-upgrade.avif' : model.upgrade" :alt="model.name">
      <div class="stack">
        <h1>{{ model.slug === 'laptop13pro' ? 'Upgrade to the next generation' : model.upgradeTitle }}</h1>
        <p>{{ model.upgradeText }}</p>
        <NuxtLink :to="parts" class="btn">Shop upgrades</NuxtLink>
        <NuxtLink :to="guide" class="link">Check compatibility</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dark { background: black; color: white; }
.center { text-align: center; align-items: center; }
.center > img { max-height: 270px; }
.center > p { max-width: 1024px; }
.center h1 { font-size: clamp(2.25rem, 5vw, 4.5rem); }
.resources { background: var(--wash); }
.split { display: grid; gap: 24px; align-items: center; text-align: left; padding-block: 48px; }
.split img { width: 100%; max-height: 550px; object-fit: contain; }
@media (min-width: 860px) {
  .split { grid-template-columns: 1fr 1fr; }
  .split { gap: 64px; }
  .split > div { max-width: 512px; }
}
</style>
