import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  compatibilityDate: '2026-08-04',
  devtools: { enabled: false },
  ssr: false,
  modules: ['@vite-pwa/nuxt'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-TW' },
      title: 'Kin 日曆',
      meta: [
        { name: 'description', content: 'Dreamspell 每日五方神諭與 13 月亮日曆' },
        { name: 'theme-color', content: '#F5F7F3' },
        { name: 'color-scheme', content: 'light' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon-180x180.png' },
      ],
    },
  },
  pwa: {
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'icons/*.png', 'glyphs/*.svg', 'tones/*.svg'],
    manifest: {
      name: 'Kin 日曆',
      short_name: 'Kin',
      description: 'Dreamspell 每日五方神諭與 13 月亮日曆',
      lang: 'zh-TW',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      background_color: '#F5F7F3',
      theme_color: '#F5F7F3',
      icons: [
        {
          src: '/icons/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/icons/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: '/icons/pwa-maskable-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      navigateFallback: '/',
      cleanupOutdatedCaches: true,
    },
    devOptions: {
      enabled: false,
    },
  },
  typescript: {
    typeCheck: true,
  },
  vite: {
    resolve: {
      alias: {
        '@oshimishi/dreamspell-math': fileURLToPath(
          new URL('./node_modules/@oshimishi/dreamspell-math/lib/cjs/index.js', import.meta.url),
        ),
      },
    },
  },
})
