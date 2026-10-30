export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  modules: ['@pinia/nuxt'],
  typescript: { strict: true },
  components: [{ path: '~/components', pathPrefix: false }],
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Framework',
      meta: [{ name: 'theme-color', content: '#fafaf9' }],
    },
  },
})
