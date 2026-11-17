<script setup lang="ts">
usePageMeta('Contact Framework', 'Get support for your order, business inquiry or Framework product.')
const topics = [
  ['Contact Support', 'Submit a support request', 'support', '/contact-us?topic=support#request'],
  ['Business Ordering', 'Framework for Business', 'business', '/contact-us?topic=business#request'],
  ['Press Inquiries', 'media@frame.work', 'press', 'mailto:media@frame.work'],
  ['Ask the Community', 'community.frame.work', 'community', 'https://community.frame.work/'],
  ['Sponsorships Inquiries', 'Fill out the sponsorship form', 'sponsorship', '/contact-us?topic=sponsorship#request'],
]
const details = [
  ['Company Name', 'Framework® Computer BV'],
  ['Headquarters Address', 'Flight Forum 40 Ground Floor, 5657 DB Eindhoven, The Netherlands'],
  ['Managing Director', 'Nirav Patel'],
  ['Contact', 'support@frame.work'],
  ['VAT number (EU)', 'NL864030204B01'],
  ['Trademark', 'Framework®, Registered in U.S. Patent and Trademark Office'],
]
</script>

<template>
  <main class="wrap section">
    <h1>Contact Framework</h1>
    <section class="topics">
      <article v-for="[title, link, icon, href] in topics" :key="icon">
        <img :src="'/info/contact/' + icon + '.svg'" width="123" height="123" alt="">
        <h2>{{ title }}</h2>
        <NuxtLink class="link" :to="href">{{ link }}</NuxtLink>
      </article>
    </section>
    <h2>Impressum</h2>
    <div class="details">
      <section v-for="[title, description] in details" :key="title">
        <h3>{{ title }}</h3><p>{{ description }}</p>
      </section>
    </div>
    <section class="work">
      <img src="/info/contact/work.svg" loading="lazy" alt="">
      <h2>Work with us</h2>
      <p>Come join us to remake Consumer Electronics!</p>
      <a class="link" href="https://jobs.frame.work" target="_blank" rel="noopener noreferrer">View open jobs</a>
    </section>
    <div class="request">
      <p class="small muted">This is a student demo. Requests entered here stay in your browser.</p>
      <ContactForm />
    </div>
  </main>
</template>

<style scoped>
main { color: #141d2a; padding-top: 64px; }
.topics, .details { display: grid; gap: 64px 24px; margin: 80px 0 120px; }
.topics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
article, .details section { overflow-wrap: anywhere; }
article h2, h3 { margin: 16px 0 8px; font-size: 24px; line-height: 32px; }
.details { margin-top: 32px; gap: 32px 24px; }
.details section { border-top: 1px solid #ccc; padding-top: 24px; }
.work { max-width: 1120px; text-align: center; margin-inline: auto; }
.work h2 { margin: 32px auto 16px; }
.request { max-width: 640px; margin: 80px auto 0; }
.request p { margin-bottom: 16px; }
@media (min-width: 768px) {
  main { padding-top: 80px; }
  .topics, .details { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1100px) {
  .topics { grid-template-columns: repeat(5, minmax(0, 1fr)); margin-bottom: 192px; }
}
</style>
