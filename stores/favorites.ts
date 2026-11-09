import { defineStore } from 'pinia'
import { useUiStore } from '~/stores/ui'
import type { FirebaseClient } from '~/services/firebase'

export const useFavoritesStore = defineStore('favorites', () => {
  const ui = useUiStore()
  const toast = useToast()
  const skus = ref<string[]>([])
  const busy = ref(false)
  let client: FirebaseClient | undefined

  async function connect(account?: FirebaseClient) {
    skus.value = account ? await account.read('favorites') : []
    client = account
  }

  async function toggle(sku: string) {
    if (!client) {
      ui.open('login')
      return
    }
    if (busy.value) return
    busy.value = true
    const saved = skus.value.includes(sku)
    const next = saved ? skus.value.filter(id => id !== sku) : [sku, ...skus.value]
    const account = client
    try {
      await account.save('favorites', next)
      if (account !== client) return
      skus.value = next
      toast(saved ? 'Removed from favorites.' : 'Saved to favorites.')
    } catch {
      toast('Favorites couldn’t be updated. Check your connection and try again.')
    } finally {
      busy.value = false
    }
  }

  return { skus, busy, connect, toggle }
})
