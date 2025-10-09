import { getSeoConfig, getSiteConfig, getBrandingConfig } from './configService.js'

/**
 * Serviço para gerenciar meta tags dinâmicas (Open Graph, Twitter Cards, etc.)
 */
class MetaService {
  constructor() {
    this.initialized = false
  }

  /**
   * Inicializa o serviço de meta tags
   */
  async initialize() {
    if (this.initialized) return
    
    // Aguarda a configuração ser carregada
    await this.waitForConfig()
    this.initialized = true
  }

  /**
   * Aguarda a configuração estar disponível
   */
  async waitForConfig() {
    const maxAttempts = 10
    const delay = 100
    
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const seoConfig = getSeoConfig()
      if (seoConfig && seoConfig.titulo) {
        return true
      }
      await new Promise(resolve => setTimeout(resolve, delay))
    }
    
    console.warn('MetaService: Configuração não carregada após timeout')
    return false
  }

  /**
   * Atualiza as meta tags da página
   * @param {Object} options - Opções para as meta tags
   */
  updateMetaTags(options = {}) {
    const seoConfig = getSeoConfig()
    const siteConfig = getSiteConfig()
    const brandingConfig = getBrandingConfig()

    const {
      title = '',
      description = '',
      image = '',
      url = '',
      type = 'website',
      keywords = ''
    } = options

    // Título da página
    const pageTitle = title 
      ? `${title} | ${seoConfig.titulo || siteConfig.nome}`
      : seoConfig.titulo || siteConfig.nome

    // Descrição
    const pageDescription = description || seoConfig.descricao || siteConfig.descricao

    // Imagem
    const pageImage = image || seoConfig.ogImage || brandingConfig.logo

    // URL
    const pageUrl = url || siteConfig.url || window.location.href

    // Keywords
    const pageKeywords = keywords || seoConfig.keywords || ''

    // Atualizar meta tags básicas
    this.updateBasicMetaTags(pageTitle, pageDescription, pageKeywords)

    // Atualizar Open Graph tags
    this.updateOpenGraphTags({
      title: pageTitle,
      description: pageDescription,
      image: pageImage,
      url: pageUrl,
      type: type,
      siteName: siteConfig.nome
    })

    // Atualizar Twitter Card tags
    this.updateTwitterCardTags({
      title: pageTitle,
      description: pageDescription,
      image: pageImage,
      card: seoConfig.twitterCard || 'summary_large_image',
      site: seoConfig.twitterSite || '@minsaude'
    })

    // Atualizar outras meta tags
    this.updateAdditionalMetaTags({
      canonicalUrl: pageUrl
    })

    console.log('✅ MetaService: Meta tags atualizadas', {
      title: pageTitle,
      description: pageDescription,
      image: pageImage
    })
  }

  /**
   * Atualiza meta tags básicas
   */
  updateBasicMetaTags(title, description, keywords) {
    // Título da página
    document.title = title

    // Meta description
    this.setMetaTag('description', description)

    // Keywords
    if (keywords) {
      this.setMetaTag('keywords', keywords)
    }

    // Canonical URL (será atualizado separadamente)
  }

  /**
   * Atualiza Open Graph tags
   */
  updateOpenGraphTags({ title, description, image, url, type, siteName }) {
    const ogTags = {
      'og:title': title,
      'og:description': description,
      'og:image': this.getFullImageUrl(image),
      'og:url': url,
      'og:type': type,
      'og:site_name': siteName,
      'og:locale': 'pt_BR'
    }

    Object.entries(ogTags).forEach(([property, content]) => {
      if (content) {
        this.setMetaTag(property, content, 'property')
      }
    })
  }

  /**
   * Atualiza Twitter Card tags
   */
  updateTwitterCardTags({ title, description, image, card, site }) {
    const twitterTags = {
      'twitter:card': card,
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': this.getFullImageUrl(image),
      'twitter:site': site
    }

    Object.entries(twitterTags).forEach(([name, content]) => {
      if (content) {
        this.setMetaTag(name, content, 'name')
      }
    })
  }

  /**
   * Atualiza meta tags adicionais
   */
  updateAdditionalMetaTags({ canonicalUrl }) {
    // Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.rel = 'canonical'
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.href = canonicalUrl

    // Viewport (já deve estar definido, mas garantimos)
    this.setMetaTag('viewport', 'width=device-width, initial-scale=1')
  }

  /**
   * Define ou atualiza uma meta tag
   */
  setMetaTag(name, content, attribute = 'name') {
    let metaTag = document.querySelector(`meta[${attribute}="${name}"]`)
    
    if (!metaTag) {
      metaTag = document.createElement('meta')
      metaTag.setAttribute(attribute, name)
      document.head.appendChild(metaTag)
    }
    
    metaTag.setAttribute('content', content)
  }

  /**
   * Obtém URL completa da imagem
   */
  getFullImageUrl(imagePath) {
    if (!imagePath) return ''
    
    // Se já é uma URL completa
    if (imagePath.startsWith('http')) {
      return imagePath
    }
    
    // Se é um caminho relativo, converte para URL completa
    const baseUrl = window.location.origin
    return `${baseUrl}${imagePath.startsWith('/') ? imagePath : '/' + imagePath}`
  }

  /**
   * Atualiza meta tags para uma página específica
   */
  updatePageMeta(pageData = {}) {
    const options = {
      title: pageData.titulo || '',
      description: pageData.descricao || '',
      image: pageData.imagem || '',
      url: pageData.url || '',
      type: 'article', // Para páginas de conteúdo
      keywords: pageData.keywords || ''
    }

    this.updateMetaTags(options)
  }

  /**
   * Reseta para as meta tags padrão do site
   */
  resetToDefault() {
    this.updateMetaTags({})
  }
}

// Exportar instância única
const metaService = new MetaService()
export default metaService
