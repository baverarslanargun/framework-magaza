import { useCartStore } from '~/stores/cart'
import { useCheckoutStore } from '~/stores/checkout'
import type { Product } from '~/types/catalog'
import type { Configurator } from '~/types/configurator'
import type { Order } from '~/types/account'

export function usePlaceOrder() {
  const cart = useCartStore()
  const checkout = useCheckoutStore()
  const api = useCatalogApi()
  const { $firebase } = useNuxtApp()
  const { currency } = useRegion()
  const busy = ref(false)
  const problem = ref('')

  async function checkItems() {
    const products: Product[] = []
    const ids = [...new Set(cart.items.map(line => line.sku))]
    for (let i = 0; i < ids.length; i += 50) {
      const sku = ids.slice(i, i + 50).join(',')
      products.push(...await api<Product[]>('/selection', { query: { sku } }))
    }
    const names = new Set(products.map(product => product.model).filter(Boolean))
    const systems = await Promise.all([...names].map(name => api<Configurator>('/configurations/' + name)))
    return checkedLines(cart.items, products, systems)
  }

  async function submit() {
    const { method, address } = checkout
    if (!method || !address || !cart.count || busy.value) return
    if (cart.limit) {
      problem.value = cart.limit
      return
    }
    busy.value = true
    problem.value = ''
    const bag = JSON.stringify(cart.items)
    try {
      const lines = await checkItems()
      await cart.waitForSave()
      const client = await $firebase()
      if (bag !== JSON.stringify(cart.items) || cart.failed) {
        problem.value = 'Your bag changed or could not be saved. Review it before placing the order.'
        return
      }
      const order: Order = {
        id: 'FW-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
        created: new Date().toISOString(),
        ...(cart.deposit ? { deposit: cart.deposit } : {}),
        method: method.name, shipping: method.price, currency: currency.value,
        address: { ...address }, lines, total: checkout.total,
      }
      await client.placeOrder(order)
      cart.markOrdered()
      checkout.clear()
      return order.id
    } catch (error) {
      const reason = error instanceof Error ? error.message : ''
      if (reason === 'cart-changed') {
        problem.value = 'Your bag changed in another tab. Review your bag and order history before trying again.'
        await cart.refreshAccount().catch(() => {
          problem.value = 'Your bag changed and could not be reloaded. Check your connection and refresh the page.'
        })
        return
      }
      problem.value = ['price', 'stock', 'configuration'].includes(reason)
        ? 'Price or availability has changed. Check your bag and add the affected item again.'
        : 'The order couldn’t be confirmed. Check your connection and your order history before trying again.'
    } finally {
      busy.value = false
    }
  }
  return { busy, problem, submit }
}
