import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@govbr-ds/core/dist/core.min.css';
import '@govbr-ds/core/dist/core.min.js';

import './assets/styles.css' // Import your custom styles

const app = createApp(App)

app.use(router)

app.mount('#app')