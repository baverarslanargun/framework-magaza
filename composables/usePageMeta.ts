import type { MaybeRefOrGetter } from 'vue'

export function usePageMeta(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string>,
  image: MaybeRefOrGetter<string> = '/favicon.png',
) {
  const url = useRequestURL()
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title),
    ogDescription: () => toValue(description),
    ogType: 'website',
    ogSiteName: 'Framework',
    ogLocale: 'en_GB',
    ogUrl: url.href,
    ogImage: () => new URL(toValue(image), url.origin).href,
  })
}
