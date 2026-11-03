import type { Region } from '../types/region.ts'

export function formatPrice(amount: number, region: Region, showCents = false) {
  const value = Math.round(amount * region.rate * 100) / 100
  const digits = showCents || !Number.isInteger(value) ? 2 : 0
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: region.currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}
