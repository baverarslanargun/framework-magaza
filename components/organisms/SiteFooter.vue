<script setup lang="ts">
import { companyLinks, shopLinks } from '~/data/navigation'

const { region, locationLink } = useRegion()
const socials = [
  ['X', 'https://x.com/FrameworkPuter'],
  ['YouTube', 'https://www.youtube.com/@FrameworkComputer'],
  ['Instagram', 'https://www.instagram.com/FrameworkComputer'],
  ['Facebook', 'https://www.facebook.com/FrameworkComputer'],
  ['LinkedIn', 'https://www.linkedin.com/company/frameworkcomputer'],
  ['Bluesky', 'https://bsky.app/profile/frame.work'],
  ['Mastodon', 'https://fosstodon.org/@frameworkcomputer'],
  ['GitHub', 'https://github.com/FrameworkComputer'],
  ['RSS', 'https://frame.work/fr/en/blog.rss'],
]
</script>

<template>
  <footer>
    <div class="wrap">
      <nav aria-label="Footer">
        <div>
          <h2>Company</h2>
          <NuxtLink v-for="item in companyLinks" :key="item.to" :to="item.to">{{ item.title }}<span v-if="item.to === 'https://jobs.frame.work'" class="jobs">3</span></NuxtLink>
        </div>
        <div>
          <h2>Social</h2>
          <a v-for="[name, url] in socials" :key="url" :href="url" target="_blank" rel="noopener noreferrer" class="social">
            <img :src="'/menu/social/' + name.toLowerCase() + '.svg'" alt="" width="24" height="24">{{ name }}
          </a>
        </div>
        <div>
          <h2>Community</h2>
          <a href="https://community.frame.work" rel="noreferrer" target="_blank">Community Forum</a>
          <NuxtLink to="/support">Support</NuxtLink>
          <NuxtLink to="/guides">Repair Guides</NuxtLink>
        </div>
        <div>
          <h2>Shop all</h2>
          <NuxtLink v-for="item in shopLinks" :key="item.to" :to="item.to">{{ item.title }}</NuxtLink>
        </div>
        <div class="subscribe">
          <h2>Subscribe</h2>
          <p>Stay up to date with the Framework Newsletter (a few times a month)</p>
          <NewsletterForm compact />
        </div>
      </nav>
      <div class="bottom">
        <div>
          <p>© 2026 Framework Computer BV</p>
          <div class="row">
            <NuxtLink to="/terms">Terms of Service</NuxtLink>
            <NuxtLink to="/privacy">Privacy Policy</NuxtLink>
            <NuxtLink to="/warranty">Warranty</NuxtLink>
            <NuxtLink to="/terms-of-sale">Terms of Sale</NuxtLink>
            <NuxtLink to="/privacy#cookies">Cookie Policy</NuxtLink>
          </div>
        </div>
        <NuxtLink class="country" :to="locationLink" :aria-label="region.currency + ', Change Location and Language settings'">
          <img :src="region.flag" :alt="region.country" width="24" height="17"> {{ region.currency }}
        </NuxtLink>
      </div>
      <p class="notice">Independent student project for a web programming course. Orders and payments are simulated.</p>
    </div>
  </footer>
</template>

<style scoped>
footer { padding: 80px 0 48px; color: white; background: #202020; font-size: 1rem; }
nav { display: flex; justify-content: space-between; gap: 32px; }
nav > div { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; min-width: 0; }
h2 { font-size: 1rem; line-height: 28px; }
.jobs { display: inline-grid; place-items: center; width: 20px; height: 20px; margin-left: 6px; background: #ff7145; color: #141414; font-size: .75rem; border-radius: 50%; }
a { text-decoration: none; }
a:hover { text-decoration: underline; }
.social { display: flex; gap: 12px; align-items: center; }
.social img { height: 24px; object-fit: contain; }
.subscribe { max-width: 400px; }
.subscribe p { margin-bottom: 16px; }
.subscribe > :last-child { width: 100%; }
@media (min-width: 1100px) {
  nav { display: grid; grid-template-columns: 1.12fr 1fr .9fr .9fr 1.8fr; gap: 24px; }
}
.bottom { margin-top: 80px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.row { gap: 20px; margin-top: 10px; }
.country { display: inline-flex; gap: 8px; align-items: center; min-height: 44px; }
.country img { height: 17px; object-fit: cover; }
.notice { color: #bdbdbb; font-size: .8125rem; margin-top: 28px; }
@media (max-width: 1099px) {
  nav { display: grid; grid-template-columns: repeat(2, 1fr); gap: 48px 24px; }
  .subscribe { grid-column: 1 / -1; max-width: 420px; }
}
@media (max-width: 560px) {
  footer { padding-block: 64px; }
  nav { grid-template-columns: 1fr; }
  .bottom, .row { flex-direction: column; align-items: start; gap: 12px; }
}
</style>
