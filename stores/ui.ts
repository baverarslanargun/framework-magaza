import { defineStore } from 'pinia'
import type { Currency } from '~/types/region'

type Panel = 'menu' | 'cart' | 'login' | 'region' | 'filters' | 'preview'

export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel | null>(null)
  const message = ref('')
  const currency = ref<Currency>('EUR')
  const previewSlug = ref('')

  function open(name: Panel) {
    panel.value = name
  }

  function close() {
    panel.value = null
  }

  function preview(slug: string) {
    previewSlug.value = slug
    open('preview')
  }

  return { panel, message, currency, previewSlug, open, close, preview }
})
