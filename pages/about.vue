<script setup lang="ts">
import type { PostList } from '~/types/blog'

const api = useCatalogApi()
const { data: updates } = await useAsyncData('about:posts', () => api<PostList>('/blog'))
usePageMeta('About', 'Why Framework builds products you can repair, upgrade and customize.', '/info/about/0.jpg')
const years = [
  'Framework started in the San Francisco Bay Area and opened a second office in Taiwan.',
  'The first Framework Laptop 13 reached customers. Its ports, battery, keyboard and mainboard could all be replaced.',
  'A new Mainboard brought the next Intel processor generation to the original laptop.',
  'The Laptop 13 gained AMD options. The new Laptop 16 introduced interchangeable input and graphics modules.',
  'Another Laptop 13 mainboard upgrade gave existing owners a way to keep their display, keyboard and case.',
  'The convertible Laptop 12 and small form factor Framework Desktop joined the family.',
]
</script>

<template>
  <main>
    <h1>Fix Consumer<br>Electronics</h1>
    <ProductVideo class="globe" src="/info/about/film.mp4" poster="/info/about/0.jpg" label="Globe and Framework screwdriver" />
    <section class="wrap stack story">
      <h2>We’re here to remake consumer electronics to respect people and the planet. Unlike most products, ours are open for you to repair, customize, upgrade, and own at the deepest level.</h2>
      <p><strong>Consumer electronics is broken.</strong> A worn battery, a cracked screen or a failed connector can put an otherwise useful device out of service. You should be able to replace the part that broke.</p>
      <p>We publish repair guides, offer replacement parts and put a screwdriver in the box. Pick a pre-built machine or choose a DIY Edition and bring your own memory, storage and operating system.</p>
      <NuxtLink class="link" to="/sustainability">Explore our approach to sustainability</NuxtLink>
      <div v-for="(year, index) in years" :key="year" class="year">
        <h3>{{ 2020 + index }}</h3>
        <img :src="'/info/about/' + (index + 2) + '.svg'" alt="" loading="lazy">
        <p>{{ year }}</p>
      </div>
    </section>
    <section class="wrap section stack">
      <h2>Where we are and where we manufacture</h2>
      <picture>
        <source media="(max-width: 768px)" srcset="/info/about/8-phone.svg">
        <img src="/info/about/8.svg" alt="Framework locations and manufacturing partners" loading="lazy">
      </picture>
    </section>
    <CompanyTeam />
    <section v-if="updates?.items.length" class="wrap section stack">
      <div class="row"><h2>Latest Updates</h2><NuxtLink class="link" to="/blog">View More Posts</NuxtLink></div>
      <div class="updates">
        <NuxtLink v-for="post in updates.items.slice(0, 3)" :key="post.slug" :to="'/blog/' + post.slug" class="stack">
          <img :src="post.image" alt="" loading="lazy">
          {{ post.title }}
        </NuxtLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.row { justify-content: space-between; }
.updates { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
.updates img { aspect-ratio: 3/2; width: 100%; object-fit: cover; border-radius: 12px; }
main { color: #141d2a; padding-top: 48px; }
h1 { font-size: clamp(2.5rem, 12.3vw, 8rem); line-height: 1; text-align: center; width: min(100% - var(--gutter) * 2, 1360px); margin: auto; }
.globe { width: min(100% - var(--gutter) * 2, 440px); aspect-ratio: 1920 / 986; margin: 64px auto 36px; }
.story { max-width: 896px; gap: 24px; }
.story h2 { font-weight: 400; font-size: clamp(1.625rem, 7vw, 1.875rem); margin-bottom: 24px; }
p { line-height: 1.75; }
.year { display: grid; grid-template-columns: 90px 1fr; align-items: center; gap: 20px; padding-top: 40px; }
.year p { grid-column: 2; }
.year img { max-width: 100%; height: 8px; }
picture img { width: 100%; }
@media (min-width: 768px) {
  main { padding-top: 56px; }
  h1 { font-size: clamp(5rem, 9vw, 8rem); }
  .globe { margin-block: 72px; }
}
</style>
