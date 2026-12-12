import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { computerDeposit, computerSlots, mergeBag, orderLimit, readGuestBag } from '../utils/bag.ts'
import type { FirebaseClient } from '../services/firebase.ts'
import type { Product } from '../types/catalog.ts'
import type { CartItem, Configuration } from '../types/cart.ts'

type CartClient = Pick<FirebaseClient, 'read' | 'save'>

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const ready = ref(false)
  const failed = ref(false)
  let queue = Promise.resolve()
  let remote: CartClient | undefined
  let revision = 0
  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.quantity * item.price, 0))

  const freeShipping = computed(() => items.value.some(item => item.configuration))
  const deposit = computed(() => {
    const preorders = items.value.filter(item => item.configuration && item.preorder)
    return preorders.length * computerDeposit
  })
  const limit = computed(() => orderLimit(items.value))

  function remaining(sku: string, stock: number, exceptId?: string, preorder?: boolean) {
    const reserved = items.value
      .filter(item => item.sku === sku && item.id !== exceptId)
      .reduce((sum, item) => sum + item.quantity, 0)
    const capacity = preorder === undefined ? stock : computerSlots(items.value, preorder, exceptId)
    return Math.max(0, Math.min(stock - reserved, capacity))
  }

  function add(product: Product, quantity: number, configuration?: Configuration, editId?: string) {
    if (!Number.isInteger(quantity) || quantity < 1 || !product.price) return false
    const preorder = configuration?.preorder ?? product.status === 'preorder'
    if (quantity > remaining(product.sku, product.stock, editId, configuration ? preorder : undefined)) return false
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
      preorder,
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
    const max = remaining(item.sku, item.stock, id, item.configuration ? item.preorder : undefined)
    if (value <= max || value < item.quantity) item.quantity = value
  }

  function remove(id: string) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  function replaceItems(next: CartItem[]) {
    // Okunan sepeti veya tamamlanmış siparişi tekrar Firestore'a yazma.
    revision++
    ready.value = false
    items.value = next
    failed.value = false
    ready.value = true
  }

  function notifyTabs(event: 'cart' | 'order') {
    try {
      localStorage.setItem('account-bag-change', event + ':' + crypto.randomUUID())
    } catch {
      // Yerel depolama kapalıysa diğer sekme yeni sepeti sayfa yenilenince okur.
    }
  }

  function markOrdered() {
    replaceItems([])
    notifyTabs('order')
  }

  function loadGuest() {
    remote = undefined
    replaceItems(readGuestBag())
  }

  async function loadAccount(client: CartClient) {
    const saved = await client.read('carts')
    const guest = readGuestBag()
    const merged = mergeBag(saved, guest)
    if (guest.length) {
      await client.save('carts', merged)
      localStorage.removeItem('guest-bag')
    }
    remote = client
    replaceItems(merged)
  }

  async function refreshAccount() {
    const client = remote
    if (!client) return
    const request = ++revision
    await queue
    if (revision !== request) return
    const saved = await client.read('carts')
    if (revision === request) replaceItems(mergeBag([], saved))
  }

  function persist() {
    if (!ready.value) return
    revision++
    const client = remote
    const snapshot = JSON.stringify(items.value)
    if (!client) {
      try {
        localStorage.setItem('guest-bag', snapshot)
        failed.value = false
      } catch {
        failed.value = true
      }
      return
    }
    // Hızlı adet değişimlerinde eski kayıt son seçimin üzerine yazmasın.
    queue = queue.then(async () => {
      if (client !== remote) return
      try {
        await client.save('carts', JSON.parse(snapshot) as CartItem[])
        failed.value = false
        notifyTabs('cart')
      } catch {
        failed.value = true
      }
    })
  }

  watch(items, persist, { deep: true, flush: 'sync' })
  return {
    items, count, subtotal, limit, deposit, freeShipping, add, remaining, remove, update, clear, ready, failed,
    loadGuest, loadAccount, refreshAccount, markOrdered, persist, waitForSave: () => queue,
  }
})
