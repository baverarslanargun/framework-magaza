import { catalogRoutes, computerEditions, retiredLaptop } from './scripts/catalog-routes'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  appConfig: { computerEditions: computerEditions(), retiredLaptop },
  telemetry: false,
  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:3001/api',
      firebaseMode: 'emulator',
      firebaseKey: 'demo-local',
      firebaseId: 'demo-framework',
      firebaseApp: 'demo-local',
    },
  },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  components: [{ path: '~/components', pathPrefix: false }],
  hooks: {
    'nitro:config'(config) {
      // Sayfalama ve varyant seçimleri HTML bağlantısı üretmediği için adresleri generate sırasında ekle.
      if (!config.static || !config.prerender) return
      config.prerender.routes = [...(config.prerender.routes || []), ...catalogRoutes()]
    },
  },
  nitro: {
    // Aynı sayfanın filtreleri Windows'ta tek önbellek dosyasına yazılmasın.
    storage: { 'internal:nuxt:prerender': { driver: 'memory' } },
    prerender: { concurrency: 4, ignore: [/\?/, '/products/' + retiredLaptop], failOnError: true },
  },
  routeRules: {
    '/': { ssr: true },
    '/desktop': { ssr: true },
    '/laptop12': { ssr: true },
    '/laptop13': { ssr: true },
    '/laptop13pro': { ssr: true },
    '/laptop16': { ssr: true },
    '/keyboard': { ssr: true },
    '/models': { ssr: true },
    '/configure/**': { ssr: true },
    '/marketplace': { ssr: true },
    '/marketplace/**': { ssr: true },
    '/products/**': { ssr: true },
    '/search': { ssr: true },
    '/brands/**': { ssr: true },
    '/campaigns/**': { ssr: true },
    '/blog': { ssr: true },
    '/blog/**': { ssr: true },
    '/about': { prerender: true },
    '/support': { prerender: true },
    '/contact-us': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },
    '/terms-of-sale': { prerender: true },
    '/your-europe-guarantee-rights': { prerender: true },
    '/sustainability': { prerender: true },
    '/framework-for-business': { prerender: true },
    '/linux': { prerender: true },
    '/guides': { prerender: true },
    '/warranty': { prerender: true },
    '/accessibility-statement': { prerender: true },
    '/login': { ssr: false },
    '/signup': { ssr: false },
    '/password/recover': { ssr: false },
    '/sign-in': { ssr: false },
    '/sign-up': { ssr: false },
    '/forgot-password': { ssr: false },
    '/account': { ssr: false },
    '/account/**': { ssr: false },
    '/cart': { ssr: false },
    '/checkout': { redirect: '/checkout/address' },
    '/checkout/**': { ssr: false },
    '/orders/**': { ssr: false },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.png', type: 'image/png' },
        { rel: 'preload', as: 'font', href: '/fonts/graphik.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
      ],
      titleTemplate: '%s | Framework',
      meta: [{ name: 'theme-color', content: '#fafaf9' }],
    },
  },
})
