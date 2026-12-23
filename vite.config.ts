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
        // Igual ao fundo: as barras do Android não mudam de cor quando a abertura começa.
        theme_color: '#f6f3ee',
        background_color: '#f6f3ee',
        display: 'standalone',
        start_url: '/oscila/',
        scope: '/oscila/',
        icons: [
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icone-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          // Sem ícone 'maskable': o Android o corta em círculo na tela que mostra antes da abertura, e o
          // corte deixa um anel fino em volta do quadrado. Sem SVG: o Chrome o escolheria no lugar do PNG.
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
