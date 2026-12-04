import type { Configurator, SavedBuild } from '~/types/configurator'
import { useAuthStore } from '~/stores/auth'

export function useSavedConfiguration(data: Configurator, restore: (build: SavedBuild) => void) {
  const auth = useAuthStore()
  const route = useRoute()
  const toast = useToast()
  const model = data.model.slug
  const key = 'pending-configuration:' + model
  const saving = ref(false)
  const previous = ref<SavedBuild>()

  function load(raw: string | null) {
    if (!raw) return
    const saved: SavedBuild = JSON.parse(raw)
    if (saved && priceBuild(data, saved)) return saved
  }

  async function save(build: SavedBuild) {
    if (saving.value) return
    saving.value = true
    try {
      if (!auth.ready && localStorage.getItem('signed-in')) await auth.restore()
      if (!auth.signedIn) {
        sessionStorage.setItem(key, JSON.stringify(build))
        const query = { product: build.slug, edit: route.query.edit, draft: '1' }
        await navigateTo({ path: route.path, query }, { replace: true })
        return await navigateTo({ path: '/signup', query: { next: '/configure/' + model + '?resume=1' } })
      }
      const saved = await auth.saveBuild(model, build)
      sessionStorage.removeItem(key)
      if (!route.query.edit) {
        await navigateTo({ path: '/configure/' + model, query: { product: build.slug, saved } }, { replace: true })
      }
      toast('Configuration saved. Open Saved configurations in your account to find it again.')
    } catch {
      toast('We couldn’t save your configuration. Check your connection and browser storage, then try again.')
    } finally {
      saving.value = false
    }
  }

  async function resume() {
    try {
      if (route.query.saved) {
        await auth.restore()
        const build = auth.builds.find(item => item.id === route.query.saved && item.model === model)
        if (build && priceBuild(data, build)) restore(build)
        else toast('This configuration is no longer available. Review your saved configurations.')
        return
      }
      if (route.query.resume === '1' || route.query.draft === '1') {
        const draft = load(sessionStorage.getItem(key))
        if (!draft) {
          toast('This configuration has expired. Choose your options again.')
          return
        }
        const back = route.query.draft === '1'
        restore(draft)
        if (back) return
        await auth.restore()
        if (auth.signedIn) await save(draft)
        return
      }
      // Önceki sürümde yalnızca bu tarayıcıya kaydedilen seçimler kullanılabilir kalsın.
      previous.value = load(localStorage.getItem('configuration:' + model))
    } catch {
      toast('We couldn’t load your configuration. Check your connection and try again.')
    }
  }

  onMounted(resume)
  return { save, saving, previous }
}
