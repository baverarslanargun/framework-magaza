import { defineStore } from 'pinia'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import type { Address } from '~/types/account'
import type { ShippingMethod } from '~/types/checkout'

export const useCheckoutStore = defineStore('checkout', () => {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  const cart = useCartStore()
  const address = ref<Address>()
  const shipping = ref('')
  const methods = computed<ShippingMethod[]>(() => [
    { id: 'standard', name: 'Standard', estimate: '3 to 5 business days', price: cart.freeShipping ? 0 : 9 },
    { id: 'express', name: 'Express', estimate: '1 to 2 business days', price: 19 },
  ])
  const method = computed(() => methods.value.find(item => item.id === shipping.value))
  const total = computed(() => cart.subtotal + (method.value?.price ?? 0))
  const key = computed(() => 'checkout:' + auth.user?.uid)

  function save() {
    sessionStorage.setItem(key.value, JSON.stringify({ addressId: address.value?.id, method: shipping.value }))
  }

  function selectAddress(item: Address) {
    if (item.id !== address.value?.id) shipping.value = ''
    address.value = item
    save()
  }

  function selectShipping(id: string) {
    shipping.value = id
    save()
  }

  async function restore() {
    const raw = sessionStorage.getItem(key.value)
    if (!raw) return
    const saved = JSON.parse(raw) as { addressId: string; method: string }
    const client = await $firebase()
    const addresses = await client.read('addresses')
    address.value = addresses.find(item => item.id === saved.addressId)
    shipping.value = address.value ? saved.method : ''
  }

  function clear() {
    sessionStorage.removeItem(key.value)
    address.value = undefined
    shipping.value = ''
  }

  watch(() => auth.user?.uid, () => {
    address.value = undefined
    shipping.value = ''
  })

  return { address, methods, shipping, method, total, selectAddress, selectShipping, restore, clear }
})
