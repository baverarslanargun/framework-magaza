<script setup lang="ts">
import type { ComputerModel } from '~/types/model'

const props = defineProps<{ model: ComputerModel; tab: string }>()
const dark = computed(() => ['laptop13pro', 'desktop'].includes(props.model.slug))
const parts = '/marketplace?compatibility=' + props.model.slug
const guide = '/guides?model=' + props.model.slug
const keyboard = props.model.slug === 'keyboard'
</script>

<template>
  <section v-if="tab === 'downloads-and-guides'" class="resources">
    <SectionTitle text="Downloads and Guides" :dark="dark" />
    <div class="wrap section">
      <h2>Getting started with your {{ model.name }}</h2>
      <div class="cards">
        <article class="stack">
          <img :src="model.guideImage" :alt="model.name">
          <h3>{{ keyboard ? 'Pairing your keyboard' : 'Setting up your pre-built' }}</h3>
          <p>{{ keyboard ? 'Connect over USB, Bluetooth or the included dongle.' : 'Check the box contents and start the operating system.' }}</p>
          <NuxtLink :to="guide" class="btn">Go to guide</NuxtLink>
        </article>
        <article class="stack">
          <img :src="model.slug === 'laptop13pro' ? '/models/tabs/diy.avif' : model.specImage" alt="">
          <h3>{{ keyboard ? 'Key layout and firmware' : 'Setting up your DIY Edition' }}</h3>
          <p>{{ keyboard ? 'Learn about ZMK and the control board.' : 'Identify your parts and choose your operating system.' }}</p>
          <NuxtLink :to="guide + '&topic=setup'" class="btn">Go to guide</NuxtLink>
        </article>
      </div>
      <h2>Upgrade and repair</h2>
      <div class="row"><NuxtLink :to="parts" class="btn">Framework Marketplace</NuxtLink><NuxtLink class="link" to="/support">Support center</NuxtLink></div>
    </div>
  </section>
  <section v-else-if="tab === 'linux'">
    <div class="center section stack" :class="{ dark }">
      <img v-if="model.slug === 'laptop13pro'" src="/models/tabs/tux.avif" alt="Linux mascot">
      <h1>{{ model.slug === 'desktop' ? 'Linux on Framework Desktop' : 'A laptop for Linux!' }}</h1>
      <p class="wrap">{{ model.name }} is designed for Linux. Check the kernel, firmware and distribution for your processor before installing.</p>
    </div>
    <div class="wrap section stack">
      <h2>{{ model.name }} compatibility</h2>
      <h3>Fedora Workstation</h3><p>Try a live USB session to check audio, graphics and Wi-Fi with your hardware.</p>
      <h3>Ubuntu</h3><p>Choose an installation image for your processor generation and check for firmware updates.</p>
      <NuxtLink to="/linux" class="link">Linux on Framework</NuxtLink>
    </div>
  </section>
  <section v-else-if="tab === 'modules'" class="resources">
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
.resources h2 { margin-bottom: 32px; max-width: 700px; }
.cards, .split { display: grid; gap: 24px; }
.cards { margin-bottom: 72px; }
article { position: relative; padding: 24px; background: white; border-radius: 12px; align-items: flex-start; }
article img { width: 128px; height: 128px; border-radius: 8px; object-fit: cover; }
.btn { align-self: flex-start; }
article a { margin-top: auto; align-self: flex-end; }
.split { align-items: center; text-align: left; padding-block: 48px; }
.split img { width: 100%; max-height: 550px; object-fit: contain; }
@media (min-width: 860px) {
  .cards, .split { grid-template-columns: 1fr 1fr; }
  .split { gap: 64px; }
  .split > div { max-width: 512px; }
  article { padding: 32px; min-height: 300px; }
  article img { position: absolute; right: 32px; top: 32px; }
  article h3, article p { max-width: calc(100% - 150px); }
  article p { margin-bottom: 48px; }
}
</style>
