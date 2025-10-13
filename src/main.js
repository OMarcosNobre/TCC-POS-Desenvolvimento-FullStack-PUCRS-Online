import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@govbr-ds/core/dist/core.min.css';
import '@govbr-ds/core/dist/core.min.js';

import './assets/styles.css'

// Import services that need to run globally
import metaService from './services/metaService.js'
// import pwaService from './services/pwaService.js' // PWA Desativado
import analyticsService from './services/analyticsService.js'

// Create the Vue app instance
const app = createApp(App)

// Use the router
app.use(router)

// Initialize global services before mounting
metaService.initialize()
// pwaService.initialize() // PWA Desativado
analyticsService.initialize()

// Mount the app to the DOM
app.mount('#app')