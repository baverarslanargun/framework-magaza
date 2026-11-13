import { countries, rates } from '../data/regions'
import type { LocationOption } from '../types/region'

export const locations: LocationOption[] = countries.map(item => ({
  ...item, flag: '/flags/' + item.code + '.svg', rate: rates[item.currency],
}))

export function getLocation(code: string | null) {
  // Eski sürüm sadece üç para biriminden birini saklıyordu.
  const legacy: Record<string, string> = { EUR: 'fr', USD: 'us', TRY: 'tr' }
  const id = code ? legacy[code] ?? code : 'fr'
  return locations.find(item => item.code === id) ?? locations.find(item => item.code === 'fr')!
}

export function countryLanguages(code: string) {
  if (code === 'fr' || code === 'ca' || code === 'be') return ['English', 'French']
  if (['at', 'de', 'ch'].includes(code)) return ['English', 'German']
  return ['English']
}
