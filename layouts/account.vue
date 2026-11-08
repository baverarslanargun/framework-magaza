<script setup lang="ts">
defineOptions({ name: 'AccountLayout' })
</script>

<template>
  <div>
    <a class="skip-link" href="#content">Skip to account</a>
    <SiteHeader />
    <div class="wrap section account">
      <AccountNavigation />
      <main id="content" tabindex="-1"><slot /></main>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.account { display: grid; gap: 36px; min-height: 65vh; max-width: 1128px; }
main { min-width: 0; }
@media (min-width: 900px) { .account { grid-template-columns: 220px 1fr; gap: 64px; } }
</style>
