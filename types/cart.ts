export interface Configuration {
  model: string
  choices: Record<string, string>
  extras: string[]
  labels: string[]
  total: number
  preorder?: boolean
  batch?: string
  ships?: string
}

export interface CartItem {
  id: string
  sku: string
  slug: string
  title: string
  image: string
  price: number
  quantity: number
  stock: number
  preorder: boolean
  configuration?: Configuration
}
