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
import { ref } from 'vue';
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Sidebar from './components/Sidebar.vue'
import Footer from './components/Footer.vue'
import ErrorBoundary from './components/ErrorBoundary.vue'
import AppLoader from './components/AppLoader.vue'
import SkipLink from './components/SkipLink.vue'

const isSidebarOpen = ref(false);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

const closeSidebar = () => {
  isSidebarOpen.value = false;
};
</script>
