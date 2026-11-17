<script setup lang="ts">
usePageMeta('Sustainability', 'Learn about repair, reuse, refurbishment and materials in Framework products.', '/info/sustainability/1.avif')
const initiatives = [
  ['Designed to last longer', 'Open the enclosure, identify a broken part and order a replacement from the Marketplace.'],
  ['Reuse working parts', 'A mainboard can have another life in a standalone enclosure after a processor upgrade.'],
  ['Refurbish and resell', 'The Outlet brings returned and refurbished systems back into use.'],
  ['Choose materials carefully', 'Recycled metals and plastics reduce the need for newly extracted material.'],
]
const products = [
  ['Laptop 13', 'laptop13'], ['Laptop 13 Pro', 'laptop13pro'], ['Laptop 16', 'laptop16'],
  ['Laptop 12', 'laptop12'], ['Desktop', 'desktop'],
]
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
      <h2>Decisions that affect the life of a computer</h2>
      <div class="columns">
        <article v-for="([title, body], i) in initiatives" :key="title" class="stack">
          <img :src="'/info/sustainability/' + (i + 1) + '.avif'" :alt="title" loading="lazy">
          <h3>{{ title }}</h3><p>{{ body }}</p>
        </article>
      </div>
    </section>
    <section class="wrap section">
      <h2>Keep your computer in use</h2>
      <div class="products">
        <NuxtLink v-for="([title, slug], i) in products" :key="slug" :to="'/guides?model=' + slug">
          <picture>
            <source media="(max-width: 768px)" :srcset="'/info/sustainability/' + (i + 9) + '-phone.avif'">
            <img :src="'/info/sustainability/' + (i + 9) + '.avif'" alt="" loading="lazy">
          </picture>
          Framework {{ title }}
        </NuxtLink>
      </div>
      <h2>Carbon strategy</h2>
      <p>Repair, reuse and refurbishment all extend a product’s useful life. These efforts address the manufacturing stage as well as the resources used in daily operation.</p>
    </section>
  </main>
</template>

<style scoped>
.wrap { max-width: 1117px; }
.intro { padding-block: 64px 80px; background: #5e7656; color: white; }
.intro img { margin: 0 auto 16px; width: 100%; height: auto; }
h1 { font-size: clamp(2.5rem, 12.3vw, 8rem); line-height: 1; text-align: center; }
.intro .wrap > p { font-size: clamp(1.75rem, 4vw, 2.25rem); text-align: center; line-height: 1.2; margin-block: 40px 64px; }
.columns, .products { display: grid; gap: 48px 24px; }
.columns > p { border-top: 1px solid #d5d9d3; padding-top: 48px; }
h2 { margin-bottom: 32px; }
article img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; }
.products { grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); margin-bottom: 80px; }
.products img { margin-bottom: 12px; border-radius: 8px; }
@media (min-width: 768px) {
  .intro { padding-top: 96px; }
  .intro img { width: 428px; margin-bottom: 24px; }
  h1 { font-size: clamp(5rem, 9vw, 8rem); }
  .columns { grid-template-columns: 1fr 1fr; }
}
</style>
