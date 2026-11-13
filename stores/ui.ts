import { defineStore } from 'pinia'

type Panel = 'menu' | 'cart' | 'login' | 'filters' | 'preview'

export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel | null>(null)
  const message = ref('')
  const country = ref('fr')
  const language = ref('English')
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

  return { panel, message, country, language, previewSlug, open, close, preview }
})
