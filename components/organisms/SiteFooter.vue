<script setup lang="ts">
import { companyLinks, shopLinks } from '~/data/navigation'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const { region } = useRegion()
const socials = [
  ['X', 'https://x.com/FrameworkPuter'],
  ['YouTube', 'https://www.youtube.com/@FrameworkComputer'],
  ['Instagram', 'https://www.instagram.com/FrameworkComputer'],
  ['Facebook', 'https://www.facebook.com/FrameworkComputer'],
  ['LinkedIn', 'https://www.linkedin.com/company/frameworkcomputer'],
  ['Bluesky', 'https://bsky.app/profile/frame.work'],
  ['Mastodon', 'https://fosstodon.org/@frameworkcomputer'],
  ['GitHub', 'https://github.com/FrameworkComputer'],
]
</script>

<template>
  <footer>
    <div class="wrap">
      <nav aria-label="Footer">
        <div>
          <h2>Company</h2>
          <NuxtLink v-for="item in companyLinks" :key="item.to" :to="item.to">{{ item.title }}</NuxtLink>
          <NuxtLink to="/models">Compare models</NuxtLink>
        </div>
        <div>
          <h2>Social</h2>
          <a v-for="[name, url] in socials" :key="url" :href="url" target="_blank" rel="noopener noreferrer">{{ name }}</a>
        </div>
        <div>
          <h2>Community</h2>
          <a href="https://community.frame.work" rel="noreferrer" target="_blank">Community Forum</a>
          <NuxtLink to="/support">Support</NuxtLink>
          <NuxtLink to="/guides">Repair Guides</NuxtLink>
          <NuxtLink to="/linux">Linux</NuxtLink>
          <NuxtLink to="/returns">Returns</NuxtLink>
        </div>
        <div>
          <h2>Shop all</h2>
          <NuxtLink v-for="item in shopLinks" :key="item.to" :to="item.to">{{ item.title }}</NuxtLink>
        </div>
        <div class="subscribe">
          <h2>Subscribe</h2>
          <p>Get Framework product news and repair stories a few times a month.</p>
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
        <button class="row" @click="ui.open('region')">{{ region.flag }} {{ region.currency }}</button>
      </div>
      <p class="notice">Independent student project for a web programming course. Orders and payments are simulated.</p>
    </div>
  </footer>
</template>

<style scoped>
footer { padding: 80px 0 48px; color: white; background: #101010; font-size: .875rem; }
nav { display: flex; justify-content: space-between; gap: 32px; }
nav > div { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
h2 { font-size: 1rem; }
a { text-decoration: none; }
a:hover { text-decoration: underline; }
.subscribe { max-width: min(384px, 30vw); }
.bottom { margin-top: 80px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.row { gap: 20px; margin-top: 10px; }
button { min-height: 44px; }
.notice { color: #bdbdbb; font-size: .8125rem; margin-top: 28px; }
@media (max-width: 1023px) {
  nav { display: grid; grid-template-columns: repeat(2, 1fr); gap: 48px 24px; }
  .subscribe { grid-column: 1 / -1; max-width: 420px; }
}
@media (max-width: 560px) {
  footer { padding-block: 64px; }
  nav { grid-template-columns: 1fr; }
  .bottom, .row { flex-direction: column; align-items: start; gap: 12px; }
  button.row { flex-direction: row; align-items: center; }
}
</style>
