import type { Currency } from '~/types/region'
import { storeToRefs } from 'pinia'
import { useUiStore } from '~/stores/ui'

export function useRegion() {
  const { country, language } = storeToRefs(useUiStore())
  const region = computed(() => getLocation(country.value))
  const currency = computed(() => region.value.currency)
  const route = useRoute()
  const locationLink = computed(() => ({
    path: '/locale/edit',
    query: route.path === '/' || route.path === '/locale/edit' ? {} : { from: route.fullPath },
  }))

  function change(code: string, preferred: string) {
    country.value = getLocation(code).code
    language.value = countryLanguages(country.value).includes(preferred) ? preferred : 'English'
    localStorage.setItem('region', country.value)
    localStorage.setItem('language', language.value)
  }

  function orderRegion(code?: Currency) {
    // Para birimi kaydedilmeyen ilk örnek sipariş zaten Türk lirası cinsinden.
    if (!code) return { ...getLocation('tr'), rate: 1 }
    return locations.find(item => item.currency === code) ?? getLocation('fr')
  }

  return { regions: locations, region, language, currency, locationLink, change, orderRegion }
}
