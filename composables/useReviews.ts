import type { Review } from '~/types/account'
import { useAuthStore } from '~/stores/auth'

export function useReviews() {
  const { $firebase } = useNuxtApp()
  const auth = useAuthStore()
  const toast = useToast()
  const busy = ref(false)
  const problem = ref('')
  const key = computed(() => 'reviews:' + (auth.user?.uid ?? 'guest'))
  const state = useAsyncData(key, async () => {
    if (!auth.user) return []
    const client = await $firebase()
    return client.read('reviews')
  }, { server: false, default: (): Review[] => [] })

  async function update(slug: string, review?: Review) {
    if (busy.value) return false
    busy.value = true
    problem.value = ''
    try {
      const items = state.data.value.filter(item => item.slug !== slug)
      if (review) items.unshift(review)
      const client = await $firebase()
      await client.save('reviews', items)
      state.data.value = items
      toast(review ? 'Review saved.' : 'Review removed.')
      return true
    } catch {
      problem.value = 'Your review couldn’t be updated. Check your connection and try again.'
      return false
    } finally {
      busy.value = false
    }
  }

  return { ...state, busy, problem, update }
}
