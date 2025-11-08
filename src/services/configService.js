import { ref } from 'vue'

// Global state for site configuration
const siteConfig = ref(null)
const brandingConfig = ref(null)
const seoConfig = ref(null)
export const isInitialized = ref(false)

// Initialize configuration from the loaded JSON data
export const initConfigService = (guiaData) => {
  if (!guiaData) {
    console.error('❌ ConfigService: Initialization failed. No data provided.');
    return;
  }

  try {
    console.log('⚙️ ConfigService: Initializing with provided data...');
    
    const defaults = getDefaultConfig(); // Get defaults to fill missing values

    siteConfig.value = guiaData.site || defaults.site;
    
    brandingConfig.value = guiaData.branding || defaults.branding;
    
    // Explicitly map SEO properties due to case-sensitivity in JSON
    seoConfig.value = {
      titulo: guiaData.seo?.Titulo || defaults.seo.titulo,
      descricao: guiaData.seo?.Descricao || defaults.seo.descricao,
      analyticsId: guiaData.seo?.AnalyticsId || defaults.seo.analyticsId,
      googleTagManager: guiaData.seo?.GoogleTagManager || defaults.seo.googleTagManager,
      ogImage: guiaData.seo?.Ogimage || defaults.seo.ogImage,
      ogtype: guiaData.seo?.Ogtype || defaults.seo.ogtype,
      twitterCard: guiaData.seo?.Twittercard || defaults.seo.twitterCard,
      twitterSite: guiaData.seo?.Twittersite || defaults.seo.twitterSite,
      keywords: guiaData.seo?.Keywords || defaults.seo.keywords,
    };

    isInitialized.value = true;
    console.log('✅ ConfigService: Configuration initialized successfully');
    
  } catch (error) {
    console.error('❌ ConfigService: Erro ao inicializar configurações:', error)
    // Set default values if initialization fails
    const defaults = getDefaultConfig();
    siteConfig.value = defaults.site;
    brandingConfig.value = defaults.branding;
    seoConfig.value = defaults.seo;
  }
}

// Get default configuration
const getDefaultConfig = () => {
  return {
    site: {
      nome: 'Guia de Mudanças Climáticas',
      descricao: 'Guia interativo sobre clima e saúde',
      url: 'https://clima.saude.gov.br',
      Pwa: 'não'
    },
    branding: {
      logo: '/images/guia-mudanca-clima-logo.svg',
      favicon: '/images/favicon.png'
    },
    seo: {
      titulo: 'Guia de Mudanças Climáticas - MS',
      descricao: 'Guia oficial do Ministério da Saúde sobre mudanças climáticas',
      analyticsId: '',
      googleTagManager: '',
      ogImage: '',
      ogtype: 'website',
      twitterCard: 'summary_large_image',
      twitterSite: '@minsaude',
      keywords: ''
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
  const currentSeo = seoConfig.value || getDefaultConfig().seo;
  // Retorna uma cópia com as chaves padronizadas para minúsculas
  return {
    titulo: currentSeo.titulo,
    descricao: currentSeo.descricao,
    analyticsId: currentSeo.analyticsId, // Corrigido para usar a chave minúscula (camelCase)
    googleTagManager: currentSeo.googleTagManager, // Corrigido para usar a chave minúscula (camelCase)
    ogImage: currentSeo.ogImage,
    ogtype: currentSeo.ogtype,
    twitterCard: currentSeo.twitterCard,
    twitterSite: currentSeo.twitterSite,
    keywords: currentSeo.keywords,
  };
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
  initConfigService,
  getSiteConfig,
  getBrandingConfig,
  getSeoConfig,
  getCompleteConfig,
  getPageTitle,
  getMetaDescription,
  getCanonicalUrl,
  isInitialized
}