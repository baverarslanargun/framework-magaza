import { useCartStore } from '~/stores/cart'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (!cart.count || cart.limit) return navigateTo('/cart')
})
