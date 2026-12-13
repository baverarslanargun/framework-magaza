import { existsSync } from 'node:fs'
import { test, expect } from 'vitest'
import { configurator } from '../server-api/configurator.ts'
import { models } from '../server-api/models.ts'

const laptops = models.filter(item => item.slug.startsWith('laptop'))
const versions = laptops.flatMap(model => configurator(model).versions)

test('tüm laptop sürümlerinin kart görselleri ve galeri dosyaları yereldir', () => {
  expect(versions).toHaveLength(16)
  for (const version of versions) {
    const media = version.media!
    if (!media.locked) expect(media.slides.length).toBeGreaterThan(0)
    for (const path of [media.thumbnail, ...media.slides.flatMap(item => [item.src, item.poster])]) {
      if (path) expect(existsSync('public' + path), path).toBe(true)
    }
  }
})

test('Laptop 12 renklerinin kendi fotoğrafları, Laptop 16 adımlarının kendi medyası var', () => {
  const twelve = versions.find(item => item.slug === 'laptop12-diy-intel-series3')!.media!
  expect(twelve.initialColor).toBe('Black')
  expect(versions.find(item => item.slug === 'laptop12-diy-intel-13gen')?.media?.initialColor).toBe('Gray')
  for (const color of ['Sage', 'Black', 'Gray', 'Bubblegum', 'Lavender']) {
    expect(twelve.slides.filter(slide => slide.color === color)).toHaveLength(8)
  }
  const sixteen = versions.find(item => item.slug === 'laptop16-diy-amd-ai300')!.media!
  expect(sixteen.slides).toHaveLength(16)
  expect(sixteen.slides.some(item => item.section === 'System' && item.src.endsWith('.mp4'))).toBe(true)
  expect(sixteen.slides.some(item => item.section === 'Expansion Bay Module')).toBe(true)
})

test('7040 montaj videoları sona erer ve hazır model yalnız kendi adımlarını gösterir', () => {
  const sixteen = versions.filter(version => version.slug.startsWith('laptop16-'))
  for (const version of sixteen) {
    const slides = version.media!.slides
    const videos = slides.filter(slide => slide.src.endsWith('.mp4'))
    const ready = !version.slug.includes('-diy-')
    if (version.slug.endsWith('-7040')) {
      expect(slides).toHaveLength(ready ? 8 : 12)
      expect(videos).toHaveLength(ready ? 6 : 10)
      expect(videos.every(item => !item.loop)).toBe(true)
      if (ready) expect(slides.some(item => item.section === 'Memory')).toBe(false)
    } else {
      expect(videos).toHaveLength(1)
      expect(videos[0].loop).toBe(true)
    }
  }
})
