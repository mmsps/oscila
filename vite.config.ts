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
          // O Chrome escolhe um ícone para a tela inicial do celular (tamanho mais perto de 48 dp) e
          // outro para a tela que mostra antes da abertura (128 dp ou mais, sempre acima de 192 px).
          // Esse segundo é transparente, para não aparecer nada antes da abertura do Oscila.
          // Não use 'maskable': o Android o corta em círculo e deixa um fio em volta, mesmo que ele
          // tenha a cor do fundo. Não use SVG nem outro tamanho com desenho: seriam escolhidos antes.
          { src: 'icone-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'abertura-transparente-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        ],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
