import type { ComputerModel, Edition, ExploreTab, ModelDetail, ModelFeature, ModelResources } from '../types/model.ts'
import { products, readData } from './catalog.ts'

export const models = readData<ComputerModel>('models')
const editions = readData<Edition>('editions')
const tabs = readData<ExploreTab>('explore')
const handbooks = readData<ModelResources>('resources')
const stories = readData<{ slug: string; features: ModelFeature[] }>('features')

const portNames: Record<string, string> = {
  'usb-c-expansion-card': 'USB-C',
  'usb-a-2nd-gen-expansion-card': 'USB-A',
  'audio-expansion-card': 'Audio',
  'displayport-2nd-gen-expansion-card': 'DisplayPort',
  'hdmi-expansion-card-3rd-gen': 'HDMI',
  'microsd-2nd-gen-expansion-card': 'MicroSD',
  'sd-expansion-card': 'SD',
  'storage-expansion-card-2nd-gen': '250GB',
  'storage-expansion-card': '1TB',
  'ethernet-expansion-card': 'Ethernet',
}

function compatiblePorts(model: string) {
  return Object.entries(portNames).flatMap(([slug, label]) => {
    const product = products.find(item => item.slug === slug)
    return product?.compatibility.includes(model) ? [{ label, product }] : []
  })
}

export function modelDetail(model: ComputerModel): ModelDetail {
  const versions = model.editions.map((slug) => {
    const product = products.find(item => item.slug === slug)
    const edition = editions.find(item => item.slug === slug)
    if (!product || !edition) throw new Error('Eksik sürüm bilgisi')
    const gallery = edition.gallery.length ? edition.gallery : product.images
    return { ...edition, product, gallery }
  })
  const features = stories.find(item => item.slug === model.slug)?.features ?? []
  const ports = features.some(item => item.format === 'ports') ? compatiblePorts(model.slug) : []
  const resources = handbooks.find(item => item.slug === model.slug)
  if (!resources) throw new Error('Model rehberi eksik')
  const explore = tabs.filter(item => item.slug === model.slug)
  return { model, versions, features, ports, resources, explore }
}
