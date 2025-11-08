/**
 * Serviço para gerenciamento do PWA (Progressive Web App)
 */
class PwaService {
  constructor() {
    this.isPwa = false
    this.deferredPrompt = null
    this.serviceWorkerRegistered = false
  }

  /**
   * Inicializa o PWA
   */
  async initialize() {
    try {
      // Verifica se está em modo PWA
      this.checkPwaMode()
      
      // Registra o Service Worker
      await this.registerServiceWorker()
      
      // Configura eventos de instalação
      this.setupInstallPrompt()
      
      console.log('✅ PwaService: PWA inicializado com sucesso')
      return true
    } catch (error) {
      console.error('❌ PwaService: Erro ao inicializar PWA:', error)
      return false
    }
  }

  /**
   * Verifica se está rodando em modo PWA
   */
  checkPwaMode() {
    // Verifica diferentes formas de detectar PWA
    this.isPwa = (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      (window.navigator.standalone === true) || // iOS
      (document.referrer.includes('android-app://')) // Android
    )
    
    console.log('📱 PwaService: Modo PWA detectado:', this.isPwa)
    return this.isPwa
  }

  /**
   * Registra o Service Worker
   */
  async registerServiceWorker() {
    if (!('serviceWorker' in navigator)) {
      console.warn('⚠️ PwaService: Service Worker não suportado')
      return false
    }

    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      })

      this.serviceWorkerRegistered = true
      
      console.log('✅ PwaService: Service Worker registrado com sucesso:', registration)
      
      // Monitora atualizações do Service Worker
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing
        console.log('🔄 PwaService: Nova versão do Service Worker encontrada')
        
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            console.log('🔄 PwaService: Nova versão pronta. Recarregue para atualizar.')
            this.showUpdateNotification()
          }
        })
      })

      return true
    } catch (error) {
      console.error('❌ PwaService: Erro ao registrar Service Worker:', error)
      return false
    }
  }

  /**
   * Configura o prompt de instalação
   */
  setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (event) => {
      // Previne o prompt padrão
      event.preventDefault()
      
      // Guarda o evento para usar depois
      this.deferredPrompt = event
      
      console.log('📱 PwaService: Prompt de instalação disponível')
      
      // Mostra botão de instalação (opcional)
      this.showInstallButton()
    })

    // Detecta quando o app é instalado
    window.addEventListener('appinstalled', (event) => {
      console.log('🎉 PwaService: App instalado com sucesso!')
      this.deferredPrompt = null
      this.hideInstallButton()
    })
  }

  /**
   * Mostra botão de instalação (implementação básica)
   */
  showInstallButton() {
    // Em uma implementação real, você mostraria um botão na UI
    console.log('📱 PwaService: Botão de instalação disponível')
    
    // Exemplo: criar um botão flutuante
    const installButton = document.createElement('button')
    installButton.id = 'pwa-install-button'
    installButton.className = 'pwa-install-button'
    installButton.innerHTML = '📱 Instalar App'
    installButton.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #1351b4;
      color: white;
      border: none;
      padding: 12px 16px;
      border-radius: 8px;
      cursor: pointer;
      z-index: 1000;
      font-family: inherit;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `
    
    installButton.addEventListener('click', () => {
      this.promptInstallation()
    })
    
    document.body.appendChild(installButton)
  }

  /**
   * Esconde botão de instalação
   */
  hideInstallButton() {
    const installButton = document.getElementById('pwa-install-button')
    if (installButton) {
      installButton.remove()
    }
  }

  /**
   * Mostra notificação de atualização
   */
  showUpdateNotification() {
    // Em uma implementação real, você mostraria uma notificação na UI
    console.log('🔄 PwaService: Nova versão disponível. Recarregue a página.')
    
    // Exemplo: criar uma notificação
    const updateNotification = document.createElement('div')
    updateNotification.id = 'pwa-update-notification'
    updateNotification.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ffc107;
        color: #212529;
        padding: 12px 16px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        font-family: inherit;
      ">
        <strong>Nova versão disponível!</strong>
        <br>
        <button onclick="location.reload()" style="
          background: #1351b4;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          cursor: pointer;
          margin-top: 8px;
        ">Atualizar</button>
      </div>
    `
    
    document.body.appendChild(updateNotification)
  }

  /**
   * Solicita instalação do PWA
   */
  async promptInstallation() {
    if (!this.deferredPrompt) {
      console.warn('⚠️ PwaService: Prompt de instalação não disponível')
      return false
    }

    try {
      // Mostra o prompt de instalação
      this.deferredPrompt.prompt()
      
      // Aguarda a resposta do usuário
      const { outcome } = await this.deferredPrompt.userChoice
      
      console.log(`📱 PwaService: Usuário ${outcome} a instalação`)
      
      // Limpa o prompt
      this.deferredPrompt = null
      
      return outcome === 'accepted'
    } catch (error) {
      console.error('❌ PwaService: Erro ao solicitar instalação:', error)
      return false
    }
  }

  /**
   * Verifica se o PWA pode ser instalado
   */
  canInstall() {
    return !!this.deferredPrompt
  }

  /**
   * Verifica se está offline
   */
  isOffline() {
    return !navigator.onLine
  }

  /**
   * Configura monitoramento de conectividade
   */
  setupConnectivityMonitoring() {
    window.addEventListener('online', () => {
      console.log('🌐 PwaService: Conexão restaurada')
      this.showOnlineNotification()
    })

    window.addEventListener('offline', () => {
      console.log('📴 PwaService: Sem conexão')
      this.showOfflineNotification()
    })
  }

  /**
   * Mostra notificação online
   */
  showOnlineNotification() {
    // Em uma implementação real, você mostraria uma notificação
    console.log('✅ PwaService: Conexão restaurada')
  }

  /**
   * Mostra notificação offline
   */
  showOfflineNotification() {
    // Em uma implementação real, você mostraria uma notificação
    console.log('⚠️ PwaService: Modo offline ativado')
  }

  /**
   * Obtém status do PWA
   */
  getStatus() {
    return {
      isPwa: this.isPwa,
      canInstall: this.canInstall(),
      serviceWorkerRegistered: this.serviceWorkerRegistered,
      isOffline: this.isOffline(),
      supportsPwa: 'serviceWorker' in navigator
    }
  }
}

// Exportar instância única
const pwaService = new PwaService()
export default pwaService
