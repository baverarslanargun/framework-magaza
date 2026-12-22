export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const { current, productFocus } = useRouter().options.history.state
  // Geri dönüşte konumu ProductGrid ayarlar. İkinci kaydırma, sonraki karta geçişi bozabilir.
  if (current === to.fullPath && productFocus) to.meta.scrollToTop = false
})
