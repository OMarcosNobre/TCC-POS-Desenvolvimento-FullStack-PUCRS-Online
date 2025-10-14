import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      // Files in the public directory that should be pre-cached.
      includeAssets: [
        'favicon.png',
        'pwa-icon-192.png',
        'pwa-icon-512.png',
        'data/conteudo-app.json',
        'images/**/*.{png,jpg,jpeg,svg,gif}'
      ],
      manifest: {
        name: 'Guia Clima e Saúde',
        short_name: 'Guia Clima',
        description: 'Guia de Vigilância em Saúde sensível ao Clima e seus impactos na saúde.',
        theme_color: '#1351b4',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        // Add all assets, including fonts, to the precache
        globPatterns: ['**/*.{js,css,html,ico,png,svg,gif,woff,woff2,ttf,eot}'],
        // Fallback for navigation requests (for SPAs)
        navigateFallback: '/index.html'
      }
    })
  ],
})