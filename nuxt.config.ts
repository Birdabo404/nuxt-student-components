import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: {
    families: [
      { name: 'Geist', weights: [400, 500, 600] },
      { name: 'Geist Mono', weights: [400, 500] },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Student Directory',
      meta: [
        { name: 'description', content: 'A small Nuxt site showing reusable components and props.' },
      ],
    },
  },
})
