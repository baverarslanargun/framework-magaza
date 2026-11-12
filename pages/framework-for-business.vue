<script setup lang="ts">
usePageMeta('Framework for business', 'Compare modular computers for your organization and contact the business team.', '/info/framework-for-business/0.avif')
const sections = ['Framework Products', 'Testimonials', 'Press reviews', 'Value propositions', 'Support', 'FAQs']
const active = ref(0)
const products = [
  ['Laptop 13 Pro', 'laptop13pro', 'A CNC aluminum chassis, high-resolution touch display and a choice of Intel or AMD processors for software teams.'],
  ['Laptop 13', 'laptop13', 'A lightweight laptop with a 3:2 display and replaceable ports for a mixed fleet.'],
  ['Laptop 16', 'laptop16', 'A larger display and optional discrete graphics for creative teams and engineering work.'],
  ['Desktop', 'desktop', 'A small workstation for graphics, development and local models.'],
  ['Laptop 12', 'laptop12', 'A convertible touchscreen and stylus support for classrooms and mobile work.'],
  ['Wireless Touchpad Keyboard', 'keyboard', 'A keyboard and trackpad for shared displays, meetings and labs.'],
]
const faq = [
  { question: 'Can I request a quote for multiple devices?', answer: 'Choose Business sales on the contact form and list the models, delivery country and approximate quantities.', to: '/contact-us?topic=business', link: 'Open the form' },
  { question: 'Where can I order replacement parts?', answer: 'Filter the Marketplace by the model in your fleet and choose the part category.', to: '/marketplace', link: 'Browse parts' },
  { question: 'Can we use Linux?', answer: 'Use each product’s Linux tab to check support for your hardware generation.', to: '/linux', link: 'Explore Linux' },
]
const useCases = [
  ['Testimonials', 'Deskpro keeps spare Expansion Cards so staff can change their port selection. KickTech describes how common components simplify spare inventory.'],
  ['Press reviews', 'Explore hardware reviews, including hands-on reports on the convertible Laptop 12.'],
  ['Value propositions', 'Standardize on a chassis and replace individual keyboards, displays or mainboards. Move a working component to another device when the team’s needs change.'],
  ['Support', 'Start with setup instructions, find compatible parts or contact the support team for help with a fleet.'],
]
</script>

<template>
  <main>
    <section class="hero">
      <picture>
        <source media="(max-width: 1023px)" srcset="/info/framework-for-business/0-phone.avif">
        <img src="/info/framework-for-business/0.avif" alt="Framework laptops, Desktop and wireless keyboard">
      </picture>
      <div>
        <h1>Framework for business</h1>
        <p>Business hardware your IT team actually owns.</p>
        <NuxtLink class="btn" to="/contact-us?topic=business">Contact Business team</NuxtLink>
      </div>
    </section>
    <nav aria-label="For business">
      <a v-for="(title, i) in sections" :key="title" :href="'#section-' + i" :class="{ active: active === i }" @click="active = i">{{ title }}</a>
    </nav>
    <section id="section-0" class="wrap section">
      <h2>Customize, upgrade, repair.<br>The choice is yours</h2>
      <div class="grid">
        <article v-for="([title, slug, copy], i) in products" :key="slug" class="stack">
          <img :src="'/info/framework-for-business/' + (i + 1) + '.avif'" :alt="title" loading="lazy">
          <h3>Framework {{ title }}</h3>
          <p>{{ copy }}</p>
          <NuxtLink class="link" :to="'/' + slug">Learn more</NuxtLink>
          <NuxtLink v-if="slug === 'laptop12'" class="link" to="/products/laptop12-intel-series3-edu">Laptop 12 for schools</NuxtLink>
        </article>
      </div>
    </section>
    <section v-for="([title, copy], i) in useCases" :id="'section-' + (i + 1)" :key="title" class="wrap section detail">
      <h2>{{ title }}</h2>
      <div class="stack">
        <p>{{ copy }}</p>
        <NuxtLink v-if="i === 1" to="/blog/category/reviews">Read reviews</NuxtLink>
        <NuxtLink v-if="i === 3" to="/support">Visit the support center</NuxtLink>
      </div>
    </section>
    <section id="section-5" class="wrap section detail">
      <h2>Frequently asked questions</h2>
      <QuestionList :items="faq" />
    </section>
  </main>
</template>

<style scoped>
.hero { background: #e5e3e1; color: #141d2a; }
.hero img { width: 100%; }
.hero div { padding: 32px var(--gutter); }
.hero p { margin: 16px 0 32px; }
nav { position: sticky; top: var(--nav-height); z-index: 20; display: flex; padding-inline: var(--gutter); gap: 32px; white-space: nowrap; overflow-x: auto; scrollbar-width: none; background: var(--wash); }
nav a { display: flex; min-height: 56px; align-items: center; text-decoration: none; font-weight: 500; }
nav a:hover, nav a.active { box-shadow: inset 0 -6px #eb6534; }
nav a:focus-visible { outline-offset: -3px; }
.wrap { scroll-margin-top: 92px; }
.grid { margin-top: 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 356px), 1fr)); gap: 40px 24px; }
.grid img { border-radius: 12px; }
.detail { display: grid; gap: 32px; border-top: 1px solid #ccc; }
@media (min-width: 1024px) {
  .hero { display: grid; align-items: center; }
  .hero picture, .hero div { grid-area: 1 / 1; }
  .hero div { z-index: 1; max-width: 44%; padding-inline: 80px 0; }
  nav a { min-height: 88px; }
  .detail { grid-template-columns: 2fr 3fr; }
}
</style>
