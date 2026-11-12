<script setup lang="ts">
import { companyLinks, productMenus, supportLinks } from '~/data/navigation'
import type { MenuGroup } from '~/types/navigation'
import { useUiStore } from '~/stores/ui'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'

const ui = useUiStore()
const cart = useCartStore()
const auth = useAuthStore()
const route = useRoute()
const information: MenuGroup[] = [
  { title: 'Support', links: supportLinks },
  { title: 'For Business' },
  { title: 'About', links: companyLinks },
]
const active = ref('')
const header = ref<HTMLElement>()

function close() {
  active.value = ''
}

function escape() {
  header.value?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
  close()
}

function leave(event: FocusEvent) {
  const entry = event.currentTarget as HTMLElement
  if (!entry.contains(event.relatedTarget as Node)) close()
}

function hover(event: PointerEvent, group: MenuGroup) {
  if (event.pointerType === 'mouse') active.value = group.title
}

function toggle(event: MouseEvent, title: string) {
  const mouse = event instanceof PointerEvent && event.pointerType === 'mouse'
  active.value = !mouse && active.value === title ? '' : title
}

async function openLinks(event: KeyboardEvent, title: string) {
  const button = event.currentTarget as HTMLButtonElement
  active.value = title
  await nextTick()
  button.nextElementSibling?.querySelector('a')?.focus()
}

watch(() => route.fullPath, close)
</script>

<template>
  <header ref="header" :class="{ gold: route.path === '/laptop16', sage: route.path === '/laptop12', green: route.path === '/sustainability' }" @mouseleave="close" @keydown.esc="escape">
    <div class="bar">
      <IconButton class="mobile" icon="menu" label="Open menu" @click="ui.open('menu')" />
      <NuxtLink to="/" class="logo" @mouseenter="close"><BrandLogo /></NuxtLink>
      <nav v-for="(groups, index) in [productMenus, information]" :key="index" :aria-label="index ? 'Information' : 'Products'">
        <div v-for="group in groups" :key="group.title" class="entry" @focusout="leave">
          <NuxtLink v-if="!group.models && !group.links" to="/framework-for-business" @mouseenter="close">{{ group.title }}</NuxtLink>
          <template v-else>
            <button
              type="button"
              :aria-expanded="active === group.title"
              @pointerenter="hover($event, group)"
              @click="toggle($event, group.title)"
              @keydown.down.prevent="openLinks($event, group.title)"
            >
              {{ group.title }}
            </button>
            <div v-if="active === group.title" class="dropdown" @click="($event.target as Element).closest('a') && close()">
              <div class="wrap"><NavigationGroup :group="group" /></div>
            </div>
          </template>
        </div>
      </nav>
      <div class="tools" @mouseenter="close">
        <NuxtLink v-if="auth.signedIn" class="account" to="/account" aria-label="My account"><AppIcon name="account_circle" /></NuxtLink>
        <button v-else class="account" aria-label="Sign in" @click="ui.open('login')"><AppIcon name="account_circle" /></button>
        <button class="bag" :aria-label="'Shopping bag (' + cart.count + ')'" @click="ui.open('cart')">
          <AppIcon name="shopping_bag" />
          <span v-if="cart.count" class="count">{{ cart.count }}</span>
        </button>
        <RegionPicker />
      </div>
    </div>
    <MobileMenu v-if="ui.panel === 'menu'" />
  </header>
  <div v-if="active" class="shade" @click="close" />
</template>

<style scoped>
header { position: sticky; top: 0; z-index: 40; background: var(--paper); color: #141414; }
.gold { background: #fcbe52; }
.sage { background: #a9ba9e; }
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
.logo { margin-right: 40px; flex: none; }
nav { display: flex; align-items: stretch; height: 100%; gap: 24px; }
nav + nav { margin-left: auto; }
.entry { display: flex; align-items: stretch; }
.entry > a, .entry > button { display: flex; align-items: center; white-space: nowrap; text-decoration: none; }
.entry > a:hover, .entry > button[aria-expanded="true"] { box-shadow: inset 0 -3px #ff7747; }
.tools {
  height: 100%; display: flex; align-items: center; gap: 0;
  border-left: 1px solid var(--line); padding-left: 32px;
}
.tools .account, .tools .bag { position: relative; display: grid; width: 40px; height: 40px; place-items: center; }
.count {
  position: absolute; top: 0; right: 0; display: grid; place-items: center;
  min-width: 18px; height: 18px; color: black; background: var(--orange);
  font-size: .6875rem; border-radius: 12px; padding-inline: 3px;
}
.dropdown { position: absolute; top: 100%; left: 0; width: 100%; max-height: calc(100dvh - var(--nav-height)); overflow-y: auto; padding: 40px 0; background: var(--paper); }
.shade { position: fixed; inset: 0; background: rgb(0 0 0 / 35%); z-index: 39; }
.bar .mobile { display: none; }
@media (min-width: 1024px) and (max-width: 1280px) {
  .bar { gap: 16px; padding-inline: 20px; font-size: .8125rem; }
  nav { gap: 14px; }
  .logo { margin-right: 4px; width: 132px; }
  .tools { padding-left: 8px; }
}
@media (max-width: 1023px) {
  .bar { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0; padding: 0 18px; }
  nav, .tools .account, .shade { display: none; }
  .bar .mobile { display: inline-grid; margin-left: -2px; }
  .logo { margin: 0; }
  .tools { justify-self: end; border: 0; padding: 0; }
}
</style>
