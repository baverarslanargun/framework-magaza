import { useCartStore } from '~/stores/cart'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (!cart.count) return navigateTo('/cart')
})
