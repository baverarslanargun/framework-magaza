<script setup lang="ts">
defineOptions({ name: 'CheckoutLayout' })
</script>

<template>
  <div>
    <a class="skip-link" href="#content">Skip to checkout</a>
    <header>
      <NuxtLink to="/"><BrandLogo /></NuxtLink>
      <NuxtLink to="/cart" class="row"><AppIcon name="shopping_bag" />Back to bag</NuxtLink>
    </header>
    <div class="wrap section checkout">
      <main id="content" class="stack" tabindex="-1">
        <CheckoutSteps />
        <slot />
      </main>
      <CheckoutSummary />
    </div>
  </div>
</template>

<style scoped>
header { display: flex; justify-content: space-between; padding-inline: var(--gutter); height: var(--nav-height); align-items: center; background: var(--paper); border-bottom: 1px solid #ddd; }
header a { text-decoration: none; font-weight: 500; }
.checkout { max-width: 1140px; display: grid; align-items: start; gap: 36px; }
@media (min-width: 900px) { .checkout { grid-template-columns: minmax(0, 3fr) minmax(320px, 2fr); gap: 6%; } }
@media (max-width: 480px) { header img { width: 130px; } header .row { font-size: .8125rem; gap: 4px; } }
</style>
