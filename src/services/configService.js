import { ref } from 'vue'
import { loadGuiaData } from './dataService.js'

// Global state for site configuration
const siteConfig = ref(null)
const brandingConfig = ref(null)
const seoConfig = ref(null)

// Load configuration from the loaded JSON data
export const loadSiteConfig = async () => {
  try {
    // Ensure the main data is loaded first
    const guiaData = await loadGuiaData()
    
    console.log('🔍 ConfigService: guiaData loaded', { 
      hasSite: !!guiaData.site,
      hasBranding: !!guiaData.branding,
      hasSeo: !!guiaData.seo,
      seoData: guiaData.seo
    })
    
    // Extract configuration from the loaded data
    siteConfig.value = guiaData.site || {
      nome: 'Guia de Mudanças Climáticas',
      descricao: 'Guia interativo sobre clima e saúde',
      url: 'https://clima.saude.gov.br'
    }
    
    brandingConfig.value = guiaData.branding || {
      logo: '/images/guia-mudanca-clima-logo.svg',
      favicon: '/images/favicon.png'
    }
    
    seoConfig.value = guiaData.seo || {
      titulo: 'Guia de Mudanças Climáticas - MS',
      descricao: 'Guia oficial do Ministério da Saúde sobre mudanças climáticas',
      analyticsId: '',
      googleTagManager: ''
    }
    
    console.log('✅ ConfigService: Configuration loaded successfully')
    
    return {
      site: siteConfig.value,
      branding: brandingConfig.value,
      seo: seoConfig.value
    }
  } catch (error) {
    console.error('❌ ConfigService: Erro ao carregar configurações do site:', error)
    // Return default values if loading fails
    return getDefaultConfig()
  }
}

// Get default configuration
const getDefaultConfig = () => {
  return {
    site: {
      nome: 'Guia de Mudanças Climáticas',
      descricao: 'Guia interativo sobre clima e saúde',
      url: 'https://clima.saude.gov.br'
    },
    branding: {
      logo: '/images/guia-mudanca-clima-logo.svg',
      favicon: '/images/favicon.png'
    },
    seo: {
      titulo: 'Guia de Mudanças Climáticas - MS',
      descricao: 'Guia oficial do Ministério da Saúde sobre mudanças climáticas',
      analyticsId: '',
      googleTagManager: ''
    }
  }
}

// Getters for configuration
export const getSiteConfig = () => {
  return siteConfig.value || getDefaultConfig().site
}

export const getBrandingConfig = () => {
  return brandingConfig.value || getDefaultConfig().branding
}

export const getSeoConfig = () => {
  return seoConfig.value || getDefaultConfig().seo
}

// Get complete configuration
export const getCompleteConfig = () => {
  return {
    site: getSiteConfig(),
    branding: getBrandingConfig(),
    seo: getSeoConfig()
  }
}

// Helper to get page title with site name
export const getPageTitle = (pageTitle = '') => {
  const seo = getSeoConfig()
  const site = getSiteConfig()
  
  if (pageTitle) {
    return `${pageTitle} | ${seo.titulo || site.nome}`
  }
  
  return seo.titulo || site.nome
}

// Helper to get meta description
export const getMetaDescription = (customDescription = '') => {
  const seo = getSeoConfig()
  return customDescription || seo.descricao || getSiteConfig().descricao
}

// Helper to get canonical URL
export const getCanonicalUrl = (path = '') => {
  const site = getSiteConfig()
  const baseUrl = site.url || window.location.origin
  
  if (path) {
    return `${baseUrl}${path.startsWith('/') ? path : '/' + path}`
  }
  
  return baseUrl
}

// Export all public functions
export default {
  loadSiteConfig,
  getSiteConfig,
  getBrandingConfig,
  getSeoConfig,
  getCompleteConfig,
  getPageTitle,
  getMetaDescription,
  getCanonicalUrl
}
