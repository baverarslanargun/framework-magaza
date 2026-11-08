import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  try {
    await auth.restore()
  } catch {
    return navigateTo({ path: '/sign-in', query: { next: to.fullPath, retry: '1' } })
  }
  if (!auth.signedIn) return navigateTo({ path: '/sign-in', query: { next: to.fullPath } })
})
