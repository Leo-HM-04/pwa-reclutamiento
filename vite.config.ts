import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath, URL } from 'node:url'

// En GitHub Pages la app se sirve bajo /pwa-reclutamiento/; en local, bajo /.
const base = process.env.GHPAGES ? '/pwa-reclutamiento/' : '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'maskable-512x512.png',
      ],
      manifest: {
        name: 'Bausen · Reclutamiento',
        short_name: 'Bausen',
        description:
          'Gestión del proceso de reclutamiento y selección de Bausen: perfiles, candidatos, análisis de CV con IA, evaluaciones y panel directivo.',
        lang: 'es',
        dir: 'ltr',
        theme_color: '#E8521E',
        background_color: '#FFFFFF',
        display: 'standalone',
        start_url: base,
        scope: base,
        categories: ['business', 'productivity'],
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          {
            name: 'Panel de administrador',
            short_name: 'Panel',
            description: 'Abrir el panel directivo',
            url: `${base}admin`,
          },
          {
            name: 'Candidatos',
            short_name: 'Candidatos',
            description: 'Ver la cartera de candidatos',
            url: `${base}admin/candidatos`,
          },
          {
            name: 'Portal de cliente',
            short_name: 'Cliente',
            description: 'Acceso de cliente',
            url: `${base}cliente`,
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        cleanupOutdatedCaches: true,
        navigateFallback: `${base}index.html`,
        runtimeCaching: [
          {
            // API del módulo principal: fresco si hay red, caché si no.
            urlPattern: ({ url }) => url.port === '3001' || url.pathname.includes('/api/'),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'reclutamiento-api',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 50, maxAgeSeconds: 60 * 60 * 24 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-stylesheets' },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173, host: true },
})
