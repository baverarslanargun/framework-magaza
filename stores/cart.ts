import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Product } from '../types/catalog.ts'
import type { CartItem, Configuration } from '../types/cart.ts'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.quantity * item.price, 0))

  function remaining(sku: string, stock: number, exceptId?: string) {
    const reserved = items.value
      .filter(item => item.sku === sku && item.id !== exceptId)
      .reduce((sum, item) => sum + item.quantity, 0)
    return Math.max(stock - reserved, 0)
  }

  function add(product: Product, quantity: number, configuration?: Configuration, editId?: string) {
    if (!Number.isInteger(quantity) || quantity < 1 || !product.price) return false
    if (quantity > remaining(product.sku, product.stock, editId)) return false
    const existing = items.value.find(item => item.sku === product.sku && !item.configuration)
    if (existing && !configuration && !editId) {
      existing.quantity += quantity
      return true
    }

    const line: CartItem = {
      id: editId || crypto.randomUUID(),
      sku: product.sku,
      slug: product.slug,
      title: product.title,
      image: product.images[0],
      price: configuration?.total ?? product.price,
      quantity,
      stock: product.stock,
      preorder: product.status === 'preorder',
    }
    if (configuration) line.configuration = configuration

    if (editId) {
      const index = items.value.findIndex(item => item.id === editId)
      if (index < 0) return false
      items.value[index] = line
    } else {
      items.value.push(line)
    }
    return true
  }

  function update(id: string, value: number) {
    const item = items.value.find(line => line.id === id)
    if (!item || !Number.isInteger(value) || value < 1) return
    if (value <= remaining(item.sku, item.stock, id)) item.quantity = value
  }

  function remove(id: string) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  return { items, count, subtotal, add, remaining, remove, update, clear }
})
