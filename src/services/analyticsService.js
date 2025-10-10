import { getSeoConfig, isInitialized } from './configService.js'
import { watchEffect } from 'vue'

// Analytics service for Google Tag Manager and Google Analytics
class AnalyticsService {
  constructor() {
    this.isInitialized = false
    this.gtmId = null
    this.gaId = null
  }

  // Initialize analytics with configuration from JSON
  initialize() {
    console.log('⚙️ AnalyticsService: Initializing and waiting for config...');

    watchEffect(() => {
      if (isInitialized.value && !this.isInitialized) { // Only initialize once config is ready
        console.log('✅ AnalyticsService: Configuration is ready. Initializing analytics...');
        
        const seoConfig = getSeoConfig();
        this.gtmId = seoConfig.googleTagManager;
        this.gaId = seoConfig.analyticsId;

        console.log('🔍 Analytics config loaded:', { gtmId: this.gtmId, gaId: this.gaId });

        // Initialize Google Tag Manager if configured
        if (this.gtmId && this.gtmId !== 'GTM-XXXXXX') {
          console.log('🚀 Initializing GTM...');
          this.initializeGTM();
        } else {
          console.log('❌ GTM not configured or using placeholder');
        }

        // Initialize Google Analytics if configured
        if (this.gaId && this.gaId !== 'GA-123456789' && this.gaId !== 'G-XXXXXXXXXX') {
          console.log('🚀 Initializing GA...');
          this.initializeGA();
        } else {
          console.log('❌ GA not configured or using placeholder');
        }

        this.isInitialized = true;
        console.log('📊 Analytics service initialized:', { gtm: !!this.gtmId, ga: !!this.gaId });

        // Track initial page view after analytics are initialized
        this.trackPageView();

      } else if (!isInitialized.value) {
        console.log('⏳ AnalyticsService: Waiting for configuration...');
      }
    });
  }

  // Initialize Google Tag Manager
  initializeGTM() {
    if (!this.gtmId) return

    // GTM script
    const gtmScript = document.createElement('script')
    gtmScript.innerHTML = `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','${this.gtmId}');
    `
    document.head.appendChild(gtmScript)

    // GTM noscript fallback
    const gtmNoScript = document.createElement('noscript')
    gtmNoScript.innerHTML = `
      <iframe src="https://www.googletagmanager.com/ns.html?id=${this.gtmId}"
      height="0" width="0" style="display:none;visibility:hidden"></iframe>
    `
    document.body.appendChild(gtmNoScript)

    console.log('✅ Google Tag Manager initialized:', this.gtmId)
  }

  // Initialize Google Analytics (via GTM or directly)
  initializeGA() {
    if (!this.gaId) return

    // Always initialize GA directly for better visibility
    const gaScript = document.createElement('script')
    gaScript.async = true
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${this.gaId}`
    document.head.appendChild(gaScript)

    const gaConfig = document.createElement('script')
    gaConfig.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${this.gaId}');
    `
    document.head.appendChild(gaConfig)

    console.log('✅ Google Analytics initialized directly:', this.gaId)
  }

  // Track page view
  trackPageView(pageTitle = '', pagePath = '') {
    if (!this.isInitialized) return

    const title = pageTitle || document.title
    const path = pagePath || window.location.pathname

    // Track via GTM dataLayer
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'pageview',
        page: {
          title: title,
          path: path,
          url: window.location.href
        }
      })
    }

    // Track via gtag if available
    if (window.gtag) {
      window.gtag('config', this.gaId, {
        page_title: title,
        page_location: window.location.href,
        page_path: path
      })
    }

    console.log('📊 Page view tracked:', { title, path })
  }

  // Track custom event
  trackEvent(category, action, label = '', value = null) {
    if (!this.isInitialized) return

    const eventData = {
      event: 'custom_event',
      event_category: category,
      event_action: action,
      event_label: label
    }

    if (value !== null) {
      eventData.event_value = value
    }

    // Send via GTM dataLayer
    if (window.dataLayer) {
      window.dataLayer.push(eventData)
    }

    // Send via gtag if available
    if (window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value
      })
    }

    console.log('📊 Event tracked:', eventData)
  }

  // Track search events
  trackSearch(searchTerm, resultsCount = null) {
    this.trackEvent('search', 'search_performed', searchTerm, resultsCount)
  }

  // Track navigation events
  trackNavigation(from, to) {
    this.trackEvent('navigation', 'page_navigation', `From: ${from} → To: ${to}`)
  }

  // Track content interaction
  trackContentInteraction(contentType, contentId, action = 'view') {
    this.trackEvent('content', action, `${contentType}: ${contentId}`)
  }

  // Check if analytics is configured
  isConfigured() {
    const seoConfig = getSeoConfig()
    return !!(seoConfig.googleTagManager && seoConfig.googleTagManager !== 'GTM-XXXXXX') || 
           !!(seoConfig.analyticsId && seoConfig.analyticsId !== 'GA-123456789' && seoConfig.analyticsId !== 'G-XXXXXXXXXX')
  }
}

// Create singleton instance
const analyticsService = new AnalyticsService()

// Export the service
export default analyticsService
export { AnalyticsService }