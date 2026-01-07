import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  modules: ['@nuxt/icon', '@nuxt/image'],
  image: {
    dir: 'assets/img'
  },
  icon: {
    mode: 'css',
    cssLayer: 'base',
    customCollections: [
      {
        prefix: 'ic',
        dir: './app/assets/icons'
      }
    ]
  }
})
