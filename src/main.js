import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@govbr-ds/core/dist/core.min.css';
import '@govbr-ds/core/dist/core.min.js';

import './assets/styles.css' // Import your custom styles

// Import services
import { loadSiteConfig } from './services/configService.js'
import metaService from './services/metaService.js'
import performanceService from './services/performanceService.js'
import pwaService from './services/pwaService.js'

const app = createApp(App)

// Configurar Vue para tratar componentes do GOV.BR como elementos customizados
// Esta configuração deve ser feita no build setup, não no runtime
// app.config.compilerOptions.isCustomElement = (tag) => {
//   return tag.startsWith('br-')
// }

app.use(router)

// Inicializar serviços antes de montar o app
const initializeApp = async () => {
  try {
    console.log('🚀 Inicializando aplicação...')
    
    // Carregar configuração do site
    await loadSiteConfig()
    console.log('✅ Configuração do site carregada')
    
    // Inicializar meta tags
    await metaService.initialize()
    console.log('✅ Meta tags inicializadas')
    
    // Inicializar otimizações de performance
    performanceService.initializeOptimizations()
    console.log('✅ Otimizações de performance inicializadas')
    
    // Inicializar PWA
    await pwaService.initialize()
    console.log('✅ PWA inicializado')
    
    // Montar aplicação
    app.mount('#app')
    console.log('✅ Aplicação montada com sucesso')
    
  } catch (error) {
    console.error('❌ Erro ao inicializar aplicação:', error)
    // Montar app mesmo com erro para não quebrar completamente
    app.mount('#app')
  }
}

// Iniciar aplicação
initializeApp()
