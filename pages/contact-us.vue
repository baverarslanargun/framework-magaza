<script setup lang="ts">
usePageMeta('Contact Framework', 'Get support for your order, business inquiry or Framework product.')
const topics = [
  ['Contact Support', 'Submit a support request', 'support_agent', 'support'],
  ['Business Ordering', 'Framework for Business', 'business_center', 'business'],
  ['Press Inquiries', 'media@frame.work', 'newspaper', 'press'],
  ['Ask the Community', 'community.frame.work', 'forum', 'community'],
  ['Sponsorships Inquiries', 'Fill out the sponsorship form', 'handshake', 'sponsorship'],
]
</script>

<template>
  <main class="wrap section stack">
    <h1>Contact Framework</h1>
    <section class="topics">
      <article v-for="[title, link, icon, topic] in topics" :key="topic" class="stack">
        <AppIcon :name="icon" :size="48" />
        <h2>{{ title }}</h2>
        <a v-if="topic === 'community'" href="https://community.frame.work/" target="_blank" rel="noopener noreferrer">{{ link }}</a>
        <NuxtLink v-else :to="'/contact-us?topic=' + topic + '#request'">{{ link }}</NuxtLink>
      </article>
    </section>
    <div class="columns">
      <ContactForm />
      <section class="stack">
        <h2>Impressum</h2>
        <h3>Company Name</h3>
        <p>Framework® Computer BV</p>
        <h3>Headquarters Address</h3>
        <p>Flight Forum 40 Ground Floor<br>5657 DB Eindhoven, The Netherlands</p>
        <p class="small muted">This independent class project uses an archived storefront for comparison. Support requests entered here are simulated.</p>
        <NuxtLink class="link" to="/support">Visit the support center</NuxtLink>
      </section>
    </div>
  </main>
</template>

<style scoped>
main { gap: 56px; }
.topics { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 24px; }
article { background: var(--wash); padding: 32px; border-radius: 12px; }
article h2 { font-size: 1.5rem; }
.columns { display: grid; gap: 56px; }
@media (min-width: 900px) { .columns { grid-template-columns: 3fr 2fr; } }
</style>
