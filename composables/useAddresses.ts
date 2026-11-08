import { useAuthStore } from '~/stores/auth'

export function useAddresses() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  return useAsyncData('addresses:' + auth.user?.uid, async () => {
    const client = await $firebase()
    return client.read('addresses')
  }, { server: false, default: () => [] })
}
