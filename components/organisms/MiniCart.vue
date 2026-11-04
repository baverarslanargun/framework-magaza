<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import { useCartStore } from '~/stores/cart'

const ui = useUiStore()
const cart = useCartStore()
const { region } = useRegion()
</script>

<template>
  <PanelShell side="right" :title="'Shopping bag (' + cart.count + ')'" @close="ui.close">
    <BagItems />
    <template #footer>
      <div v-if="cart.count" class="stack">
        <div class="total">Subtotal <strong><PriceText :amount="cart.subtotal" :region="region" cents /></strong></div>
        <NuxtLink class="btn" to="/cart" @click="ui.close">View bag</NuxtLink>
        <NuxtLink class="btn outline" to="/checkout/address">Checkout</NuxtLink>
      </div>
      <AppButton v-else class="full" variant="outline" @click="ui.close">Continue shopping</AppButton>
    </template>
  </PanelShell>
</template>

<style scoped>
.total { display: flex; align-items: center; justify-content: space-between; font-size: 1.125rem; }
</style>
