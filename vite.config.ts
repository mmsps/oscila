/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import pacote from './package.json'

// Publicado no GitHub Pages em https://<usuario>.github.io/oscila/
export default defineConfig({
  base: '/oscila/',
  // Versão do app, lida do package.json e mostrada na tela Sobre.
  define: {
    __VERSAO__: JSON.stringify(pacote.version),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icone.svg', 'apple-touch-icon.png'],
      // Guarda todo o app no aparelho para funcionar sem internet (inclusive no modo avião).
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        cleanupOutdatedCaches: true,
      },
      manifest: {
        id: '/oscila/',
        name: 'Oscila',
        short_name: 'Oscila',
        description: 'Aprenda radiestesia com pêndulo, com calma.',
        lang: 'pt-BR',
        theme_color: '#3f4a5c',
        background_color: '#f6f3ee',
        display: 'standalone',
        start_url: '/oscila/',
        scope: '/oscila/',
        icons: [
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          // O Android mostra um ícone, cortado em círculo, antes da abertura do Oscila. Ele escolhe o
          // arquivo pelo tamanho: o menor vai para a tela inicial, e o maior, liso e da cor do
          // fundo, para essa tela. Assim nenhum ícone aparece antes da abertura.
          { src: 'icone-maskable-332.png', sizes: '332x332', type: 'image/png', purpose: 'maskable' },
          { src: 'abertura-lisa-1024.png', sizes: '1024x1024', type: 'image/png', purpose: 'maskable' },
          { src: 'icone.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
