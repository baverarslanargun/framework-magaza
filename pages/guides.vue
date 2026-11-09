<script setup lang="ts">
import { productMenus } from '~/data/navigation'

usePageMeta('Setup and repair guides', 'Choose your model to find setup notes, compatible parts and upgrade information.', '/info/support/3.webp')
const route = useRoute()
const models = productMenus.flatMap(group => group.models ?? [])
const selected = ref('laptop13')
const topic = ref('start')
const model = computed(() => models.find(item => item.slug === selected.value) ?? models[0])
const options = models.map(item => ({ label: item.name, value: item.slug }))
const topics = [
  { id: 'start', title: 'Quick start', image: '4.jpg', text: 'Check your model and the items in the box. Review the Specs tab for the included components, then select your operating system and keyboard layout.' },
  { id: 'setup', title: 'DIY Edition', image: '2.jpg', text: 'Compare your parts against the order summary. If you selected “bring your own”, check the memory type, drive length and operating system for this generation.' },
  { id: 'mainboard', title: 'Mainboard', image: '3.webp', text: 'Check the processor generation and memory format before choosing an upgrade. Review the model’s compatibility list and the required firmware in the official guide.' },
  { id: 'bezel', title: 'Bezel', image: '5.webp', text: 'Select the bezel for your screen size. Check the camera opening and the model name in the product details before ordering a different color.' },
  { id: 'keyboard', title: 'Keyboard', image: '6.jpg', text: 'Compare the key legends and Enter key shape. Check whether your system uses a complete input cover, a keyboard module or a standalone wireless keyboard.' },
]
const available = computed(() => topics.filter(item => {
  if (selected.value === 'keyboard') return ['start', 'keyboard'].includes(item.id)
  return selected.value !== 'desktop' || item.id !== 'bezel'
}))
const active = computed(() => available.value.find(item => topic.value === item.id) ?? available.value[0])

function readQuery() {
  selected.value = String(route.query.model || 'laptop13')
  if (!models.some(item => item.slug === selected.value)) selected.value = 'laptop13'
  topic.value = String(route.query.topic || 'start')
}

onMounted(readQuery)
watch(() => route.query, readQuery)
</script>

<template>
  <main class="wrap section stack">
    <h1>Setup, upgrade, and repair guides</h1>
    <ChoiceSelect v-model="selected" label="Your product" :options="options" />
    <div class="row">
      <TagButton v-for="item in available" :key="item.id" :label="item.title" :selected="item === active" @click="topic = item.id" />
    </div>
    <article>
      <img :src="'/info/support/' + active.image" alt="">
      <div class="stack">
        <h2>{{ model.name }} / {{ active.title }}</h2>
        <p>{{ active.text }}</p>
        <NuxtLink :to="'/' + model.slug + '?tab=specs'">Check specifications</NuxtLink>
        <NuxtLink :to="'/marketplace?compatibility=' + model.slug">Shop compatible parts</NuxtLink>
        <a href="https://guides.frame.work/" target="_blank" rel="noopener noreferrer">Open the official repair guides <AppIcon name="open_in_new" :size="18" /></a>
      </div>
    </article>
    <NuxtLink to="/support" class="link">Support center</NuxtLink>
  </main>
</template>

<style scoped>
main { max-width: 1128px; gap: 32px; }
label { max-width: 450px; }
article { display: grid; align-items: center; gap: 32px; padding: 24px; border-radius: 12px; background: var(--wash); }
img { aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; }
@media (min-width: 768px) { article { grid-template-columns: 2fr 3fr; } }
</style>
