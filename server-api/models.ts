import type { ComputerModel, Edition, ModelDetail } from '../types/model.ts'
import { products, readData } from './catalog.ts'

export const models = readData<ComputerModel>('models')
const editions = readData<Edition>('editions')

export function modelDetail(model: ComputerModel): ModelDetail {
  const versions = model.editions.map((slug) => {
    const product = products.find(item => item.slug === slug)
    const edition = editions.find(item => item.slug === slug)
    if (!product || !edition) throw new Error('Eksik sürüm bilgisi')
    const gallery = edition.gallery.length ? edition.gallery : product.images
    return { ...edition, product, gallery }
  })
  return { model, versions }
}
