/**
 * Nuxt Configuration File
 * 
 * This file configures the Nuxt 3 application settings.
 * Key configurations:
 * - Pinia module for state management (Model layer in MVC)
 * - TypeScript support
 * - SSR mode for server-side rendering
 */

export default defineNuxtConfig({
  // Enable Vue DevTools for development
  devtools: { enabled: true },

  // Register Pinia module for state management
  // Pinia acts as our Model layer in MVC architecture
  modules: ['@pinia/nuxt'],

  // TypeScript configuration
  // Note: typeCheck disabled for faster dev startup
  // Enable in production with vue-tsc installed
  typescript: {
    strict: true,
    typeCheck: false
  },

  // Application metadata
  app: {
    head: {
      title: 'Employee Management System',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Employee management application - Test assignment for TurnIntoLocal' }
      ]
    }
  },

  // Enable SSR
  ssr: true,

  // Auto-import configuration
  imports: {
    dirs: ['composables', 'stores']
  },

  compatibilityDate: '2024-01-01'
})
