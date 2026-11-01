export function useCatalogApi() {
  const baseURL = useRuntimeConfig().public.apiBase
  return $fetch.create({ baseURL, retry: 0, timeout: 8000 })
}
