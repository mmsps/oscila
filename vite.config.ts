/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Publicado no GitHub Pages em https://<usuario>.github.io/oscila/
export default defineConfig({
  base: '/oscila/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icone.svg'],
      manifest: {
        name: 'Oscila',
        short_name: 'Oscila',
        description: 'Aprenda radiestesia com pêndulo, com calma.',
        lang: 'pt-BR',
        theme_color: '#3f4a5c',
        background_color: '#f6f3ee',
        display: 'standalone',
        icons: [
          { src: 'icone.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
