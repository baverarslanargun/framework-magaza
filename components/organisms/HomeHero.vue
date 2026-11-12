<script setup lang="ts">
const keyboard = '/keyboard'
</script>

<template>
  <section class="hero">
    <picture>
      <source media="(max-width: 1023px)" srcset="/home/keyboard-m.avif" width="1024" height="680">
      <img
        src="/home/keyboard.avif"
        width="5120"
        height="2880"
        fetchpriority="high"
        alt="Using the Framework Wireless Touchpad Keyboard on a couch facing a TV"
      >
    </picture>
    <div class="copy">
      <div>
        <h1>Finally, a couch keyboard you’ll want to use</h1>
        <p>Framework Wireless Touchpad Keyboard puts a full keyboard and a touchpad in your lap. Control a media PC, a Raspberry Pi, or a computer across the room. Pair up to four devices using Bluetooth and the USB-A receiver, or connect a USB-C cable to type while you charge. Swap out worn parts and set up your own shortcuts with open-source ZMK firmware.</p>
        <NuxtLink class="btn" :to="keyboard">Learn more</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; margin-bottom: 64px; }
img { width: 100%; }
.copy { padding: 32px var(--gutter); margin-inline: auto; }
h1 { margin-bottom: 16px; }
.btn { margin-top: 32px; }
@media (min-width: 1024px) {
  .hero { display: grid; margin-bottom: 80px; background: #211813; }
  picture, .copy { grid-area: 1 / 1; }
  picture img { height: 100%; object-fit: cover; }
  .copy {
    z-index: 1;
    color: white;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
    width: 100%;
    padding: 80px;
  }
}
@media (min-width: 1024px) and (max-width: 1280px) {
  .copy { padding: 40px; grid-template-columns: 41% 1fr; }
}
</style>
