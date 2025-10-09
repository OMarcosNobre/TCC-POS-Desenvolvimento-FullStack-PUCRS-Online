/**
 * Serviço para otimizações de performance avançadas
 */
class PerformanceService {
  constructor() {
    this.initialized = false
    this.performanceMetrics = {
      pageLoadTime: 0,
      firstContentfulPaint: 0,
      largestContentfulPaint: 0,
      cumulativeLayoutShift: 0
    }
  }

  /**
   * Inicializa o monitoramento de performance
   */
  initialize() {
    if (this.initialized) return
    
    this.setupPerformanceObserver()
    this.setupResourceTiming()
    this.setupNavigationTiming()
    
    this.initialized = true
    console.log('✅ PerformanceService: Monitoramento de performance inicializado')
  }

  /**
   * Configura observer para métricas de performance
   */
  setupPerformanceObserver() {
    if (!('PerformanceObserver' in window)) return

    // Observer para Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries()
      const lastEntry = entries[entries.length - 1]
      this.performanceMetrics.largestContentfulPaint = lastEntry.startTime
    })
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })

    // Observer para Cumulative Layout Shift (CLS)
    const clsObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries()
      entries.forEach(entry => {
        if (!entry.hadRecentInput) {
          this.performanceMetrics.cumulativeLayoutShift += entry.value
        }
      })
    })
    clsObserver.observe({ entryTypes: ['layout-shift'] })

    // Observer para First Contentful Paint (FCP)
    const fcpObserver = new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries()
      const fcpEntry = entries[0]
      this.performanceMetrics.firstContentfulPaint = fcpEntry.startTime
    })
    fcpObserver.observe({ entryTypes: ['paint'] })
  }

  /**
   * Configura timing de recursos
   */
  setupResourceTiming() {
    if (!('performance' in window)) return

    // Monitora recursos carregados
    const resources = performance.getEntriesByType('resource')
    this.logResourceTimings(resources)

    // Observer para novos recursos
    const resourceObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries()
      this.logResourceTimings(entries)
    })
    resourceObserver.observe({ entryTypes: ['resource'] })
  }

  /**
   * Configura timing de navegação
   */
  setupNavigationTiming() {
    if (!('performance' in window)) return

    const navigationEntries = performance.getEntriesByType('navigation')
    if (navigationEntries.length > 0) {
      const navigation = navigationEntries[0]
      this.performanceMetrics.pageLoadTime = navigation.loadEventEnd - navigation.fetchStart
    }
  }

  /**
   * Loga timings de recursos
   */
  logResourceTimings(entries) {
    entries.forEach(entry => {
      const resourceType = this.getResourceType(entry.name)
      const loadTime = entry.responseEnd - entry.fetchStart
      
      if (loadTime > 1000) { // Recursos que demoram mais de 1s
        console.warn(`⚠️ Recurso lento detectado:`, {
          name: entry.name,
          type: resourceType,
          loadTime: `${loadTime.toFixed(2)}ms`,
          size: entry.transferSize ? `${(entry.transferSize / 1024).toFixed(2)}KB` : 'N/A'
        })
      }
    })
  }

  /**
   * Determina o tipo de recurso baseado na URL
   */
  getResourceType(url) {
    if (url.includes('.css')) return 'CSS'
    if (url.includes('.js')) return 'JavaScript'
    if (url.includes('.png') || url.includes('.jpg') || url.includes('.svg')) return 'Imagem'
    if (url.includes('.woff') || url.includes('.ttf')) return 'Fonte'
    return 'Outro'
  }

  /**
   * Otimiza imagens carregando-as de forma lazy
   */
  setupLazyLoading() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target
            img.src = img.dataset.src
            img.classList.remove('lazy')
            observer.unobserve(img)
          }
        })
      })

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img)
      })
    } else {
      // Fallback para navegadores sem IntersectionObserver
      document.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.dataset.src
        img.classList.remove('lazy')
      })
    }
  }

  /**
   * Prefetch de recursos importantes
   */
  setupPrefetching() {
    // Prefetch de recursos críticos
    const criticalResources = [
      '/src/assets/styles.css',
      '/images/guia-mudanca-clima-logo.svg'
    ]

    criticalResources.forEach(resource => {
      const link = document.createElement('link')
      link.rel = 'prefetch'
      link.href = resource
      document.head.appendChild(link)
    })
  }

  /**
   * Otimiza fontes
   */
  optimizeFonts() {
    // Adiciona display: swap para melhor performance de fontes
    const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]')
    fontLinks.forEach(link => {
      if (!link.getAttribute('media')) {
        link.setAttribute('media', 'print')
        link.onload = () => {
          link.setAttribute('media', 'all')
        }
      }
    })
  }

  /**
   * Compressão de dados (simulação)
   */
  setupCompression() {
    // Em um ambiente real, isso seria configurado no servidor
    // Aqui apenas simulamos otimizações do lado do cliente
    console.log('📦 PerformanceService: Compressão configurada (simulação)')
  }

  /**
   * Cache de recursos
   */
  setupCaching() {
    // Configura estratégias de cache
    if ('serviceWorker' in navigator) {
      // Em produção, você registraria um service worker aqui
      console.log('💾 PerformanceService: Cache configurado (simulação)')
    }
  }

  /**
   * Otimizações de renderização
   */
  optimizeRendering() {
    // Força composição de layers para animações
    const optimizeForAnimations = () => {
      const animatedElements = document.querySelectorAll('.animate, .transition')
      animatedElements.forEach(el => {
        el.style.willChange = 'transform, opacity'
      })
    }

    // Debounce scroll events
    let scrollTimeout
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(optimizeForAnimations, 100)
    })
  }

  /**
   * Métricas de performance
   */
  getPerformanceMetrics() {
    return {
      ...this.performanceMetrics,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      connection: navigator.connection ? {
        effectiveType: navigator.connection.effectiveType,
        downlink: navigator.connection.downlink,
        rtt: navigator.connection.rtt
      } : null
    }
  }

  /**
   * Relatório de performance
   */
  generatePerformanceReport() {
    const metrics = this.getPerformanceMetrics()
    
    const report = {
      coreWebVitals: {
        LCP: metrics.largestContentfulPaint ? `${metrics.largestContentfulPaint.toFixed(2)}ms` : 'N/A',
        FCP: metrics.firstContentfulPaint ? `${metrics.firstContentfulPaint.toFixed(2)}ms` : 'N/A',
        CLS: metrics.cumulativeLayoutShift ? metrics.cumulativeLayoutShift.toFixed(4) : 'N/A'
      },
      pageLoad: {
        totalTime: metrics.pageLoadTime ? `${metrics.pageLoadTime.toFixed(2)}ms` : 'N/A'
      },
      recommendations: this.generateRecommendations(metrics)
    }

    console.log('📊 PerformanceService: Relatório de performance', report)
    return report
  }

  /**
   * Gera recomendações baseadas nas métricas
   */
  generateRecommendations(metrics) {
    const recommendations = []

    if (metrics.largestContentfulPaint > 2500) {
      recommendations.push('Otimizar LCP: Considere otimizar imagens e recursos críticos')
    }

    if (metrics.firstContentfulPaint > 1800) {
      recommendations.push('Otimizar FCP: Reduzir tempo até primeiro conteúdo visível')
    }

    if (metrics.cumulativeLayoutShift > 0.1) {
      recommendations.push('Melhorar CLS: Definir dimensões fixas para imagens e elementos')
    }

    if (metrics.pageLoadTime > 3000) {
      recommendations.push('Otimizar carregamento: Implementar lazy loading e code splitting')
    }

    return recommendations.length > 0 ? recommendations : ['Performance dentro dos padrões recomendados']
  }

  /**
   * Inicializa todas as otimizações
   */
  initializeOptimizations() {
    this.initialize()
    this.setupLazyLoading()
    this.setupPrefetching()
    this.optimizeFonts()
    this.setupCompression()
    this.setupCaching()
    this.optimizeRendering()

    // Relatório inicial
    setTimeout(() => {
      this.generatePerformanceReport()
    }, 2000)
  }
}

// Exportar instância única
const performanceService = new PerformanceService()
export default performanceService
