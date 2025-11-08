<template>
  <div v-if="showInstallButton" class="pwa-install-container">
    <div class="pwa-install-card">
      <div class="pwa-install-content">
        <div class="pwa-install-icon">
          <i class="fas fa-mobile-alt"></i>
        </div>
        <div class="pwa-install-text">
          <h4>Instalar App</h4>
          <p>Instale este guia no seu dispositivo para acesso rápido e offline</p>
        </div>
      </div>
      <div class="pwa-install-actions">
        <button 
          @click="installApp" 
          class="btn btn-primary pwa-install-btn"
          :disabled="installing"
        >
          <span v-if="!installing">
            <i class="fas fa-download"></i> Instalar
          </span>
          <span v-else>
            <i class="fas fa-spinner fa-spin"></i> Instalando...
          </span>
        </button>
        <button 
          @click="dismissInstall" 
          class="btn btn-secondary pwa-dismiss-btn"
        >
          Agora não
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import pwaService from '../services/pwaService.js'

const showInstallButton = ref(false)
const installing = ref(false)

// Verifica se pode mostrar o botão de instalação
const checkInstallability = () => {
  const status = pwaService.getStatus()
  showInstallButton.value = status.canInstall && !status.isPwa
}

// Instala o app
const installApp = async () => {
  try {
    installing.value = true
    const success = await pwaService.promptInstallation()
    
    if (success) {
      showInstallButton.value = false
    }
  } catch (error) {
    console.error('Erro ao instalar app:', error)
  } finally {
    installing.value = false
  }
}

// Esconde o botão
const dismissInstall = () => {
  showInstallButton.value = false
  // Pode salvar no localStorage para não mostrar novamente por um tempo
  localStorage.setItem('pwaInstallDismissed', Date.now().toString())
}

// Event listeners
const handleBeforeInstallPrompt = () => {
  checkInstallability()
}

const handleAppInstalled = () => {
  showInstallButton.value = false
}

onMounted(() => {
  // Verifica se já foi dispensado recentemente
  const dismissedTime = localStorage.getItem('pwaInstallDismissed')
  if (dismissedTime) {
    const hoursSinceDismissed = (Date.now() - parseInt(dismissedTime)) / (1000 * 60 * 60)
    if (hoursSinceDismissed < 24) {
      return // Não mostrar por 24 horas
    }
  }
  
  // Verifica inicialmente
  checkInstallability()
  
  // Configura listeners
  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.addEventListener('appinstalled', handleAppInstalled)
  window.addEventListener('pwaInstallPromptAvailable', checkInstallability)

})

onUnmounted(() => {
  window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  window.removeEventListener('appinstalled', handleAppInstalled)
  window.removeEventListener('pwaInstallPromptAvailable', checkInstallability)
})
</script>

<style scoped>
.pwa-install-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  max-width: 320px;
}

.pwa-install-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 1px solid #e0e0e0;
  overflow: hidden;
  animation: slideInUp 0.3s ease-out;
}

.pwa-install-content {
  display: flex;
  align-items: center;
  padding: 16px;
  background-color: var(--color-sus-default);
  color: white;
}

.pwa-install-icon {
  font-size: 24px;
  margin-right: 12px;
  opacity: 0.9;
}

.pwa-install-text h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--blue-button-color-text);
}

.pwa-install-text p {
  margin: 0;
  font-size: 12px;
  opacity: 0.9;
  line-height: 1.4;
  color: var(--blue-button-color-text);
}

.pwa-install-actions {
  padding: 12px 16px;
  display: flex;
  gap: 8px;
  background: white;
}

.pwa-install-btn {
  flex: 1;
  padding: 8px 12px;
  font-size: 14px;
  font-weight: 500;
}

.pwa-dismiss-btn {
  flex: 0 0 auto;
  padding: 8px 12px;
  font-size: 14px;
  background: transparent;
  color: #666;
  border: 1px solid #ddd;
}

.pwa-dismiss-btn:hover {
  background: #f5f5f5;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsivo */
@media (max-width: 768px) {
  .pwa-install-container {
    bottom: 10px;
    right: 10px;
    left: 10px;
    max-width: none;
  }
  
  .pwa-install-card {
    border-radius: 8px;
  }
}
</style>
