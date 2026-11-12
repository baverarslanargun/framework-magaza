import { readFileSync } from 'node:fs'
import type { Banner, Brand, Campaign, Category, Product } from '../types/catalog.ts'
import type { ProductDetail } from '../types/api.ts'

export function readData<T>(name: string): T[] {
  const file = new URL('./data/' + name + '.json', import.meta.url)
  return JSON.parse(readFileSync(file, 'utf8')) as T[]
}

export const products = [
  ...readData<Product>('systems'),
  ...readData<Product>('keyboards'),
  ...readData<Product>('parts'),
]
export const categories = readData<Category>('categories')
export const brands = readData<Brand>('brands')
export const banners = readData<Banner>('banners')
export const campaigns = readData<Campaign>('campaigns')

const descriptions: Record<string, string> = {
  'laptop12-intel-series3-edu': 'A preconfigured Laptop 12 for schools. Choose a processor. Both editions include Windows 11 Pro and a gray US English keyboard.',
  'usb-c-expansion-card': 'Bring a USB-C port to the side of your laptop where you need it. Connect a display, charge your computer or plug in storage. The speed, display modes and charging support depend on your mainboard and the slot you choose. Check the compatibility guide before deciding where to place your card.',
  'usb-a-2nd-gen-expansion-card': 'Use a familiar USB-A port for a keyboard, mouse or flash drive. The second generation card fits into the same expansion bay and can move to another slot whenever your desk setup changes.',
  'framework-wireless-touchpad-keyboard': 'Type, scroll and click from the couch. Switch between your paired devices, use the USB-A receiver or connect a USB-C cable. The battery, controller and keys are replaceable.',
  'framework-laptop-sleeve': 'A soft-lined sleeve for carrying your laptop between home, class and work. Choose a color and check the compatible models for the correct fit.',
  'laptop12-stylus': 'Sketch on the touchscreen or mark up your notes with the Laptop 12 in tablet mode. Pick the color you want and replace the tip when it wears out.',
  'power-adapter-240w': 'Charge a Laptop 16 through USB-C at a desk or on the go. Select the AC plug that matches your wall socket.',
}

export function productDetail(product: Product): ProductDetail {
  const category = categories.find(item => item.slug === product.categories[0])
  const brand = brands.find(item => item.slug === product.brand)
  if (!category || !brand) throw new Error('Eksik katalog bilgisi')
  const variants = products.filter(item => item.group === product.group)
  const related = products.filter(item =>
    !item.educationOnly && item.group !== product.group && item.stock > 0 &&
    item.categories.some(category => product.categories.includes(category)),
  )
  const description = descriptions[product.group] || category.description
  return { product, brand, category, description, variants, related: related.slice(0, 4) }
}
