<script setup lang="ts">
import type { ComputerModel, LinuxSystem } from '~/types/model'

defineProps<{ model: ComputerModel; systems: LinuxSystem[] }>()
const expanded = ref<Record<string, boolean>>({})

function toggle(name: string) {
  expanded.value[name] = !expanded.value[name]
}

function headings(count: number) {
  const labels = ['Wi-Fi and Bluetooth', 'Stability', 'Ease of Setup']
  if (count === 4) labels.splice(1, 0, 'Fingerprint Reader')
  return labels
}
</script>

<template>
  <div class="linux" :class="model.slug">
    <div v-if="['laptop13pro', 'laptop16'].includes(model.slug)" class="intro section">
      <img src="/models/tabs/tux.avif" alt="" width="176" height="176">
      <h2>A laptop for Linux!</h2>
      <p>{{ model.name }} is designed for Linux. Check kernel and driver support for your processor before choosing a distribution.</p>
    </div>
    <div class="wrap section">
      <section v-for="system in systems" :key="system.title">
        <h2>{{ system.title }}</h2>
        <p v-if="system.support" class="support">{{ system.support }}</p>
        <div v-for="group in system.groups" :key="group.title" class="group">
          <h3>{{ group.title }}</h3>
          <div class="columns" :style="{ '--count': group.distros[0].ratings.length }">
            <div class="head">
              <span>Linux Distro</span>
              <span v-for="label in headings(group.distros[0].ratings.length)" :key="label">{{ label }}</span>
              <span>Setup Guide</span>
              <span>Community Forum</span>
            </div>
            <div v-for="distro in group.distros" :key="distro.name" class="distro">
              <div class="name">
                <img v-if="distro.image" :src="distro.image" alt="" width="36" height="36" loading="lazy">
                {{ distro.name }}
              </div>
              <button
                type="button" :aria-expanded="!!expanded[system.title + group.title + distro.name]"
                @click="toggle(system.title + group.title + distro.name)"
              >
                <img v-if="distro.image" :src="distro.image" alt="" width="36" height="36" loading="lazy">
                {{ distro.name }}
              </button>
              <div class="facts" :class="{ open: expanded[system.title + group.title + distro.name] }">
                <div v-for="(value, index) in distro.ratings" :key="index" class="rating">
                  <span>{{ headings(distro.ratings.length)[index] }}</span>
                  <strong :class="{ good: ['Works out of the box', 'Stable', 'Easy'].includes(value) }">{{ value }}</strong>
                </div>
                <a v-for="link in distro.links" :key="link.href" class="link" :href="link.href" target="_blank" rel="noopener">
                  {{ link.label }} <span class="visually-hidden">for {{ distro.name }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.linux { background: var(--wash); }
.intro { text-align: center; }
.laptop13pro .intro { background: black; color: white; }
.intro img { margin: 0 auto 32px; object-fit: contain; }
.intro p { max-width: 750px; margin: 24px auto 0; padding-inline: 24px; }
h2 { font-size: clamp(1.9rem, 4vw, 3.5rem); max-width: 950px; }
.intro h2 { margin: auto; }
.support { white-space: pre-line; margin-top: 20px; line-height: 1.85; }
section + section { margin-top: 96px; }
.group { margin-top: 44px; }
.columns { background: white; border-radius: 12px; margin-top: 18px; padding: 0 20px; }
.head, .name, .facts:not(.open) { display: none; }
.distro + .distro { border-top: 1px solid var(--line); }
button { width: 100%; text-align: left; display: flex; gap: 12px; align-items: center; font-weight: 650; cursor: pointer; padding: 20px 0; }
button::after { content: '+'; margin-left: auto; font-size: 1.5rem; }
button[aria-expanded=true]::after { content: '−'; }
img { object-fit: contain; }
.facts { display: grid; gap: 18px; font-size: .92rem; padding-bottom: 24px; }
.rating { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
strong { text-align: right; color: #884700; font-weight: 500; }
strong.good { color: #13633e; }
.visually-hidden { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; }
@media (min-width: 1000px) {
  button { display: none; }
  .head, .distro {
    display: grid; grid-template-columns: 1.6fr repeat(var(--count), 1fr) 1fr 1fr; align-items: center;
    gap: 12px; font-size: .9rem; padding-block: 22px; text-align: center;
  }
  .head { font-weight: 600; border-bottom: 1px solid var(--line); }
  .head span:first-child { text-align: left; }
  .name { display: flex; gap: 12px; align-items: center; font-weight: 600; text-align: left; }
  .facts, .facts:not(.open) { display: contents; }
  .rating { justify-content: center; }
  .rating span { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; }
  strong { text-align: center; }
}
</style>
