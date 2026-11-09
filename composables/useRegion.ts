import type { Currency, Region } from '~/types/region'
import { storeToRefs } from 'pinia'
import { useUiStore } from '~/stores/ui'

// Örnek fiyatlar avro cinsinden tutulur. Sunumda canlı kur servisi kullanılmaz.
const regions: Region[] = [
  { country: 'France', currency: 'EUR', rate: 1, flag: '🇫🇷' },
  { country: 'Türkiye', currency: 'TRY', rate: 45, flag: '🇹🇷' },
  { country: 'United States', currency: 'USD', rate: 1.1, flag: '🇺🇸' },
]

export function useRegion() {
  const { currency } = storeToRefs(useUiStore())
  const region = computed(() => regions.find(item => item.currency === currency.value) ?? regions[0])

  function change(code: Currency) {
    currency.value = code
    localStorage.setItem('region', code)
  }

  function orderRegion(code?: Currency): Region {
    // İlk demo kaydındaki tutarlar zaten Türk lirası cinsinden.
    if (!code) return { country: 'Türkiye', currency: 'TRY', rate: 1, flag: '🇹🇷' }
    return regions.find(item => item.currency === code) ?? regions[0]
  }

  return { regions, region, currency, change, orderRegion }
}
