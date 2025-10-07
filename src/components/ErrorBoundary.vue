<template>
  <div v-if="hasError" class="error-boundary">
    <div class="error-container">
      <div class="error-icon">
        <i class="fas fa-exclamation-triangle"></i>
      </div>
      <h2 class="error-title">Algo deu errado</h2>
      <p class="error-message">
        Ocorreu um erro inesperado. Tente recarregar a página.
      </p>
      <div class="error-details" v-if="showDetails">
        <p><strong>Erro:</strong> {{ error?.message }}</p>
        <p><strong>Componente:</strong> {{ errorInfo?.componentName }}</p>
      </div>
      <div class="error-actions">
        <button @click="reloadPage" class="br-button primary">
          <i class="fas fa-redo"></i>
          Recarregar Página
        </button>
        <button @click="toggleDetails" class="br-button secondary">
          {{ showDetails ? 'Ocultar' : 'Mostrar' }} Detalhes
        </button>
      </div>
    </div>
  </div>
  <slot v-else />
</template>

<script setup>
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)
const error = ref(null)
const errorInfo = ref(null)
const showDetails = ref(false)

const reloadPage = () => {
  window.location.reload()
}

const toggleDetails = () => {
  showDetails.value = !showDetails.value
}

// Capturar erros dos componentes filhos
onErrorCaptured((err, instance, info) => {
  hasError.value = true
  error.value = err
  errorInfo.value = {
    componentName: instance?.$options?.name || 'Desconhecido',
    errorInfo: info
  }
  
  // Log do erro para debugging
  console.error('ErrorBoundary capturou um erro:', err)
  console.error('Componente:', instance?.$options?.name)
  console.error('Info:', info)
  
  // Não propagar o erro para evitar quebra da aplicação
  return false
})
</script>

<style scoped>
.error-boundary {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  padding: 2rem;
  background-color: var(--color-sus-bg);
}

.error-container {
  text-align: center;
  max-width: 500px;
  padding: 2rem;
  border: 1px solid var(--border-default);
  border-radius: 8px;
  background-color: var(--color-sus-light);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.error-icon {
  font-size: 3rem;
  color: #dc3545;
  margin-bottom: 1rem;
}

.error-title {
  color: var(--color-sus-text);
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.error-message {
  color: var(--color-sus-text);
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.error-details {
  background-color: var(--color-sus-bg);
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
  text-align: left;
  font-size: 0.9rem;
}

.error-details p {
  margin-bottom: 0.5rem;
}

.error-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.error-actions .br-button {
  min-width: 160px;
}

/* Responsividade */
@media (max-width: 768px) {
  .error-boundary {
    padding: 1rem;
  }
  
  .error-container {
    padding: 1.5rem;
  }
  
  .error-actions {
    flex-direction: column;
  }
  
  .error-actions .br-button {
    min-width: auto;
    width: 100%;
  }
}
</style>
