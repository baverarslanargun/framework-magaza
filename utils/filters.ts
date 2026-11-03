import type { ListingKind, ProductQuery } from '../types/api.ts'

export function listingLocation(filters: ProductQuery, kind: ListingKind) {
  const values = { ...filters }
  let path = '/marketplace'
  if (values.q) {
    path = '/search'
  } else if (values.category) {
    path += '/' + values.category
    delete values.category
  } else if (values.campaign) {
    path = '/campaigns/' + values.campaign
    delete values.campaign
  } else if (kind === 'brand' && values.brand && !values.brand.includes(',')) {
    path = '/brands/' + values.brand
    delete values.brand
  }
  const query: Record<string, string> = {}
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== '' && !(key === 'page' && value === 1)) query[key] = String(value)
  }
  return { path, query }
}

export function toggleValue(list: string | undefined, value: string) {
  const values = list ? list.split(',') : []
  if (values.includes(value)) return values.filter(item => item !== value).join(',')
  return [...values, value].join(',')
}
