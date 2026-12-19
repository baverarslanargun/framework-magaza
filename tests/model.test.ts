import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'vitest'
import { products } from '../server-api/catalog.ts'
import { modelDetail, models } from '../server-api/models.ts'

test('her model kendi kılavuzlarını ve sürüme ait teknik özellikleri gösterir', () => {
  for (const model of models) {
    const { versions, resources } = modelDetail(model)
    assert.equal(resources.slug, model.slug)
    assert.ok(resources.guides.length > 0)
    for (const version of versions) {
      assert.ok(version.fields.length > 0)
      assert.equal(version.slug, version.product.slug)
      for (const field of version.fields) assert.ok(field.lines.length)
    }
    for (const { cards } of resources.guides) {
      for (const card of cards) {
        if (card.image) assert.ok(existsSync('public' + card.image))
        assert.ok(card.body || card.links.length)
        for (const link of card.links) assert.match(link.href, /^(https:\/\/|\/[^/])/)
      }
    }
  }
})

test('teknik özellikler sürüme göre resim, bağlantı ve başlık içerir', () => {
  const versions = models.flatMap(model => modelDetail(model).versions)
  for (const { fields, slug } of versions) {
    const labels = fields.map(field => field.label)
    assert.equal(new Set(labels).size, labels.length, slug)
    for (const name of ['Release Year', 'Assembly', 'Connectivity', 'Repairability', 'Warranty']) {
      assert.ok(labels.includes(name), slug + ' ' + name)
    }
    if (!slug.endsWith('intel-ultra-1')) assert.ok(labels.includes('In the box'), slug)
    const rows = fields.flatMap(field => field.lines)
    for (const line of rows) {
      assert.ok(line.text.trim() || line.image, slug)
      if (line.image) {
        assert.ok(existsSync('public' + line.image), line.image)
        assert.ok(line.width && line.height, line.image)
      }
      if (line.href) assert.match(line.href, /^(https:\/\/|\/[^/])/)
    }
    if (slug.startsWith('laptop13pro')) {
      const ports = fields.find(field => field.label === 'Interfaces')?.lines
      const type = slug.includes('intel') ? 'intel' : 'amd'
      assert.ok(ports?.some(line => line.image?.includes('ports-' + type)))
      assert.ok(ports?.some(line => !line.image && line.text.includes(type === 'intel' ? 'Thunderbolt' : 'USB4')))
    }
  }
})

test('7040 hazır sürümde özellik tablosu liste fiyatını, satın alma kartı indirimli fiyatı gösterir', () => {
  const laptop = models.find(model => model.slug === 'laptop16')!
  const ready = modelDetail(laptop).versions.find(item => item.slug === 'laptop16-amd-7040')!
  assert.equal(ready.listPrice, 2069)
  assert.equal(ready.product.price, 1799)
})

test('model kartları hazır ve DIY ürünlerin kendi yapılandırmalarını açar', () => {
  for (const model of models.filter(item => item.slug.startsWith('laptop'))) {
    const { features } = modelDetail(model)
    const cards = features.find(item => item.format === 'editions')?.cards
    assert.ok(cards)
    const order = model.slug === 'laptop13' ? [1, 0] : [0, 1]
    assert.deepEqual(cards.map(card => card.href),
      order.map(index => '/configure/' + model.slug + '?product=' + model.editions[index]))
    for (const card of cards) {
      assert.equal(card.action, 'Configure now')
      assert.ok(card.media && existsSync('public' + card.media.image))
      assert.ok(card.badge && card.body)
    }
  }
})

test('model tanıtımlarındaki medya dosyaları ve sayfa içi bağlantılar kullanılabilir', () => {
  for (const model of models.filter(item => item.slug.startsWith('laptop'))) {
    const { features } = modelDetail(model)
    for (const feature of features) {
      assert.ok(feature.title.length < 190, model.slug)
      const media = [feature.media, feature.extra, ...feature.cards?.map(card => card.media) ?? []]
      for (const file of media) {
        if (!file) continue
        assert.ok(file.width && file.height && file.alt, file.image)
        if (file.mobile && ['business', 'speakers'].includes(feature.format ?? '')) {
          assert.ok(file.mobileWidth && file.mobileHeight, file.mobile)
        }
        for (const path of [file.image, file.video, file.mobile, file.mobileVideo]) {
          if (path) assert.ok(existsSync('public' + path), path)
        }
      }
      if (!feature.href?.startsWith('/' + model.slug + '?tab=')) continue
      const tab = feature.href.split('?tab=')[1]
      assert.ok(model.tabs.includes(tab), feature.href)
    }
  }
})

test('Laptop 13 bağlantı kartı videosunu, dört donanım detayını ve ölçülerini gösterir', () => {
  const laptop = models.find(item => item.slug === 'laptop13')!
  const { features } = modelDetail(laptop)
  const ports = features.find(item => item.format === 'ports')
  assert.ok(ports?.media?.video)
  const showcase = features.find(item => item.format === 'showcase')
  assert.deepEqual(showcase?.cards?.map(card => card.title), ['Battery', 'Screen', 'Webcam', 'Keyboard'])
  const dimensions = features.find(item => item.format === 'dimensions')
  assert.deepEqual(dimensions?.cards?.map(card => card.body), ['Width', 'Depth', 'Height', 'Weight'])
})

test('Laptop 16 bileşenleri doğru görselleri ve beş topluluk projesini kullanır', () => {
  const laptop = models.find(item => item.slug === 'laptop16')!
  const { features } = modelDetail(laptop)
  const sizes = features.find(item => item.format === 'sizes')
  assert.match(sizes?.media?.image ?? '', /dimensions.svg$/)
  assert.ok(sizes?.media?.mobile)
  assert.equal(sizes?.cards?.length, 2)
  const community = features.find(item => item.format === 'community')
  assert.equal(community?.cards?.length, 5)
  for (const card of community?.cards ?? []) {
    assert.ok(card.media)
    assert.match(card.href ?? '', /^https:\/\/(github.com|community.frame.work)\//)
  }
})

test('13 Pro pil karşılaştırmasında iki ayrı video ve dört ölçüm var', () => {
  const laptop = models.find(item => item.slug === 'laptop13pro')!
  const { features } = modelDetail(laptop)
  const battery = features.find(item => item.format === 'runtime')
  assert.ok(battery?.media?.video && battery.media.mobileVideo)
  assert.notEqual(battery.media.video, battery.media.mobileVideo)
  assert.notEqual(battery.media.video, features[0]?.cards?.[0]?.media?.video)
  assert.deepEqual(battery.cards?.map(card => card.title), ['20 hours', '17 hours', '11 hours', '7 days'])
  assert.equal(battery.cards?.filter(card => card.href).length, 2)
  assert.ok(features.find(item => item.format === 'processor')?.body.includes('ϟ'))
})

test('13 Pro bağlantı kartlarını, onarım parçalarını ve Linux bağlantısını ayırır', () => {
  const laptop = models.find(item => item.slug === 'laptop13pro')!
  const { features } = modelDetail(laptop)
  const ports = features.find(item => item.format === 'ports')
  assert.equal(ports?.cards?.length, 10)
  assert.ok(ports?.cards?.every(card => card.media?.image.endsWith('.svg')))
  const maintenance = features.find(item => item.format === 'maintenance')
  assert.equal(maintenance?.cards?.[1]?.href, '/marketplace')
  const linux = features.find(item => item.format === 'distribution')
  assert.equal(linux?.href, '/linux')
  assert.ok(linux?.extra?.mobile)
})

test('13 Pro gövde ölçülerini, gizlilik anahtarlarını ve kaynak bağlantılarını gösterir', () => {
  const laptop = models.find(item => item.slug === 'laptop13pro')!
  const { features } = modelDetail(laptop)
  const frame = features.find(item => item.format === 'profile')
  assert.ok(frame?.extra?.mobile && frame.extra.image.endsWith('dimensions.svg'))
  assert.equal(frame.cards?.[3]?.title, '1.4kg')
  assert.equal(features.find(item => item.format === 'privacy')?.cards?.length, 2)
  assert.equal(features.find(item => item.format === 'source')?.href, 'https://github.com/frameworkcomputer')
  assert.ok(features.every(item => item.format))
})

test('modelin son görseli, anketi ve pil testi bilgisi doğru sürüme aittir', () => {
  for (const model of models.filter(item => item.slug.startsWith('laptop'))) {
    const end = modelDetail(model).features.at(-1)
    assert.equal(end?.format, 'newsletter')
    assert.ok(end.media?.image.startsWith('/stories/' + model.slug + '/'))
    assert.equal(!!end.href, ['laptop12', 'laptop13'].includes(model.slug))
    assert.equal(!!end.note, ['laptop12', 'laptop13pro'].includes(model.slug))
  }
})

test('Linux tablolarında sürüm, donanım ve destek bağlantıları eksiksiz gelir', () => {
  for (const model of models.filter(item => item.tabs.includes('linux'))) {
    const systems = modelDetail(model).resources.linux
    assert.ok(systems.length)
    if (model.slug === 'laptop13') assert.equal(systems.length, 6)
    for (const system of systems) {
      assert.equal(system.groups.length, 2)
      for (const group of system.groups) {
        assert.ok(group.distros.length)
        for (const distro of group.distros) {
          assert.ok([3, 4].includes(distro.ratings.length))
          assert.equal(distro.ratings.length, group.distros[0].ratings.length)
          assert.equal(distro.links.length, 2)
          if (distro.image) assert.ok(existsSync('public' + distro.image))
        }
      }
    }
  }
})

test('her model sekmesi içerik, resim ve geçerli parça bağlantısı sunar', () => {
  const common = ['overview', 'specs', 'linux', 'downloads-and-guides']
  for (const model of models) {
    const { explore } = modelDetail(model)
    const tabs = model.tabs.filter(name => !common.includes(name))
    assert.deepEqual(explore.map(page => page.tab).sort(), tabs.sort())
    for (const { sections } of explore) {
      assert.ok(sections.length)
      for (const section of sections) {
        for (const file of [section.video, section.mobileVideo, section.chart]) {
          if (file) assert.ok(existsSync('public' + file))
        }
        for (const item of [section, ...section.cards ?? []]) {
          assert.ok(item.title)
          if (item.image) assert.ok(existsSync('public' + item.image))
          for (const link of item.links ?? []) {
            if (!link.href.startsWith('/products/')) continue
            assert.ok(products.some(product => '/products/' + product.slug === link.href), link.href)
          }
        }
        if (section.format === 'benchmark') {
          assert.ok(section.cards?.every(row => Number(row.body) > 0))
        }
      }
    }
  }
})
