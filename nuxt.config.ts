// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  future: {
    compatibilityVersion: 4
  },
  devtools: { enabled: true },
  modules: ['@nuxtjs/seo', '@vite-pwa/nuxt'],
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Chetana YIN',
      short_name: 'Chetana',
      start_url: '/',
      display: 'standalone',
      theme_color: '#0d9488',
      background_color: '#fafafa',
      icons: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      importScripts: ['/push-sw.js'],
      navigateFallback: undefined,
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'google-fonts-cache',
            expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
          }
        },
        {
          urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'gstatic-fonts-cache',
            expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }
          }
        }
      ]
    }
  },
  css: ['~/assets/css/main.css', 'leaflet/dist/leaflet.css'],
  site: {
    url: 'https://chetana.fr',
    name: 'Chetana YIN',
    description: 'Engineering Manager hands-on & AI Infrastructure Engineer : 13 ans d\'expérience, copilote LLM, stack IA souveraine, jeux 3D et blog technique.',
    defaultLocale: 'fr'
  },
  ogImage: {
    enabled: false
  },
  sitemap: {
    sources: ['/api/__sitemap__/urls']
  },
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0d9488' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer:wght@400;700&display=swap' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=JetBrains+Mono:wght@400;500&display=swap' }
      ]
    }
  },
  routeRules: {
    // Cache du contenu public (change rarement) : servi depuis le cache, ne réveille
    // chetaku-rs + la base Serverless SQL qu'au pire ~1×/h/route au lieu d'à chaque
    // visite/crawler. stale-while-revalidate = revalidation en arrière-plan (zéro
    // staleness ressentie). Économie : coupe la chaîne chetana-dev→chetaku-rs→SQL.
    '/': { swr: 3600 },
    '/blog': { swr: 3600 },
    '/blog/**': { swr: 3600 },
    '/projects': { swr: 3600 },
    '/labo': { swr: 3600 },
    '/projects/**': { swr: 3600 },
    '/cv': { robots: false, swr: 3600 },
    '/api/blog/**': { swr: 3600 },
    '/api/projects/**': { swr: 3600 },
    '/api/skills': { swr: 3600 },
    '/api/experiences': { swr: 3600 },
    '/api/__sitemap__/**': { swr: 86400 }, // sitemap = seul accès DB public direct → cache 24h
    '/projects/health': { redirect: { to: 'https://pushup.chetana.fr', statusCode: 301 } }
  },
  nitro: {
    // Scaleway (container) = node-server ; Vercel (transition/redirect) = vercel
    preset: process.env.VERCEL ? 'vercel' : 'node-server',
    externals: {
      external: ['@google-cloud/storage', 'google-auth-library']
    }
  },
  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL || '',
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    vapidPrivateKey: process.env.VAPID_PRIVATE_KEY || '',
    cronSecret: process.env.CRON_SECRET || '',
    gcsBucketName: process.env.GCS_BUCKET_NAME || '',
    gcsServiceAccountJson: process.env.GCS_SERVICE_ACCOUNT_JSON || '',
    rawgApiKey: process.env.RAWG_API_KEY || '',
    tmdbApiKey: process.env.TMDB_API_KEY || '',
    chetakuApiUrl: process.env.CHETAKU_API_URL || 'https://chetaku.chetana.fr',
    chetakuApiKey: process.env.CHETAKU_API_KEY || '',
    medialistOwnerEmail: process.env.MEDIALIST_OWNER_EMAIL || '',
    public: {
      vapidPublicKey: process.env.VAPID_PUBLIC_KEY || '',
      commitSha: (process.env.COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || 'local').slice(0, 7),
      googleClientId: process.env.GOOGLE_CLIENT_ID || '',
      medialistOwnerEmail: process.env.MEDIALIST_OWNER_EMAIL || ''
    }
  }
})
