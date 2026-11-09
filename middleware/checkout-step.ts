import { useCheckoutStore } from '~/stores/checkout'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const checkout = useCheckoutStore()
  try {
    await checkout.restore()
  } catch {
    checkout.clear()
    return navigateTo('/checkout/address')
  }
  if (!checkout.address) return navigateTo('/checkout/address')
  if (to.path === '/checkout/payment' && !checkout.method) return navigateTo('/checkout/shipping')
})
