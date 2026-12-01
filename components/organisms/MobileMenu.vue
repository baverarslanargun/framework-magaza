<script setup lang="ts">
import { information, productMenus } from '~/data/navigation'
import { useUiStore } from '~/stores/ui'
import { useAuthStore } from '~/stores/auth'

const ui = useUiStore()
const auth = useAuthStore()
const { region, locationLink } = useRegion()
const groups = [...productMenus, ...information]
</script>

<template>
  <PanelShell class="mobile-nav" side="left" title="Menu" @close="ui.close">
    <nav aria-label="Mobile menu" @click="($event.target as Element).closest('a') && ui.close()">
      <template v-for="group in groups" :key="group.title">
        <NuxtLink v-if="!group.models && !group.links" class="item" to="/framework-for-business">For Business</NuxtLink>
        <details v-else>
          <summary class="item">{{ group.models && group.title !== 'Keyboard' ? 'Framework ' : '' }}{{ group.title }}
            <AppIcon name="keyboard_arrow_down" :size="24" />
          </summary>
          <div class="submenu" :class="{ single: group.models?.length === 1 }"><NavigationGroup :group="group" /></div>
        </details>
      </template>
      <NuxtLink class="item locale" :to="locationLink">
        <img :src="region.flag" :alt="region.country" width="24" height="17"> {{ region.currency }}
      </NuxtLink>
      <NuxtLink v-if="auth.signedIn" class="item sign" to="/account">My account</NuxtLink>
      <p v-else><NuxtLink class="btn dark" to="/login">Sign in</NuxtLink> or <NuxtLink to="/signup">Create account</NuxtLink></p>
    </nav>
  </PanelShell>
</template>

<style scoped>
nav { border-top: 1px solid #e3e3e3; }
.item {
  display: flex; align-items: center; font-weight: 500; gap: 12px;
  min-height: 54px; text-decoration: none; width: 100%;
}
details, nav > a { border-bottom: 1px solid #e3e3e3; }
.locale { padding-block: 12px; }
@media (min-width: 1024px) {
  .item { min-height: 53px; }
  nav .sign, nav p { display: none; }
}
summary { list-style: none; justify-content: space-between; }
summary::-webkit-details-marker { display: none; }
details[open] summary span { transform: rotate(180deg); }
.submenu { padding: 22px 0 26px 8px; }
.submenu.single { padding-top: 6px; }
@media (width < 360px) {
  .item { font-size: .875rem; gap: 0; }
}
p { display: flex; flex-direction: column; align-items: flex-start; padding-top: 20px; }
p a { font-weight: 600; text-decoration: none; }
p .btn { margin-bottom: 12px; }
</style>
