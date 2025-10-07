<template>
  <div v-if="isLoading" class="app-loader-overlay">
    <div class="app-loader-content">
      <div class="app-loader-spinner"></div>
      <p class="app-loader-text">Carregando Guia de Mudanças Climáticas...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isLoading = ref(true)

onMounted(() => {
  // Simular um pequeno delay para garantir que o Vue carregue completamente
  setTimeout(() => {
    isLoading.value = false
  }, 500)
})
</script>

<style scoped>
.app-loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--color-sus-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000; /* Z-index mais alto para cobrir tudo */
  transition: opacity 0.3s ease;
}

.app-loader-content {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.app-loader-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid var(--color-sus-light);
  border-top: 4px solid var(--color-sus-default);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.app-loader-text {
  color: var(--color-sus-text);
  font-size: 1.1rem;
  font-weight: 500;
  margin: 0;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Quando o loader desaparece */
.app-loader-overlay:not(.is-loading) {
  opacity: 0;
  pointer-events: none;
}
</style>
