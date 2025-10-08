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
            <Sidebar :is-open="isSidebarOpen" @menu-item-clicked="closeSidebar"/>
            <div id="body-main" class="body-main col-lg-9 mx-0 px-0 pt-0">
              <!-- Dynamic content will be rendered here by Vue Router -->
              <router-view></router-view>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  </ErrorBoundary>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import Footer from './components/Footer.vue'
import ErrorBoundary from './components/ErrorBoundary.vue'
import AppLoader from './components/AppLoader.vue'
import SkipLink from './components/SkipLink.vue'
import { loadSiteConfig, getPageTitle, getBrandingConfig } from './services/configService'
import analyticsService from './services/analyticsService'

const isSidebarOpen = ref(false);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const closeSidebar = () => {
  isSidebarOpen.value = false;
};

// Load site configuration on app startup
onMounted(async () => {
  try {
    await loadSiteConfig()
    
    // Set initial page title
    document.title = getPageTitle()
    
    // Set favicon dynamically
    const branding = getBrandingConfig()
    if (branding.favicon) {
      const link = document.createElement('link')
      link.rel = 'icon'
      link.href = branding.favicon
      link.type = 'image/png'
      document.head.appendChild(link)
    }
    
    // Initialize analytics (Google Tag Manager / Google Analytics)
    analyticsService.initialize()
    
    // Track initial page view
    analyticsService.trackPageView()
  } catch (error) {
    console.error('Erro ao carregar configurações do site:', error)
  }
})
</script>
