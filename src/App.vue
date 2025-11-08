<template>
  <ErrorBoundary>
    <!-- Tela de carregamento inicial -->
    <AppLoader />

    <div class="template-base">
      <!-- Skip link dinâmico - só aparece após Vue carregar -->
      <SkipLink />

      <Header @toggle-sidebar="toggleSidebar" />

      <main class="d-flex flex-fill mb-5" id="main-content">
        <div class="container-lg">
          <div class="sus-main mx-0 px-0">
            <Sidebar :is-open="isSidebarOpen" @menu-item-clicked="closeSidebar" />
            <div id="body-main" class="body-main col-lg-9 mx-0 px-0 pt-0">
              <!-- Dynamic content will be rendered here by Vue Router -->
              <router-view></router-view>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CookieConsent /> <!-- Adiciona o componente de cookies aqui -->
      <PwaInstallButton v-if="showPwa" /> <!-- Adiciona o componente de instalação PWA -->
      <OfflineIndicator /> <!-- Adiciona indicador de conectividade -->
    </div>
  </ErrorBoundary>
</template>

<script setup>
// import { ref, onMounted } from 'vue';
import { ref, onMounted, computed } from 'vue'
import { getSiteConfig } from './services/configService'
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import Footer from './components/Footer.vue'
import CookieConsent from './components/CookieConsent.vue' // Importa o componente de cookies
import PwaInstallButton from './components/PwaInstallButton.vue' // Importa o componente de instalação PWA
import OfflineIndicator from './components/OfflineIndicator.vue' // Importa indicador de conectividade
import ErrorBoundary from './components/ErrorBoundary.vue'
import AppLoader from './components/AppLoader.vue'
import SkipLink from './components/SkipLink.vue'
import { initConfigService, getPageTitle, getBrandingConfig } from './services/configService'
import { loadGuiaData } from './services/dataService'
import analyticsService from './services/analyticsService'

const isSidebarOpen = ref(false);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const closeSidebar = () => {
  isSidebarOpen.value = false;
};

// Lógica para PwaInstallButton
const showPwa = computed(() => {
  const siteConfig = getSiteConfig()
  const pwaValue = siteConfig?.Pwa

  if (pwaValue === undefined || pwaValue === null) {
    return true  // Mostra por padrão se não existe
  }

  return pwaValue !== false && pwaValue !== 'false'
});


// Load site configuration on app startup
onMounted(async () => {
  try {
    // 1. Carrega os dados principais da aplicação
    const guiaData = await loadGuiaData();

    // 2. Inicializa o serviço de configuração com os dados carregados
    initConfigService(guiaData);
    
    // 3. Procede com as ações que dependem da configuração já inicializada
    document.title = getPageTitle();
    
    const branding = getBrandingConfig();
    if (branding.favicon) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.href = branding.favicon;
      link.type = 'image/png';
      document.head.appendChild(link);
    }
    
    analyticsService.initialize();
    analyticsService.trackPageView();

  } catch (error) {
    console.error('Erro ao carregar dados iniciais do site:', error);
  }
});
</script>
