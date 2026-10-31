<script setup lang="ts">
import { companyLinks, productMenus, supportLinks } from '~/data/navigation'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const groups = [
  ...productMenus,
  { title: 'Destek', links: supportLinks },
  { title: 'Hakkımızda', links: companyLinks },
]
</script>

<template>
  <PanelShell side="left" title="Menü" @close="ui.close">
    <nav aria-label="Mobil menü" @click="($event.target as Element).closest('a') && ui.close()">
      <details v-for="group in groups" :key="group.title" name="menu">
        <summary>{{ group.title }} <AppIcon name="keyboard_arrow_down" /></summary>
        <div class="submenu"><NavigationGroup :group="group" /></div>
      </details>
      <NuxtLink to="/kurumsal">Kurumsal</NuxtLink>
      <NuxtLink to="/hesap"><AppIcon name="account_circle" />Hesabım</NuxtLink>
      <button type="button" @click="ui.open('region')"><AppIcon name="language" />Bölge seçimi</button>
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
