import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@govbr-ds/core/dist/core.min.css';
import '@govbr-ds/core/dist/core.min.js';

import './assets/styles.css'
import '@fortawesome/fontawesome-free/css/all.min.css';


// Import services that need to run globally
import metaService from './services/metaService.js'
import pwaService from './services/pwaService.js'

// Create the Vue app instance
const app = createApp(App)

// Use the router
app.use(router)

// Initialize global services before mounting
metaService.initialize()
pwaService.initialize()

// Mount the app to the DOM
app.mount('#app')