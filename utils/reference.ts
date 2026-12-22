import type { LocationQuery } from 'vue-router'

function compatibleModels(value: LocationQuery[string]) {
  const values = Array.isArray(value) ? value : [value]
  const models = values.map(item => {
    const key = item?.trim().split('_')[0]
    if (key === 'chromebook') return 'laptop13'
    if (key === 'wireless-keyboard') return 'keyboard'
    return key
  })
  return [...new Set(models.filter(Boolean))].join(',')
}

function marketplaceQuery(source: LocationQuery) {
  const query = { ...source }
  if (query['compatibility[]']) query.compatibility = compatibleModels(query['compatibility[]'])
  if (query['outlet[]']) query.campaign = 'outlet'
  if (query['availability[]']) {
    query.status = String(query['availability[]']).replaceAll('in_stock', 'available').replaceAll('_', '-')
  }
  delete query['compatibility[]']
  delete query['outlet[]']
  delete query['availability[]']
  return query
}

// Yerel arşivdeki adresleri mağazanın kısa rotalarına çevirir.
export function referenceLocation(original: string, query: LocationQuery, editions: string[] = []) {
  const path = original.replace(/^\/fr\/en(?=\/|$)/, '') || '/'
  if (!/^\/[a-z0-9_/-]*$/.test(path) || path.startsWith('//')) return
  const support = path.match(/^\/(desktop|laptop12|laptop13|laptop13pro|laptop16)-support$/)
  if (support) return { path: '/' + support[1], query: { tab: 'downloads-and-guides' } }

  const config = path.match(/^\/products\/([a-z0-9-]+)\/(configuration\/new|comparison|help)$/)
  const faq = path.match(/^\/product_faqs\/([a-z0-9-]+)$/)
  const slug = path.match(/^\/products\/([a-z0-9-]+)$/)?.[1]
  const edition = slug && editions.includes(slug) ? slug : undefined
  const product = config?.[1] || faq?.[1] || edition
  if (product) {
    const target: LocationQuery = { product }
    if (config?.[2] === 'comparison') target.compare = '1'
    if (config?.[2] === 'help') target.details = query.helpable_id
    if (faq) target.faq = query.faqable_id
    return { path: '/configure/' + product.split('-')[0], query: target }
  }

  if (path === '/products/framework-wireless-touchpad-keyboard') return { path: '/keyboard', query }
  if (path.startsWith('/products/wd_black-')) return { path: path.replace('wd_black', 'wd-black'), query }
  if (path === '/blog/category/e-waste') return { path: '/blog/category/environment', query }
  if (path.startsWith('/marketplace') && Object.keys(query).some(key => ['compatibility[]', 'availability[]', 'outlet[]'].includes(key))) {
    return { path, query: marketplaceQuery(query) }
  }
  if (path !== original) return { path, query }
}
