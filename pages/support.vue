<script setup lang="ts">
usePageMeta('Support', 'Get help with Framework orders, accounts and product setup.', '/info/support/0.avif')
const topics = [
  { question: 'Orders & Shipping', answer: 'Open your order to see the delivery address, shipping method and items. For pre-orders, the shipping estimate starts after the batch is ready.', to: '/account/orders', link: 'View orders' },
  { question: 'Account & Profile', answer: 'Sign in to change your name, manage saved addresses and see previous purchases. You can request a password reset from the sign-in form.', to: '/account', link: 'Manage your account' },
  { question: 'Products', answer: 'Check the model and processor generation on the Specs tab. In the Marketplace, filter by compatibility to see matching parts.', to: '/models', link: 'Choose your model' },
]
const guides = [
  ['DIY Edition quick start', '2.jpg', 'setup'],
  ['Mainboard replacement', '3.webp', 'mainboard'],
  ['Pre-built quick start', '4.jpg', 'start'],
  ['Bezel replacement', '5.webp', 'bezel'],
  ['Keyboard replacement', '6.jpg', 'keyboard'],
]
</script>

<template>
  <main>
    <h1>Hi, how can we help?</h1>
    <section class="wrap help">
      <div>
        <h2>Knowledge Base</h2>
        <p>A collection of frequently asked questions around ordering, product setup, software debugging, and troubleshooting.</p>
        <QuestionList :items="topics" />
      </div>
      <img src="/info/support/0.avif" alt="Support chat" width="438" height="438">
    </section>
    <section class="wrap help community">
      <img src="/info/support/1.avif" alt="Framework community" width="553" height="553" loading="lazy">
      <div>
        <h2>Community</h2>
        <p>Compare setups, share your projects and ask other Framework owners about their experience.</p>
        <a class="btn outline" href="https://community.frame.work/" target="_blank" rel="noopener noreferrer">Ask the Community <AppIcon name="open_in_new" :size="18" /></a>
      </div>
    </section>
    <section class="wrap section">
      <div class="row"><h2>Setup, Upgrade, and Repair Guides</h2><NuxtLink class="link" to="/guides">View All Guides</NuxtLink></div>
      <div class="guides">
        <NuxtLink v-for="[title, image, id] in guides" :key="id" :to="'/guides?model=laptop13&topic=' + id">
          <img :src="'/info/support/' + image" alt="" loading="lazy">{{ title }}
        </NuxtLink>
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
h1 { text-align: center; padding: 64px 32px; background: #b7c8c7; color: #141d2a; }
h1, h2 { color: #141d2a; }
.help { max-width: 1128px; padding-top: 64px; display: grid; gap: 32px; }
.help > img, .help picture { order: -1; width: 100%; }
.help p { line-height: 1.75; max-width: 480px; margin: 16px 0 48px; }
.row { justify-content: space-between; }
.guides { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 24px; margin-top: 32px; }
.guides img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; margin-bottom: 16px; border-radius: 12px; }
.guides a { font-weight: 500; text-decoration: none; }
.guides a:hover { text-decoration: underline; }
.contact { padding: 0 0 80px; align-items: center; }
.contact .btn { align-self: flex-start; }
@media (min-width: 900px) {
  h1 { padding-block: 80px; }
  .help { grid-template-columns: 1fr 1fr; gap: 56px; padding-top: 80px; }
  .help > img, .help picture { order: 0; max-width: 438px; justify-self: end; }
  .community > img { max-width: 100%; }
  .help p { margin-bottom: 64px; }
}
</style>
