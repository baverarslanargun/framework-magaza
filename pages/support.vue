<script setup lang="ts">
usePageMeta('Support', 'Get help with Framework orders, accounts and product setup.', '/info/support/0.avif')
const topics = [
  ['Orders & Shipping', 'pre-orders-ByBhYgG_O'],
  ['Account & Profile', 'account-profile-HkaeTytBd'],
  ['Products', 'products-r1aUmxtrd'],
]
const guides = [
  ['Framework Laptop 13 (11th Gen and 12th Gen Intel Core) DIY Edition Quick Start Guide', '2.jpg', 57],
  ['Mainboard Replacement for Framework Laptop 13', '3.webp', 79],
  ['Framework Laptop 13 Pre-Built Quick Start Guide', '4.jpg', 81],
  ['Bezel Replacement Guide', '5.webp', 82],
  ['Keyboard Replacement Guide', '6.jpg', 83],
] as const
</script>

<template>
  <main>
    <div class="heading"><h1>Hi, how can we help?</h1></div>
    <section class="wrap help">
      <div>
        <h2>Knowledge Base</h2>
        <p>A collection of frequently asked questions around ordering, product setup, software debugging, and troubleshooting.</p>
        <nav aria-label="Knowledge Base">
          <a v-for="[label, path] in topics" :key="path" :href="'https://knowledgebase.frame.work/categories/' + path" target="_blank" rel="noopener noreferrer">{{ label }}</a>
        </nav>
      </div>
      <img src="/info/support/0.avif" alt="Support chat" width="438" height="438">
    </section>
    <section class="wrap help community">
      <img src="/info/support/1.avif" alt="Framework community" width="553" height="553" loading="lazy">
      <div>
        <h2>Community</h2>
        <p>A community forum where you can ask questions, get advice, find interesting projects, and participate in discussion topics around Framework products.</p>
        <a class="btn outline" href="https://community.frame.work/" target="_blank" rel="noopener noreferrer">Ask the Community <AppIcon name="open_in_new" :size="18" /></a>
      </div>
    </section>
    <section class="wrap section">
      <div class="row"><h2>Setup, Upgrade, and Repair Guides</h2><a class="link" href="https://guides.frame.work/" target="_blank" rel="noopener noreferrer">View All Guides</a></div>
      <div class="guides">
        <a v-for="[title, image, id] in guides" :key="id"
          :href="'https://guides.frame.work/Guide/' + title.replaceAll(' ', '+') + '/' + id"
          target="_blank" rel="noopener noreferrer">
          <img :src="'/info/support/' + image" alt="" loading="lazy">{{ title }}
        </a>
      </div>
    </section>
    <section class="wrap help contact">
      <div class="stack">
        <h2>Still have questions? We are here to help!</h2>
        <NuxtLink class="btn" to="/contact-us">Submit support request</NuxtLink>
        <NuxtLink class="link" to="/framework-for-business">Connect with the Business team</NuxtLink>
      </div>
      <picture>
        <source media="(max-width: 800px)" srcset="/info/support/7-phone.avif">
        <img src="/info/support/7.avif" alt="Contact support" loading="lazy">
      </picture>
    </section>
  </main>
</template>

<style scoped>
.heading { text-align: center; padding: 64px var(--gutter); background: #b7c8c7; color: #141d2a; }
h1, h2 { color: #141d2a; }
h1 { max-width: 1117px; margin-inline: auto; }
nav { border-top: 1px solid #999; }
nav a { display: block; padding: 16px 12px; font-weight: 600; border-bottom: 1px solid #999; text-decoration: none; }
nav a:hover { text-decoration: underline; }
.help { max-width: 1117px; padding-top: 64px; display: grid; gap: 32px; }
.help > img, .help picture { order: -1; width: 100%; }
.help p { line-height: 1.75; max-width: 480px; margin: 16px 0 32px; }
.row { flex-direction: column; gap: 24px; text-align: center; }
.guides { display: grid; grid-auto-flow: column; grid-auto-columns: min(86%, 404px); gap: 24px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 8px 4px 24px; margin-top: 32px; }
.guides img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; margin-bottom: 16px; border-radius: 12px; }
.guides a { scroll-snap-align: start; font-weight: 500; text-decoration: none; }
.guides a:hover { text-decoration: underline; }
.contact { padding: 0 0 80px; align-items: center; }
.contact .btn { align-self: flex-start; }
@media (min-width: 900px) {
  .heading { padding-block: 80px; }
  .help { grid-template-columns: 1fr 1fr; gap: 24px; padding-top: 80px; }
  .help > img, .help picture { order: 0; max-width: 432px; justify-self: end; }
  .community > img { max-width: 100%; }
  .help p { margin-bottom: 64px; }
}
</style>
