import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  try {
    await auth.restore()
  } catch {
    return
  }
  if (auth.signedIn) return navigateTo('/account')
})
