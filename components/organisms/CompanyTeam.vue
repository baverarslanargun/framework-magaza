<script setup lang="ts">
import team from '~/data/team.json'
const expanded = ref(false)
const visible = computed(() => expanded.value ? team : team.slice(0, 12))
const slide = ref(0)
const photos = [
  'Framework team photo', 'The team together outdoors', 'Electronics at the office', 'A team member at work',
]
</script>

<template>
  <section class="wrap section stack">
    <h2>Who we are</h2>
    <div class="people">
      <figure v-for="person in visible" :key="person.image">
        <img :src="person.image" alt="" width="160" height="160" loading="lazy">
        <figcaption><strong>{{ person.name }}</strong><br>{{ person.role }}</figcaption>
      </figure>
    </div>
    <AppButton variant="outline" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? 'Show fewer people' : 'Meet the whole team' }}
    </AppButton>
    <div class="gallery">
      <img :src="'/info/about/group-' + (85 + slide) + '.avif'" :alt="photos[slide]" loading="lazy">
      <div class="row">
        <IconButton icon="arrow_back" label="Previous team photo" @click="slide = (slide + photos.length - 1) % photos.length" />
        <span aria-live="polite">{{ slide + 1 }} / {{ photos.length }}</span>
        <IconButton icon="arrow_forward" label="Next team photo" @click="slide = (slide + 1) % photos.length" />
      </div>
    </div>
  </section>
</template>

<style scoped>
section { max-width: 1128px; align-items: center; gap: 40px; }
.people { width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 32px 16px; }
figure { text-align: center; font-size: .8125rem; }
figure img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: 12px; margin-bottom: 12px; }
.gallery img { border-radius: 12px; width: min(100%, 900px); aspect-ratio: 16 / 9; object-fit: cover; }
.row { justify-content: center; margin-top: 16px; }
</style>
