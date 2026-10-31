<script setup lang="ts">
import { companyLinks, productMenus, supportLinks } from '~/data/navigation'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const groups = [
  ...productMenus,
  { title: 'Support', links: supportLinks },
  { title: 'About', links: companyLinks },
]
</script>

<template>
  <PanelShell side="left" title="Menu" @close="ui.close">
    <nav aria-label="Mobile menu" @click="($event.target as Element).closest('a') && ui.close()">
      <details v-for="group in groups" :key="group.title" name="menu">
        <summary>{{ group.title }} <AppIcon name="keyboard_arrow_down" /></summary>
        <div class="submenu"><NavigationGroup :group="group" /></div>
      </details>
      <NuxtLink to="/framework-for-business">For Business</NuxtLink>
      <NuxtLink to="/account"><AppIcon name="account_circle" />My account</NuxtLink>
      <button type="button" @click="ui.open('region')"><AppIcon name="language" />Choose region</button>
    </nav>
  </PanelShell>
</template>

<style scoped>
summary, nav > a, button {
  display: flex;
  align-items: center;
  font-size: 1.125rem;
  font-weight: 500;
  gap: 12px;
  min-height: 56px;
  text-decoration: none;
  width: 100%;
  border-bottom: 1px solid #dedede;
}
summary { list-style: none; justify-content: space-between; }
summary::-webkit-details-marker { display: none; }
details[open] summary span { transform: rotate(180deg); }
.submenu { padding: 18px 8px 26px; }
</style>
