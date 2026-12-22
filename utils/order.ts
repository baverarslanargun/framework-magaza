import type { CartItem } from '../types/cart.ts'
import type { Product } from '../types/catalog.ts'
import type { Configurator, Dispatch } from '../types/configurator.ts'
import type { OrderLine } from '../types/account.ts'
import { orderLimit } from './bag.ts'
import { priceBuild } from './configuration.ts'

export function checkedLines(cart: CartItem[], products: Product[], systems: Configurator[]): OrderLine[] {
  if (orderLimit(cart)) throw new Error('limit')
  const quantities = new Map<string, number>()

  function reserve(product: Product, count: number) {
    const total = (quantities.get(product.sku) ?? 0) + count
    if (total > product.stock || !Number.isInteger(count) || count < 1) {
      throw new Error('stock')
    }
    quantities.set(product.sku, total)
  }

  return cart.map((line) => {
    const product = products.find(item => item.sku === line.sku)
    if (!product || !product.price) throw new Error('stock')
    reserve(product, line.quantity)
    let unit = product.price
    let options = ''
    let delivery: Dispatch | undefined
    if (product.model) {
      const config = line.configuration
      const data = systems.find(item => item.model.slug === product.model)
      if (!data || !config) throw new Error('configuration')
      const priced = priceBuild(data, { slug: product.slug, choices: config.choices, extras: config.extras })
      if (!priced || priced.model !== config.model) throw new Error('configuration')
      const preorder = priced.preorder ?? product.status === 'preorder'
      if (preorder !== line.preorder || config.batch !== priced.batch || config.ships !== priced.ships) {
        throw new Error('configuration')
      }
      if (config.labels.join('\n') !== priced.labels.join('\n')) throw new Error('configuration')
      if (priced.batch && priced.ships) delivery = { batch: priced.batch, ships: priced.ships }
      // Hazır paketlerde, ayrı satılmayan renkler de bulunabilir.
      const kit = data.versions.find(version => version.slug === product.slug)?.kit
      for (const id of priced.extras) {
        const part = [...data.cards, ...data.accessories].find(item => item.slug === id)
        if (!part && kit?.rows.some(row => row.items.some(item => item.slug === id))) continue
        if (!part) throw new Error('configuration')
        reserve(part, line.quantity)
      }
      unit = priced.total
      options = priced.labels.join('\n')
    }
    if (unit !== line.price) throw new Error('price')
    return {
      key: line.id, unit, quantity: line.quantity, name: product.title, stock: product.stock,
      image: product.images[0], slug: product.slug, sku: product.sku, options, ...delivery,
    }
  })
}
