import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@govbr-ds/core/dist/core.min.css';
import '@govbr-ds/core/dist/core.min.js';

import './assets/styles.css' // Import your custom styles

const app = createApp(App)

// Configurar Vue para tratar componentes do GOV.BR como elementos customizados
// Esta configuração deve ser feita no build setup, não no runtime
// app.config.compilerOptions.isCustomElement = (tag) => {
//   return tag.startsWith('br-')
// }

app.use(router)

app.mount('#app')
