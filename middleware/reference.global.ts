export default defineNuxtRouteMiddleware((to) => {
  const { computerEditions } = useAppConfig()
  const destination = referenceLocation(to.path, to.query, computerEditions)
  if (destination) return navigateTo({ ...destination, hash: to.hash })
})
