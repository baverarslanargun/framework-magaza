<script setup lang="ts">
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
      <p>We design our systems for Linux from the start, working upstream to ensure support lands in the mainline kernel and reaches distributions naturally.</p>
      <p>One laptop model can have several processor generations. Check the Linux tab for your system before you choose a distribution.</p>
    </div>
    <section class="wrap section stack">
      <h2>Choosing a distro for your Framework</h2>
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
article img { width: 150px; height: 100px; object-fit: contain; }
article p { margin: 0; }
@media (max-width: 767px) {
  .intro { padding-top: 64px; }
  h1 { line-height: 1.25; }
  picture { margin-bottom: 64px; }
}
</style>
