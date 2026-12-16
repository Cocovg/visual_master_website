// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-03',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
    // pre-bundle three.js for the 3D models so the dev server doesn't re-optimise on first visit
    optimizeDeps: { include: ['three', 'three/examples/jsm/loaders/GLTFLoader.js'] },
  },
  app: {
    head: {
      title: 'Visual Master',
      htmlAttrs: { lang: 'nl' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Visual Master website' },
      ],
      // favicon: the 4DR ring (made from images/4dr-logo.svg), with a PNG for browsers without SVG icons
      // and a home-screen icon for iPhones
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
