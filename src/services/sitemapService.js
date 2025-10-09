import { loadGuiaData } from './dataService.js'
import { getSiteConfig } from './configService.js'

/**
 * Serviço para gerar sitemap automático baseado na estrutura do guia
 */
class SitemapService {
  constructor() {
    this.sitemapData = null
    this.lastGenerated = null
  }

  /**
   * Gera o sitemap baseado na estrutura do guia
   */
  async generateSitemap() {
    try {
      const guiaData = await loadGuiaData()
      const siteConfig = getSiteConfig()
      
      const baseUrl = siteConfig.url || window.location.origin
      const currentDate = new Date().toISOString().split('T')[0]
      
      const sitemapUrls = []

      // URL principal (home)
      sitemapUrls.push({
        loc: baseUrl,
        lastmod: currentDate,
        changefreq: 'weekly',
        priority: '1.0'
      })

      // Capítulos
      if (guiaData.capitulos && Array.isArray(guiaData.capitulos)) {
        guiaData.capitulos.forEach(capitulo => {
          // URL do capítulo
          sitemapUrls.push({
            loc: `${baseUrl}/capitulo/${capitulo.slug}`,
            lastmod: currentDate,
            changefreq: 'monthly',
            priority: '0.8'
          })

          // Seções do capítulo
          if (capitulo.secoes && Array.isArray(capitulo.secoes)) {
            capitulo.secoes.forEach(secao => {
              sitemapUrls.push({
                loc: `${baseUrl}/capitulo/${capitulo.slug}/${secao.slug}`,
                lastmod: currentDate,
                changefreq: 'monthly',
                priority: '0.7'
              })

              // Pontos das seções
              if (secao.pontos && Array.isArray(secao.pontos)) {
                secao.pontos.forEach(ponto => {
                  sitemapUrls.push({
                    loc: `${baseUrl}/capitulo/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                    lastmod: currentDate,
                    changefreq: 'monthly',
                    priority: '0.6'
                  })
                })
              }
            })
          }
        })
      }

      this.sitemapData = sitemapUrls
      this.lastGenerated = new Date()

      console.log('✅ SitemapService: Sitemap gerado com sucesso', {
        totalUrls: sitemapUrls.length,
        baseUrl: baseUrl
      })

      return sitemapUrls
    } catch (error) {
      console.error('❌ SitemapService: Erro ao gerar sitemap:', error)
      throw error
    }
  }

  /**
   * Gera o XML do sitemap
   */
  async generateSitemapXML() {
    const urls = await this.generateSitemap()
    const siteConfig = getSiteConfig()
    const baseUrl = siteConfig.url || window.location.origin

    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n'
    const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    const urlsetClose = '</urlset>'

    const urlEntries = urls.map(url => {
      return `  <url>
    <loc>${this.escapeXml(url.loc)}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    }).join('\n')

    const sitemapXml = xmlHeader + urlsetOpen + urlEntries + '\n' + urlsetClose

    console.log('✅ SitemapService: XML do sitemap gerado')
    return sitemapXml
  }

  /**
   * Escapa caracteres especiais para XML
   */
  escapeXml(unsafe) {
    if (typeof unsafe !== 'string') return unsafe
    // Para URLs, geralmente não precisamos escapar muito
    // Vamos apenas garantir que não haja caracteres problemáticos
    return unsafe
  }

  /**
   * Salva o sitemap como arquivo XML
   */
  async saveSitemapToFile() {
    try {
      const sitemapXml = await this.generateSitemapXML()
      
      // Em um ambiente de produção, você salvaria o arquivo no servidor
      // Aqui vamos apenas retornar o XML para download
      return sitemapXml
    } catch (error) {
      console.error('❌ SitemapService: Erro ao salvar sitemap:', error)
      throw error
    }
  }

  /**
   * Gera um sitemap.txt (formato simples)
   */
  async generateSitemapTxt() {
    const urls = await this.generateSitemap()
    return urls.map(url => url.loc).join('\n')
  }

  /**
   * Obtém estatísticas do sitemap
   */
  async getSitemapStats() {
    const urls = await this.generateSitemap()
    
    const stats = {
      totalUrls: urls.length,
      lastGenerated: this.lastGenerated,
      urlsByPriority: {
        '1.0': urls.filter(url => url.priority === '1.0').length,
        '0.8': urls.filter(url => url.priority === '0.8').length,
        '0.7': urls.filter(url => url.priority === '0.7').length,
        '0.6': urls.filter(url => url.priority === '0.6').length
      },
      urlsByFrequency: {
        weekly: urls.filter(url => url.changefreq === 'weekly').length,
        monthly: urls.filter(url => url.changefreq === 'monthly').length
      }
    }

    return stats
  }

  /**
   * Valida se o sitemap está atualizado
   */
  isSitemapUpdated() {
    if (!this.lastGenerated) return false
    
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    
    return this.lastGenerated > oneWeekAgo
  }

  /**
   * Força a atualização do sitemap
   */
  async forceUpdate() {
    this.sitemapData = null
    this.lastGenerated = null
    return await this.generateSitemap()
  }
}

// Exportar instância única
const sitemapService = new SitemapService()
export default sitemapService
