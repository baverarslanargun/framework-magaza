export default defineNuxtRouteMiddleware((to) => {
  const destination = referenceLocation(to.path, to.query)
  if (destination) return navigateTo({ ...destination, hash: to.hash }, { replace: true })
})
