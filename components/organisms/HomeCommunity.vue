<script setup lang="ts">
const video = '/home/parts.mp4'
</script>

<template>
  <div class="community">
    <section class="parts">
      <ProductVideo class="parts-video" :src="video" poster="/home/parts.jpg" label="Framework parts and modules" />
      <div class="wrap center">
        <h2>Upgrade, customize, and repair.</h2>
        <p>Find replacement parts and new modules for your Framework computer.</p>
        <NuxtLink class="btn" to="/marketplace">Shop our Marketplace</NuxtLink>
      </div>
    </section>
    <section class="wrap center section">
      <img class="envelope" src="/home/newsletter.svg" loading="lazy" width="96" height="41" alt="">
      <h2>Keep up with what we’re building in the Framework Newsletter.</h2>
      <NewsletterForm class="newsletter" />
    </section>
    <section>
      <div class="wrap center section mission">
        <h2>Let’s fix 🪛 consumer electronics.</h2>
        <p>
          A broken port shouldn’t mean buying a new computer. We design products you can
          open, repair and upgrade, with guides and parts that make it easier to get started.
        </p>
        <NuxtLink class="btn" to="/about">Learn more about us</NuxtLink>
      </div>
      <picture>
        <source media="(max-width: 1023px)" srcset="/home/mission-m.avif">
        <img src="/home/mission.avif" width="5120" height="2560" loading="lazy" alt="Framework computers laid out alongside their replaceable parts">
      </picture>
    </section>
    <div class="note">
      <p class="wrap">
        Battery life depends on processor, display brightness, operating system and workload.
        Check the specifications for your chosen model before configuring it.
      </p>
    </div>
  </div>
</template>

<style scoped>
.community { text-align: center; }
.parts { padding-block: 80px; }
.parts-video { width: 100%; aspect-ratio: 3; margin-bottom: 24px; }
.center { max-width: 899px; }
.envelope { margin: 0 auto 24px; }
h2 { font-size: clamp(2rem, 3.5vw, 3rem); line-height: 1; margin-bottom: 16px; }
p { line-height: 1.65; }
.btn { margin-top: 16px; }
.newsletter { max-width: 660px; margin: 32px auto 0; }
.mission { padding-bottom: 56px; }
.note { padding: 96px 0 56px; color: white; background: #1f1f1f; font-size: .875rem; text-align: left; }
@media (max-width: 767px) {
  .parts { padding-block: 64px; }
  .note { padding-block: 48px; }
}
</style>
