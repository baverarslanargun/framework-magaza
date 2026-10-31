import { defineStore } from 'pinia'

type Panel = 'menu' | 'cart' | 'login' | 'region' | 'filters' | 'preview'

export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel | null>(null)
  const message = ref('')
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

  return { panel, message, previewSlug, open, close, preview }
})
