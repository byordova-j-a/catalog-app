// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/eslint', '@pinia/nuxt', '@nuxt/icon', '@nuxt/fonts', '@nuxt/image'],
  routeRules: {
    '/': { prerender: true }
  },
  fonts: {
    families: [
      {
        name: 'golos-text',

        weights: [400, 500],
        styles: ['normal']
      }
    ]
  },
  image: { format: ['jpg'] },

  css: ['assets/styles/global.css'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/styles/main.scss" as *;'
        }
      }
    }
  },
  components: [
    {
      path: '~/components/ui',
      prefix: 'UI',
      extensions: ['.vue']
    },
    {
      path: '~/components/entities',
      prefix: 'Entity',
      extensions: ['.vue']
    },
    {
      path: '~/components/widgets',
      prefix: 'Widget',
      extensions: ['.vue']
    }
  ]
});
