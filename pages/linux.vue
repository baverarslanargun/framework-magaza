<script setup lang="ts">
import content from '~/data/linux.json'
usePageMeta('Linux on Framework', 'Compare distributions for Framework laptops and desktops.', '/info/linux/0.avif')
const distros = [
  ['Ubuntu', '1.avif', 'A familiar desktop with long-term support releases.'],
  ['Fedora', '2.avif', 'A recent kernel and GNOME environment for new hardware.'],
  ['Bazzite', '3.svg', 'A gaming-focused operating system based on Fedora.'],
  ['Arch Linux', '4.svg', 'A rolling release for a desktop you put together yourself.'],
  ['NixOS', '5.svg', 'Keep system settings in a reproducible configuration.'],
  ['CachyOS', '6.avif', 'An Arch-based distribution with a choice of desktops.'],
]
</script>

<template>
  <main>
    <div class="wrap section intro">
      <h1>Designed for a<br>Linux-first experience</h1>
      <picture>
        <source media="(max-width: 768px)" srcset="/info/linux/0-phone.avif">
        <img src="/info/linux/0.avif" alt="Framework loves Linux">
      </picture>
      <h2>How we work with Linux distributions</h2>
      <p v-for="paragraph in content.partners.slice(0, 3)" :key="paragraph">{{ paragraph }}</p>
      <h3>Official partners</h3>
      <p>{{ content.partners.at(-1) }}</p>
      <div class="row logos">
        <img v-for="[name, file] in distros.slice(0, 2)" :key="name" :src="'/info/linux/' + file" :alt="name">
      </div>
      <h3>Community supported</h3>
      <p>{{ content.community.join(' ') }}</p>
      <div class="row logos">
        <img v-for="[name, file] in distros.slice(2)" :key="name" :src="'/info/linux/' + file" :alt="name">
      </div>
      <h3>Hardware seeding</h3>
      <p>{{ content.seeding.join(' ') }}</p>
      <ul><li v-for="name in content.distros" :key="name">{{ name }}</li></ul>
      <h3>Open source sponsorships</h3>
      <p>{{ content.sponsors.join(' ') }}</p>
      <NuxtLink class="link" :to="content.sponsorLink.to">Read about Framework sponsorships</NuxtLink>
    </div>
    <section class="wrap section stack">
      <h2>Choosing a distro for your Framework device</h2>
      <p>Check the compatibility chart for your processor generation before choosing an installation guide.</p>
      <div class="distros">
        <article v-for="model in content.models" :key="model.title" class="stack">
          <img :src="model.image" :alt="model.title" loading="lazy">
          <h3>{{ model.title }}</h3>
          <div class="row">
            <NuxtLink
              v-for="link in model.links" :key="link.to" :to="link.to"
              class="link" :aria-label="link.link + ', ' + model.title"
            >{{ link.link }}</NuxtLink>
          </div>
        </article>
      </div>
      <div class="distros">
        <article v-for="item in content.resources" :key="item.title" class="stack">
          <img :src="item.image" alt="" loading="lazy">
          <h3>{{ item.title }}</h3>
          <p>{{ item.copy }}</p>
          <a class="link" :href="item.to">{{ item.link }}</a>
        </article>
      </div>
      <h2>Reviews</h2>
      <div class="distros">
        <article v-for="review in content.reviews" :key="review.to" class="stack">
          <blockquote>{{ review.quote }}</blockquote>
          <a class="link" :href="review.to">{{ review.link }}</a>
        </article>
      </div>
      <h2>Getting started with Linux</h2>
      <div class="distros">
        <article v-for="[name, image, description] in distros" :key="name" class="stack">
          <img :src="'/info/linux/' + image" :alt="name" loading="lazy">
          <h3>{{ name }}</h3>
          <p>{{ description }}</p>
        </article>
      </div>
      <div class="row">
        <NuxtLink class="btn" to="/models">Choose your model</NuxtLink>
        <NuxtLink class="link" to="/guides">Getting started</NuxtLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
main { background: #f5f5f4; color: #141d2a; }
.intro { max-width: 896px; }
h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); line-height: 1.05; text-align: center; }
picture { max-width: 720px; margin: 80px auto; }
p { margin-top: 16px; line-height: 1.75; }
section { border-top: 1px solid var(--line); }
.distros { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 24px; margin-block: 24px; }
article { padding: 24px; background: white; border-radius: 12px; }
h3 { margin-top: 32px; }
article h3 { margin: 0; }
.logos { margin-top: 24px; gap: 32px; }
.logos img { width: 100px; height: 80px; object-fit: contain; }
ul { columns: 2 140px; margin: 24px 0; padding-left: 20px; }
article img { width: 100%; height: 160px; object-fit: contain; }
article p { margin: 0; }
@media (max-width: 767px) {
  .intro { padding-top: 64px; }
  h1 { line-height: 1.25; }
  picture { margin-bottom: 64px; }
}
</style>
