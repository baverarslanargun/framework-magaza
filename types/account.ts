import type { CartItem } from './cart'
import type { SavedBuild } from './configurator'
import type { Currency } from './region'

export interface FirebaseSettings {
  mode: string
  id: string
  app: string
  key: string
}

export interface Account {
  uid: string
  email: string
  name: string
}

export interface AccountBuild extends SavedBuild {
  id: string
  model: string
  savedAt: string
}

export interface Profile {
  name: string
  newsletter?: boolean
  configurations?: AccountBuild[]
}

export interface Address {
  id: string
  title: string
  name: string
  detail: string
  city: string
  phone: string
  country?: string
  postalCode?: string
}

export interface Review {
  sku?: string
  slug: string
  title: string
  rating: number
  comment: string
  created: string
}

export interface OrderLine {
  sku?: string
  key: string
  batch?: string
  ships?: string
  unit: number
  name: string
  slug: string
  options: string
  quantity: number
  stock: number
  image: string | number
}

export interface Order {
  id: string
  created: string
  method: string
  shipping: number
  deposit?: number
  lines: OrderLine[]
  address: Address
  total: number
  currency?: Currency
}

export interface Collections {
  users: Profile
  addresses: Address
  carts: CartItem
  favorites: string
  reviews: Review
  orders: Order
}
