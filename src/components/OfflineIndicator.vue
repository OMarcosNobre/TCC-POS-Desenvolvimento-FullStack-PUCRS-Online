<template>
  <div v-if="isOffline" class="offline-indicator">
    <div class="offline-content">
      <div class="offline-icon">
        <i class="fas fa-wifi-slash"></i>
      </div>
      <div class="offline-text">
        <strong>Você está offline</strong>
        <span>Algumas funcionalidades podem estar limitadas</span>
      </div>
    </div>
  </div>
  
  <div v-else-if="showOnlineToast" class="online-toast">
    <div class="online-content">
      <div class="online-icon">
        <i class="fas fa-wifi"></i>
      </div>
      <div class="online-text">
        <strong>Conexão restaurada</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import pwaService from '../services/pwaService.js'

const isOffline = ref(false)
const showOnlineToast = ref(false)
let onlineToastTimeout = null

// Atualiza status de conectividade
const updateConnectivityStatus = () => {
  const status = pwaService.getStatus()
  const wasOffline = isOffline.value
  
  isOffline.value = status.isOffline
  
  // Mostra toast quando volta online
  if (wasOffline && !status.isOffline) {
    showOnlineToast.value = true
    
    // Esconde o toast após 3 segundos
    if (onlineToastTimeout) {
      clearTimeout(onlineToastTimeout)
    }
    onlineToastTimeout = setTimeout(() => {
      showOnlineToast.value = false
    }, 3000)
  }
}

// Event listeners
const handleOnline = () => {
  updateConnectivityStatus()
}

const handleOffline = () => {
  updateConnectivityStatus()
}

onMounted(() => {
  // Configura monitoramento de conectividade no serviço PWA
  pwaService.setupConnectivityMonitoring()
  
  // Verifica status inicial
  updateConnectivityStatus()
  
  // Configura listeners
  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)
})

onUnmounted(() => {
  window.removeEventListener('online', handleOnline)
  window.removeEventListener('offline', handleOffline)
  
  if (onlineToastTimeout) {
    clearTimeout(onlineToastTimeout)
  }
})
</script>

<style scoped>
.offline-indicator {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #dc3545;
  color: white;
  padding: 12px 16px;
  z-index: 1100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  animation: slideDown 0.3s ease-out;
}

.offline-content {
  display: flex;
  align-items: center;
  justify-content: center;
  max-width: 1200px;
  margin: 0 auto;
}

.offline-icon {
  margin-right: 8px;
  font-size: 16px;
}

.offline-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.offline-text strong {
  font-size: 14px;
  font-weight: 600;
}

.offline-text span {
  font-size: 12px;
  opacity: 0.9;
}

.online-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #28a745;
  color: white;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1100;
  animation: slideInRight 0.3s ease-out;
}

.online-content {
  display: flex;
  align-items: center;
}

.online-icon {
  margin-right: 8px;
  font-size: 16px;
}

.online-text strong {
  font-size: 14px;
  font-weight: 600;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Responsivo */
@media (max-width: 768px) {
  .offline-indicator {
    padding: 10px 12px;
  }
  
  .offline-text {
    flex-direction: row;
    gap: 8px;
  }
  
  .offline-text span {
    font-size: 11px;
  }
  
  .online-toast {
    top: 10px;
    right: 10px;
    left: 10px;
  }
}
</style>
