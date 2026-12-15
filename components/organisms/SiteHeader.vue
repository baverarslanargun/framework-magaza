<script setup lang="ts">
import { information, productMenus } from '~/data/navigation'
import type { MenuGroup } from '~/types/navigation'
import { useUiStore } from '~/stores/ui'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'

const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const active = ref('')
const header = ref<HTMLElement>()
const atTop = ref(true)

function checkPosition() {
  atTop.value = window.scrollY < 8
}

onMounted(() => {
  checkPosition()
  window.addEventListener('scroll', checkPosition, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', checkPosition))
function showAccount(event: PointerEvent) {
  if (event.pointerType === 'mouse') active.value = 'profile'
}

function toggleAccount(event: MouseEvent) {
  const closeOnClick = active.value === 'profile' && event.detail === 0
  active.value = closeOnClick ? '' : 'profile'
}

function destination(group: MenuGroup) {
  if (group.title === 'Shop all') return '/marketplace'
  if (group.title === 'Laptop 13') return '/laptop13'
  return '/' + (group.models?.[0]?.slug ?? group.title.toLowerCase())
}

function close() {
  active.value = ''
}

function escape() {
  const trigger = header.value?.querySelector<HTMLElement>('[aria-expanded="true"]')
  trigger?.focus()
  close()
}

function leave(event: FocusEvent) {
  const entry = event.currentTarget as HTMLElement
  if (!entry.contains(event.relatedTarget as Node)) close()
}

function hover(event: PointerEvent, group: MenuGroup) {
  if (event.pointerType === 'mouse') active.value = group.title
}

async function openLinks(event: KeyboardEvent, title: string) {
  const button = event.currentTarget as HTMLElement
  active.value = title
  await nextTick()
  button.nextElementSibling?.querySelector('a')?.focus()
}

watch(() => route.fullPath, close)
</script>

<template>
  <header ref="header" :class="{ gold: atTop && route.path === '/laptop16', sage: atTop && route.path === '/laptop12', green: route.path === '/sustainability' }" @mouseleave="close" @keydown.esc="escape">
    <div class="bar">
      <IconButton class="mobile" icon="menu" label="Open menu" @click="ui.open('menu')" />
      <NuxtLink to="/" class="logo" @mouseenter="close"><BrandLogo /></NuxtLink>
      <nav v-for="(groups, index) in [productMenus, information]" :key="index" :aria-label="index ? 'Information' : 'Products'">
        <div v-for="group in groups" :key="group.title" class="entry" @focusout="leave">
          <NuxtLink v-if="!group.models && !group.links" to="/framework-for-business" @mouseenter="close">{{ group.title }}</NuxtLink>
          <template v-else>
            <NuxtLink
              :to="destination(group)"
              @focus="active = group.title"
              :aria-expanded="active === group.title"
              @pointermove="hover($event, group)"
              @keydown.down.prevent="openLinks($event, group.title)"
            >
              {{ group.title }}
            </NuxtLink>
            <div v-if="active === group.title" class="dropdown" @click="($event.target as Element).closest('a') && close()">
              <div class="wrap"><NavigationGroup :group="group" /></div>
            </div>
          </template>
        </div>
      </nav>
      <div class="tools" @pointerenter="active !== 'profile' && close()">
        <NuxtLink v-if="auth.signedIn" class="account" to="/account" aria-label="My account"><AppIcon name="account_circle" /></NuxtLink>
        <div v-else class="profile" @pointermove="showAccount" @mouseleave="close" @focusout="leave">
          <button
            class="account" aria-label="Account menu" aria-controls="profile-menu"
            :aria-expanded="active === 'profile'" @click="toggleAccount"
            @keydown.down.prevent="openLinks($event, 'profile')"
          ><AppIcon name="account_circle" /></button>
          <div v-show="active === 'profile'" id="profile-menu" class="account-menu" @click="close">
            <NuxtLink class="btn" to="/login">Sign in</NuxtLink>
            <p>Don't have an account?<br><NuxtLink to="/signup">Create your account</NuxtLink></p>
          </div>
        </div>
        <NuxtLink class="bag" to="/cart" aria-label="View Cart and Checkout">
          <AppIcon name="local_mall" />
          <span v-if="cart.count" class="count">{{ cart.count }}</span>
        </NuxtLink>
        <RegionPicker />
      </div>
    </div>
    <MobileMenu v-if="ui.panel === 'menu'" />
  </header>
  <div v-if="active && active !== 'profile'" class="shade" @click="close" />
</template>

<style scoped>
header { position: sticky; top: 0; z-index: 40; background: var(--paper); color: #141414; }
.gold { background: #fdbe56; }
.sage { background: #a9b99e; }
.green { background: #5e7656; color: white; }
.green .dropdown { color: var(--ink); }
.green :deep(.logo img) { filter: brightness(0) invert(1); }
.bar {
  height: var(--nav-height);
  display: flex;
  align-items: center;
  padding-inline: 40px;
  font-weight: 500;
  font-size: .875rem;
  gap: 28px;
}
.logo { margin-right: 40px; margin-bottom: 3px; flex: none; }
nav { display: flex; align-items: stretch; height: 100%; gap: 24px; }
nav + nav { margin-left: auto; }
.entry { display: flex; align-items: stretch; }
.entry > a, .entry > button { display: flex; align-items: center; white-space: nowrap; text-decoration: none; }
.entry > a:hover, .entry > a[aria-expanded="true"] { box-shadow: inset 0 -3px #ff7747; }
.tools {
  height: 100%; display: flex; align-items: center; gap: 0;
  border-left: 1px solid var(--line); padding-left: 32px;
}
.tools .account, .tools .bag { position: relative; display: grid; width: 40px; height: 40px; place-items: center; }
.tools a { text-decoration: none; }
.profile { height: 100%; display: flex; align-items: center; position: relative; }
.account-menu {
  background: #eaf4f5; color: var(--ink); width: 240px; padding: 28px 16px 48px;
  position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
  text-align: center; box-shadow: 0 4px 8px #0002; font-size: .75rem; line-height: 16px;
}
.account-menu .btn { font-size: inherit; min-height: 32px; line-height: 16px; }
.account-menu p { margin-top: 12px; font-weight: 400; }
.account-menu p a { font-weight: 600; text-decoration: underline; }
@media (width < 1280px) { .account-menu { left: auto; right: 0; transform: none; } }
.count {
  position: absolute; top: -5px; right: -2px; display: grid; place-items: center;
  min-width: 16px; height: 16px; color: black; background: var(--orange);
  font-size: .6875rem; border-radius: 12px; padding-inline: 3px;
}
.dropdown { position: absolute; top: 100%; left: 0; width: 100%; max-height: calc(100dvh - var(--nav-height)); overflow-y: auto; padding: 40px 0; background: var(--paper); }
.shade { position: fixed; inset: 0; background: rgb(0 0 0 / 35%); z-index: 39; }
.bar .mobile { display: none; }
@media (min-width: 1280px) and (width < 1440px) {
  nav + nav .entry:last-child { display: none; }
}
@media (width < 1280px) {
  .bar { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0; padding: 0 34px; }
  nav, .shade { display: none; }
  .bar .mobile { display: inline-grid; margin-left: -2px; }
  .logo { margin: 0 0 3px; transform: translateX(-18px); }
  .tools { justify-self: end; border: 0; padding: 0; }
  .count { top: -1px; }
}
@media (width < 1024px) {
  .tools .account, .profile { display: none; }
  .logo { transform: translateX(3px); }
}
@media (width < 768px) {
  .bar { padding: 0 18px; }
}
</style>
