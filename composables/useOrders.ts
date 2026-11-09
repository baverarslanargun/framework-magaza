import { useAuthStore } from '~/stores/auth'
import type { Order } from '~/types/account'

export function useOrders() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  return useAsyncData('orders:' + auth.user?.uid, async () => {
    const client = await $firebase()
    return client.read('orders')
  }, { server: false, default: (): Order[] => [] })
}
