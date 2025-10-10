import { watchEffect } from 'vue';
import router from '../router';
import {
  isInitialized,
  getSeoConfig,
  getSiteConfig,
  getBrandingConfig
} from './configService.js';

/**
 * Serviço para gerenciar meta tags dinâmicas (Open Graph, Twitter Cards, etc.)
 */
class MetaService {
  constructor() {
    this.isRouterListenerAttached = false;
  }

  /**
   * Inicializa o serviço de meta tags de forma reativa.
   * Ele "observa" o estado de inicialização do configService.
   */
  initialize() {
    console.log('⚙️ MetaService: Initializing and waiting for config...');

    watchEffect(() => {
      if (isInitialized.value && !this.isRouterListenerAttached) {
        console.log('✅ MetaService: Configuration is ready. Setting up route listener.');

        // Atualiza as meta tags para a rota atual assim que a configuração estiver pronta
        this.updateMetaTagsForRoute(router.currentRoute.value);

        // Adiciona um listener para futuras mudanças de rota
        router.afterEach((to, from) => {
          // Só atualiza se a rota realmente mudou para evitar execuções desnecessárias
          if (to.path !== from.path) {
            this.updateMetaTagsForRoute(to);
          }
        });

        this.isRouterListenerAttached = true;
      } else if (!isInitialized.value) {
        console.log('⏳ MetaService: Waiting for configuration...');
      }
    });
  }

  /**
   * Atualiza as meta tags com base na rota atual.
   * @param {Object} route - O objeto da rota do Vue Router.
   */
  updateMetaTagsForRoute(route) {
    const seoConfig = getSeoConfig();
    const siteConfig = getSiteConfig();
    const brandingConfig = getBrandingConfig();

    // Define valores padrão baseados na configuração geral do site
    let title = seoConfig.titulo || siteConfig.nome;
    let description = seoConfig.descricao || siteConfig.descricao;
    let image = seoConfig.ogImage || brandingConfig.logo;
    let url = `${siteConfig.url || window.location.origin}${route.path}`;

    // Sobrescreve com dados específicos da rota, se disponíveis
    if (route.meta && route.meta.title) {
      title = `${route.meta.title} | ${siteConfig.nome}`;
    }
    if (route.meta && route.meta.description) {
      description = route.meta.description;
    }

    // Atualiza todas as tags
    this.updateAllTags({
      title,
      description,
      image,
      url,
      type: route.path === '/' ? 'website' : 'article',
      keywords: seoConfig.keywords || '',
      siteName: siteConfig.nome,
      twitterCard: seoConfig.twitterCard || 'summary_large_image',
      twitterSite: seoConfig.twitterSite || '@minsaude'
    });
  }

  /**
   * Orquestra a atualização de todas as meta tags.
   * @param {Object} tags - Objeto contendo todos os valores das tags.
   */
  updateAllTags(tags) {
    document.title = tags.title;
    this.setMetaTag('description', tags.description);
    this.setMetaTag('keywords', tags.keywords);
    this.updateLinkTag('canonical', tags.url);

    // Open Graph
    this.setMetaTag('og:title', tags.title, 'property');
    this.setMetaTag('og:description', tags.description, 'property');
    this.setMetaTag('og:image', this.getFullImageUrl(tags.image), 'property');
    this.setMetaTag('og:url', tags.url, 'property');
    this.setMetaTag('og:type', tags.type, 'property');
    this.setMetaTag('og:site_name', tags.siteName, 'property');
    this.setMetaTag('og:locale', 'pt_BR', 'property');

    // Twitter Card
    this.setMetaTag('twitter:card', tags.twitterCard);
    this.setMetaTag('twitter:title', tags.title);
    this.setMetaTag('twitter:description', tags.description);
    this.setMetaTag('twitter:image', this.getFullImageUrl(tags.image));
    this.setMetaTag('twitter:site', tags.twitterSite);

    console.log(`✅ MetaService: Meta tags updated for path: ${tags.url}`);
  }

  /**
   * Define ou atualiza uma meta tag.
   */
  setMetaTag(name, content, attribute = 'name') {
    if (!content) return;
    let metaTag = document.querySelector(`meta[${attribute}="${name}"]`);
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute(attribute, name);
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', content);
  }

  /**
   * Define ou atualiza uma tag de link.
   */
  updateLinkTag(rel, href) {
    if (!href) return;
    let linkTag = document.querySelector(`link[rel="${rel}"]`);
    if (!linkTag) {
      linkTag = document.createElement('link');
      linkTag.setAttribute('rel', rel);
      document.head.appendChild(linkTag);
    }
    linkTag.setAttribute('href', href);
  }

  /**
   * Obtém URL completa da imagem.
   */
  getFullImageUrl(imagePath) {
    if (!imagePath) return '';
    if (imagePath.startsWith('http')) return imagePath;
    const baseUrl = window.location.origin;
    return `${baseUrl}${imagePath.startsWith('/') ? imagePath : '/' + imagePath}`;
  }
}

// Exportar instância única
const metaService = new MetaService();
export default metaService;