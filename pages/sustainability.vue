<script setup lang="ts">
import content from '~/data/materials.json'
usePageMeta('Sustainability', 'Learn about repair, reuse, refurbishment and materials in Framework products.', '/info/sustainability/1.avif')
const initiatives = ['Designed to last longer', 'Module re-use', 'Refurbished program', 'Climate-conscious materials']
const models = ['laptop13', 'laptop13pro', 'laptop16', 'laptop12', 'desktop']
</script>

<template>
  <main>
    <section class="intro">
      <div class="wrap">
        <picture>
          <source media="(max-width: 768px)" srcset="/info/sustainability/0-phone.svg">
          <img src="/info/sustainability/0.svg" alt="Pixel art planet" width="328" height="103">
        </picture>
        <h1>We are not<br>Sustainable</h1>
        <p>And neither is any other device maker.</p>
        <div class="columns">
          <p>Building electronics uses materials and energy. One way to reduce the impact of manufacturing is to keep each product working for longer, so fewer new ones have to be made.</p>
          <p>We commissioned Fraunhofer IZM to study the life cycle of Framework Laptop 13. The report follows the product from materials and production to use and end of life.<br>
            <a href="https://downloads.frame.work/resources/Framework-Life-Cycle-Report.pdf" target="_blank" rel="noopener noreferrer">Life Cycle Assessment report (PDF)</a>
          </p>
        </div>
      </div>
    </section>
    <section class="wrap section">
      <h2>In every choice we make, we think about the impact</h2>
      <div class="columns">
        <article v-for="(title, i) in initiatives" :key="title" class="stack">
          <img :src="'/info/sustainability/' + (i + 1) + '.avif'" :alt="title" loading="lazy">
          <h3>0{{ i + 1 }} {{ title }}</h3><p>{{ content.actions[i] }}</p>
        </article>
      </div>
    </section>
    <section class="wrap section">
      <h2>Keep your computer in use</h2>
      <div class="materials">
        <article v-for="(item, i) in content.materials" :key="item.model" class="stack">
          <h3>{{ item.model }}</h3>
          <p>{{ item.description }}</p>
          <picture>
            <source media="(max-width: 768px)" :srcset="'/info/sustainability/' + (i + 9) + '-phone.avif'">
            <img :src="'/info/sustainability/' + (i + 9) + '.avif'" alt="" loading="lazy">
          </picture>
          <ul><li v-for="stat in item.stats" :key="stat">{{ stat }}</li></ul>
          <NuxtLink class="link" :to="'/' + models[i] + '?tab=downloads-and-guides'">Repair guides for {{ item.model }}</NuxtLink>
        </article>
      </div>
      <h2>Carbon strategy</h2>
      <article v-for="item in content.carbon" :key="item.title" class="stack">
        <h3>{{ item.title }}</h3><p>{{ item.copy }}</p>
        <NuxtLink v-if="item.to" class="link" :to="item.to">{{ item.link }}</NuxtLink>
      </article>
    </section>
  </main>
</template>

<style scoped>
.materials article { padding: 40px 0; border-top: 1px solid #aaa; }
.materials ul { padding-left: 24px; line-height: 1.8; }
.materials img { width: 100%; }
.materials ~ article { margin-block: 32px; }
.wrap { max-width: 1117px; }
.intro { padding-block: 64px 80px; background: #5e7656; color: white; }
.intro img { margin: 0 auto 16px; width: 100%; height: auto; }
h1 { font-size: clamp(2.5rem, 12.3vw, 8rem); line-height: 1; text-align: center; }
.intro .wrap > p { font-size: clamp(1.75rem, 4vw, 2.25rem); text-align: center; line-height: 1.2; margin-block: 40px 64px; }
.columns { display: grid; gap: 48px 24px; }
.columns > p { border-top: 1px solid #d5d9d3; padding-top: 48px; }
h2 { margin-bottom: 32px; }
.columns article img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; }
@media (min-width: 768px) {
  .intro { padding-top: 96px; }
  .intro img { width: 428px; margin-bottom: 24px; }
  h1 { font-size: clamp(5rem, 9vw, 8rem); }
  .columns { grid-template-columns: 1fr 1fr; }
}
</style>
