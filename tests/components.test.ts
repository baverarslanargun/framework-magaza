import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'vue/compiler-sfc'
import { expect, test } from 'vitest'

function files(dir: string) {
  return readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter(name => name.endsWith('.vue'))
    .map(name => join(dir, name))
}

test('sayfa, yerleşim ve bileşenler script setup ile TypeScript kullanır', () => {
  const paths = ['app.vue', 'error.vue', ...files('pages'), ...files('layouts'), ...files('components')]
  for (const filename of paths) {
    const source = readFileSync(filename, 'utf8')
    const { descriptor, errors } = parse(source, { filename })
    expect(errors, filename).toHaveLength(0)
    expect(descriptor.scriptSetup?.lang, filename).toBe('ts')
    expect(descriptor.script, filename).toBeNull()
  }
})

test('atom ve moleküller üst katmanlardan ve veri kaynaklarından bağımsızdır', () => {
  const atoms = files('components/atoms')
  const molecules = files('components/molecules')
  const atomNames = atoms.map(file => file.split(/[\\/]/).pop()?.replace('.vue', ''))
  for (const filename of [...atoms, ...molecules]) {
    const { descriptor } = parse(readFileSync(filename, 'utf8'), { filename })
    const script = descriptor.scriptSetup?.content ?? ''
    expect(script, filename).not.toMatch(/use\w*Store\(|\$?fetch\(|use(CatalogApi|Fetch|AsyncData)\(|firebase|\/stores\//i)
    expect(script + descriptor.template?.content, filename).not.toMatch(/useRouter?\(|\$router|navigateTo\(/)
    const children = descriptor.template?.content.matchAll(/<([A-Z]\w+)/g) ?? []
    for (const [, name] of children) {
      expect(molecules.includes(filename), filename).toBe(true)
      expect(atomNames.includes(name), filename + ' > ' + name).toBe(true)
    }
  }
})

test('yerleşimler slot içerir, veri çekmez', () => {
  for (const filename of files('layouts')) {
    const source = readFileSync(filename, 'utf8')
    expect(source).toContain('<slot')
    expect(source).not.toMatch(/use\w*Store\(|\$fetch\(|use(AsyncData|Fetch)\(/)
  }
})
